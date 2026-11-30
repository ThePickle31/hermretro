// The capture page's client (engine/src/device-capture/native-client.js) as the player loads it into its Device view,
// for the player's tests: what the player asks of it is in `deviceViews`, and `deviceViews.leavable` says whether it
// can be left now (a recording or a connection in progress cannot). With `deviceViews.fails`, it cannot be mounted.
export const deviceViews = { mounted: [], calls: [], leavable: true, fails: false };

export function mountNativeCapture(root, options) {
  if (deviceViews.fails) throw new Error("The capture client could not start.");
  deviceViews.mounted.push({
    root: root.className,
    base: options.base.href,
    embedded: options.embedded,
    toolbarHost: options.toolbarHost.className,
    footerHost: options.footerHost.className,
  });
  return {
    canLeave: () => deviceViews.leavable,
    setVisible: (visible) => deviceViews.calls.push(`visible ${visible}`),
    dispose: () => deviceViews.calls.push("disposed"),
  };
}
