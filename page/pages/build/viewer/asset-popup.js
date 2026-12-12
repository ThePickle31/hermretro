import { Codicon, jsx, jsxs, useEffect, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { useAsset } from '#pages/build/assets/cache.js'
import { canSendAssetChange } from '#pages/build/assets/changes.js'
import { useImage } from '#pages/build/assets/images.js'
import { KIND_NAMES } from '#pages/build/assets/kinds.js'
import { spriteAnimations, spriteFrameMs } from '#pages/build/assets/sprite.js'
import { useProjectAssets } from '#pages/build/composer/mentions.js'
import { baseName } from '#app/paths.js'
import { timeOfDay } from '#shared/ui/time.js'
import { CoverInGame, SceneCanvas } from './in-game.js'
import { useAssetInfo } from './info.js'
import { HintBar } from './hint-bar.js'
import { NoteBar } from './note-bar.js'
import { BackgroundStrip, OnBackground, SCREEN } from './on-background.js'
import { PieceList } from './piece-list.js'
import { livelyState, pieceSections, sectionName, spriteStates, stateAnimation, stateDirections } from './pieces.js'
import { PlaybackBar } from './playback-bar.js'
import { usePopupKeys } from './popup-keys.js'
import { SpriteFrameCanvas } from './sprite-canvas.js'
import { fitScale, ImageStage, useBoxSize, zoomIn, zoomOut } from './stage.js'
import { StageViewport } from './stage-viewport.js'

const ON_BACKGROUND = 'On a background'

function Segment({ className = '', labels, value, onPick }) {
  return jsx('span', {
    className: `cs-v-seg ${className}`,
    children: labels.map((label, position) =>
      jsx('button', { 'aria-pressed': position === value, className: `cs-v-b${position === value ? ' on' : ''}`, onClick: () => onPick(position), type: 'button', children: label }, position)
    )
  })
}

function earlierNote(loaded, info) {
  const kept = info?.versions?.find(entry => entry.id === loaded.versionId)

  return `\n\n- Start from the earlier version shown${kept ? ` (from ${timeOfDay(kept.at)}), kept at ${kept.file}` : ''}. The file in the game is a newer version.`
}

export function AssetPopup({ assets, index, opener, chat, game, notes, onNotes, onSend, onClose }) {
  const project = useProjectAssets(game?.id, game?.sourceDigest)
  const sections = useMemo(() => pieceSections(assets, assets[index], project), [assets, index, project])
  const pieces = sections.flatMap(([, list]) => list)
  const [picked, setPicked] = useState(() => ({ key: `turn:${assets[index].path}`, path: assets[index].path, version: assets[index].version }))
  const piece = pieces.find(entry => entry.key === picked.key) ?? pieces.find(entry => entry.path === picked.path) ?? null
  const path = picked.path
  const lastChange = chat?.lastAssetChange
  const [changed, setChanged] = useState(() => ({ last: lastChange, paths: new Set() }))

  if (lastChange && changed.last !== lastChange) {
    setChanged({ last: lastChange, paths: new Set(changed.paths).add(lastChange.path) })
  }

  const { state, asset: loaded } = useAsset(path, changed.paths.has(path) ? null : picked.version)
  const image = useImage(loaded?.dataUrl, loaded)
  const info = useAssetInfo(path, lastChange)
  const kind = info?.kind ?? (loaded?.sprite ? 'sprite' : loaded?.kind) ?? 'image'
  const sprite = kind === 'sprite' ? (info?.sprite ?? null) : null
  const states = useMemo(() => spriteStates(spriteAnimations(sprite)), [sprite])
  const scenes = info?.scenes ?? []
  const backgrounds = pieces.filter(entry => entry.kind === 'background')
  const views = kind === 'sprite'
    ? ['Alone', ...(sprite && backgrounds.length ? [ON_BACKGROUND] : []), ...(scenes.length ? ['In game'] : [])]
    : kind === 'cover' ? ['Image', 'In game'] : kind === 'background' ? ['Image', ...(scenes.length ? ['In game'] : [])] : []
  const [view, setView] = useState(null)
  const shownView = views.includes(view) ? view : (views[0] ?? 'Image')
  const [stateIndex, setStateIndex] = useState(null)
  const [direction, setDirection] = useState(null)
  const [frame, setFrame] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)
  const [zoom, setZoom] = useState('fit')
  const [backdropKey, setBackdropKey] = useState(null)
  const [sceneIndex, setSceneIndex] = useState(0)
  const dialog = useRef(null)
  const inputRef = useRef(null)
  const stageRef = useRef(null)
  const box = useBoxSize(stageRef)
  const shownState = states[stateIndex] ?? states[livelyState(states)] ?? null
  const directions = stateDirections(shownState)
  const facing = directions.includes(direction) ? direction : (directions[0] ?? '')
  const animation = stateAnimation(shownState, facing)
  const frames = animation?.frames ?? []
  const shownFrame = frames.length ? frame % frames.length : 0
  const animating = (shownView === 'Alone' || shownView === ON_BACKGROUND) && frames.length > 1
  const sideFrames = shownView === 'Alone' && frames.length > 1
  const colors = info?.palette?.colors ?? null
  const backdrop = backgrounds.find(entry => entry.key === backdropKey) ?? backgrounds[0] ?? null
  const scene = scenes[sceneIndex] ?? scenes[0] ?? null
  const working = chat?.assetChange?.path === path
  const planning = Boolean(onNotes)
  const canWrite = planning || Boolean(onSend && canSendAssetChange(chat))
  const name = piece?.name ?? loaded?.name ?? baseName(path)
  const spriteName = sprite?.name || name
  const title = kind === 'sprite' ? [spriteName, states.length > 1 ? shownState?.name : ''].filter(Boolean).join(' ') : name

  useEffect(() => {
    setView(null)
    setZoom('fit')
    setFrame(0)
    setStateIndex(null)
    setSceneIndex(0)
    setPlaying(true)
  }, [path, picked.version])

  useEffect(() => setFrame(0), [stateIndex, facing])

  useEffect(() => {
    if (!animating || !playing) {
      return undefined
    }

    const id = setInterval(() => setFrame(value => (value + 1) % frames.length), spriteFrameMs(sprite?.animSpeed) / speed)

    return () => clearInterval(id)
  }, [animating, playing, frames.length, sprite?.animSpeed, speed])

  useLayoutEffect(() => {
    const previous = opener ?? document.activeElement
    const element = dialog.current

    element?.focus({ preventScroll: true })

    return () => {
      const active = document.activeElement

      if (previous?.isConnected && (element?.contains(active) || active === document.body)) {
        previous.focus({ preventScroll: true })
      }
    }
  }, [opener])

  let size = [image?.naturalWidth ?? 0, image?.naturalHeight ?? 0, 48]

  if (shownView === ON_BACKGROUND) {
    size = [SCREEN.width, SCREEN.height, 48]
  } else if (shownView === 'In game' && scene) {
    size = [(Number(scene.width) || 20) * 8, (Number(scene.height) || 18) * 8, 48]
  } else if (animation) {
    size = [sprite.canvasWidth, sprite.canvasHeight, 140]
  }

  const scale = zoom === 'fit' ? fitScale(box, ...size) : zoom
  const zoomable = shownView !== 'In game' || kind !== 'cover'
  const showView = next => {
    setView(next)
    setZoom('fit')
  }
  const pick = next => setPicked({ key: next.key, path: next.path, version: next.version })
  const stepPiece = delta => pick(pieces[(pieces.indexOf(piece) + delta + pieces.length) % pieces.length])
  const stepFrame = delta => {
    setPlaying(false)
    setFrame((shownFrame + delta + frames.length) % frames.length)
  }
  const moving = pieces.length > 1 && piece

  usePopupKeys({
    background: views.includes(ON_BACKGROUND) ? () => showView(shownView === ON_BACKGROUND ? 'Alone' : ON_BACKGROUND) : null,
    close: onClose,
    note: canWrite ? () => inputRef.current?.focus() : null,
    piece: moving ? stepPiece : null,
    play: animating ? () => setPlaying(value => !value) : null,
    side: sideFrames ? stepFrame : moving ? stepPiece : null,
    zoom: zoomable ? delta => setZoom(delta > 0 ? zoomIn(scale) : zoomOut(scale)) : null
  }, inputRef)

  let stage

  if (state === 'loading' || (!image && state !== 'none')) {
    stage = jsx('span', { className: 'cs-b-th lg loading' })
  } else if (!image) {
    stage = jsx('p', { className: 'cs-small', children: 'This picture could not be loaded.' })
  } else if (shownView === ON_BACKGROUND) {
    stage = jsx(OnBackground, { animation, background: backdrop, colors, image, scale, sprite, tiles: frames[shownFrame] })
  } else if (shownView === 'In game' && kind === 'cover') {
    stage = jsx(CoverInGame, { game, image })
  } else if (shownView === 'In game' && scene) {
    stage = jsx(SceneCanvas, { highlight: sprite?.id ?? null, scale, scene })
  } else if (animation) {
    stage = jsx(SpriteFrameCanvas, { colors, flip: animation.flip, image, scale, sprite, tiles: frames[shownFrame] })
  } else {
    stage = jsx(ImageStage, { image, scale })
  }

  let options = null

  if (shownView === 'In game' && kind !== 'cover' && scenes.length > 1) {
    options = jsx(Segment, { labels: scenes.map(entry => entry.name), onPick: setSceneIndex, value: scenes.indexOf(scene) })
  } else if (shownView !== 'In game' && directions.length > 1) {
    options = jsx(Segment, { labels: directions, onPick: position => setDirection(directions[position]), value: directions.indexOf(facing) })
  }

  const statePicker = shownView !== 'In game' && states.length > 1
    ? jsx(Segment, { className: 'cs-v-states', labels: states.map(entry => entry.name || spriteName), onPick: setStateIndex, value: states.indexOf(shownState) })
    : null

  const saveNote = text => {
    const { [path]: _gone, ...rest } = notes

    onNotes(text ? { ...rest, [path]: { name, text } } : rest)

    return false
  }

  return jsx('div', {
    className: 'cs-b-dim',
    onClick: onClose,
    children: jsxs('div', {
      'aria-label': title,
      'aria-modal': 'true',
      className: 'cs-v',
      onClick: event => event.stopPropagation(),
      ref: dialog,
      role: 'dialog',
      tabIndex: -1,
      children: [
        jsxs('div', {
          className: 'cs-v-top',
          children: [
            jsx('span', { className: 'cs-v-crumb', children: kind === 'sprite' ? `Sprites / ${spriteName}` : (sectionName(kind) ?? KIND_NAMES[kind] ?? 'Image') }),
            jsx('h2', { className: 'cs-v-name', title: path, children: title }),
            jsx('span', { className: 'cs-grow' }),
            jsx('button', { 'aria-label': 'Close', className: 'cs-b-x', onClick: onClose, type: 'button', children: jsx(Codicon, { name: 'close', size: 16 }) })
          ]
        }),
        jsxs('div', {
          className: 'cs-v-cols',
          children: [
            jsx(PieceList, {
              notes,
              onPick: pick,
              sections,
              selected: piece,
              sprite: sprite && states.length ? { colors, direction: facing, image, info: sprite, onState: setStateIndex, stateIndex: states.indexOf(shownState), states } : null
            }),
            jsxs('div', {
              className: 'cs-v-main',
              children: [
                views.length > 1 || options || statePicker
                  ? jsxs('div', {
                      className: 'cs-v-views',
                      children: [views.length > 1 ? jsx(Segment, { labels: views, onPick: position => showView(views[position]), value: views.indexOf(shownView) }) : null, statePicker, jsx('span', { className: 'cs-grow' }), options]
                    })
                  : null,
                jsx(StageViewport, {
                  dark: shownView === ON_BACKGROUND,
                  frameTag: sideFrames ? `Frame ${shownFrame + 1} / ${frames.length}` : null,
                  onStep: moving ? stepPiece : null,
                  scale,
                  setZoom,
                  stageRef,
                  working,
                  zoomable,
                  children: stage
                }),
                shownView === ON_BACKGROUND ? jsx(BackgroundStrip, { backgrounds, onPick: entry => setBackdropKey(entry.key), picked: backdrop }) : null,
                sideFrames
                  ? jsx(PlaybackBar, { frame: shownFrame, frames: frames.length, onFrame: value => { setPlaying(false); setFrame(value) }, onPlaying: setPlaying, onSpeed: setSpeed, onStep: stepFrame, playing, speed })
                  : null,
                planning
                  ? jsx(NoteBar, { action: 'Save note', initial: notes[path]?.text ?? '', inputRef, onSubmit: saveNote, placeholder: 'Note on this piece' }, path)
                  : jsx(NoteBar, { action: 'Send', disabled: !canWrite, inputRef, onSubmit: text => Boolean(text) && onSend(loaded?.earlier ? `${text}${earlierNote(loaded, info)}` : text, text, [{ path, name: loaded?.name ?? baseName(path) }]), placeholder: 'Ask for a change' }, path),
                jsx(HintBar, {
                  hints: [
                    moving ? ['↑ ↓', 'Pieces'] : null,
                    sideFrames ? ['← →', 'Frames'] : moving ? ['← →', 'Pieces'] : null,
                    animating ? ['Space', 'Play'] : null,
                    zoomable ? ['+ −', 'Zoom'] : null,
                    views.includes(ON_BACKGROUND) ? ['B', 'Background'] : null,
                    canWrite ? ['N', planning ? 'Note' : 'Change'] : null,
                    ['Esc', 'Close']
                  ].filter(Boolean)
                })
              ]
            })
          ]
        })
      ]
    })
  })
}
