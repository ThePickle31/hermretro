const prefix = ["-hide_banner", "-loglevel", "info", "-nostats", "-xerror", "-max_alloc", "67108864"];
export const QUERY_ARGS = [...prefix, "-nostdin", "-f", "v4l2", "-list_formats", "all", "-i", "/dev/fd/6"];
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
