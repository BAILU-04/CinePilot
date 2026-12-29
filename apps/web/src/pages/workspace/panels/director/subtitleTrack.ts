// Starts are absolute seconds. Each subtitle's in/out points are relative to the trimmed shot.
type subtitleEntry = {
  start: number;
  version: { duration: number; subtitle: string; subtitleStart?: number; subtitleEnd?: number };
};

function timestamp(ms: number, separator: string) {
  const pad = (value: number, length = 2) => String(Math.floor(value)).padStart(length, "0");
  return pad(ms / 3600000) + ":" + pad(ms / 60000 % 60) + ":" + pad(ms / 1000 % 60) + separator + pad(ms % 1000, 3);
}

export function subtitleReview(entries: readonly subtitleEntry[]) {
  const vtt: string[] = [];
  const srt: string[] = [];
  const issues: string[] = [];
  let end = 0;
  let peak = 0;
  let peakShot = 0;
  const segments = typeof Intl.Segmenter === "function" ? new Intl.Segmenter("zh") : null;
  for (const [index, { start, version }] of entries.entries()) {
    const text = version.subtitle.replace(/[\r\n\u0000]+/g, " ").trim();
    if (!text) continue;
    const from = Math.round((start + Math.max(0, version.subtitleStart ?? 0)) * 1000);
    const to = Math.round((start + Math.min(version.duration, version.subtitleEnd ?? version.duration)) * 1000);
    if (!Number.isFinite(version.duration) || !Number.isSafeInteger(from) || !Number.isSafeInteger(to) || from < 0 || to <= from || from < end) {
      issues.push("第 " + (index + 1) + " 镜" + (from < end && from >= 0 ? "与前镜重叠" : "时间无效"));
      continue;
    }
    const visible = text.replace(/\s/g, "");
    const count = segments ? Array.from(segments.segment(visible)).length : Array.from(visible).length;
    const speed = count * 1000 / (to - from);
    if (speed > peak) { peak = speed; peakShot = index + 1; }
    end = to;
    const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    vtt.push(timestamp(from, ".") + " --> " + timestamp(to, ".") + "\n" + escaped);
    srt.push((srt.length + 1) + "\r\n" + timestamp(from, ",") + " --> " + timestamp(to, ",") + "\r\n" + escaped);
  }
  // Don't deliver a silently incomplete track when a cut invalidated a saved cue.
  const ready = vtt.length > 0 && issues.length === 0;
  return {
    issues, count: vtt.length, peakShot, peak: Number(peak.toFixed(1)),
    vtt: ready ? "WEBVTT\n\n" + vtt.join("\n\n") + "\n\n" : "",
    srt: ready ? srt.join("\r\n\r\n") + "\r\n\r\n" : "",
  };
}

export function downloadSubtitles(track: string, name: string, format: "vtt" | "srt" = "vtt") {
  if (!track) return;
  const link = document.createElement("a");
  const type = format === "vtt" ? "text/vtt" : "application/x-subrip";
  const url = URL.createObjectURL(new Blob([track], { type: type + ";charset=utf-8" }));
  link.href = url;
  link.download = name + "." + format;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
