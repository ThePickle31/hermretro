// The FFmpeg command lines the Linux capture helper runs. Each reads the video node it inherits as fd 6, or a pipe,
// and writes only to its pipes: a node's format query; a producer's MJPEG preview (pipe 1, its framehash on pipe 3)
// and, when it records, its 8x VP8 WebM (pipe 4, its framehash on pipe 5); and a screenshot's PNG from a preview frame.
const prefix = ["-hide_banner", "-loglevel", "info", "-nostats", "-xerror", "-max_alloc", "67108864"];
/** Lists every format of the video node at fd 6, on stderr. */
export const QUERY_ARGS = [...prefix, "-nostdin", "-f", "v4l2", "-list_formats", "all", "-i", "/dev/fd/6"];
/** Reads the node at fd 6 for its preview, and for its recording too when `recording`. */
export function producerArgs(recording) {
  const args = [...prefix, "-copyts", "-start_at_zero", "-f", "v4l2", "-i", "/dev/fd/6"];
  if (recording)
    args.push(
      "-map",
      "0:v:0",
      "-an",
      "-vf",
      "scale=iw*8:ih*8:flags=neighbor",
      "-c:v",
      "libvpx",
      "-deadline",
      "realtime",
      "-cpu-used",
      "8",
      "-b:v",
      "8M",
      "-enc_time_base",
      "1:1000000",
      "-fps_mode",
      "passthrough",
      "-f",
      "tee",
      "[f=webm]pipe:4|[f=framehash:hash=sha256:format_version=1:flush_packets=1]pipe:5",
    );
  args.push(
    "-map",
    "0:v:0",
    "-an",
    "-c:v",
    "mjpeg",
    "-q:v",
    "3",
    "-pix_fmt",
    "yuvj420p",
    "-enc_time_base",
    "1:1000000",
    "-fps_mode",
    "passthrough",
    "-f",
    "tee",
    "[f=image2pipe:flush_packets=1]pipe:1|[f=framehash:hash=sha256:format_version=1:flush_packets=1]pipe:3",
  );
  return args;
}
/** Encodes the one MJPEG frame on stdin as a PNG on stdout. */
export const SCREENSHOT_ARGS = [
  ...prefix,
  "-f",
  "image2pipe",
  "-c:v",
  "mjpeg",
  "-i",
  "pipe:0",
  "-frames:v",
  "1",
  "-c:v",
  "png",
  "-f",
  "image2pipe",
  "pipe:1",
];
