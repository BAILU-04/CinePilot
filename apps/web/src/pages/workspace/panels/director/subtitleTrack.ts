// Timeline starts are absolute seconds. Subtitle offsets are relative to the trimmed clip.
type subtitleEntry = {
  start: number;
  version: { duration: number; subtitle: string; subtitleStart?: number; subtitleEnd?: number };
};

function timestamp(ms: number) {
  const pad = (value: number, length = 2) => String(Math.floor(value)).padStart(length, "0");
  return pad(ms / 3600000) + ":" + pad(ms / 60000 % 60) + ":" + pad(ms / 1000 % 60) + "." + pad(ms % 1000, 3);
}

export function subtitleTrack(entries: readonly subtitleEntry[]) {
  const cues: string[] = [];
  for (const { start, version } of entries) {
    const text = version.subtitle.trim().replace(/[\r\n\u0000]+/g, " ");
    if (!text) continue;
    const from = Math.round((start + Math.max(0, version.subtitleStart ?? 0)) * 1000);
    const to = Math.round((start + Math.min(version.duration, version.subtitleEnd ?? version.duration)) * 1000);
    if (!Number.isSafeInteger(from) || !Number.isSafeInteger(to) || from < 0 || to <= from) continue;
    const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    cues.push(timestamp(from) + " --> " + timestamp(to) + "\n" + escaped);
  }
  return cues.length ? "WEBVTT\n\n" + cues.join("\n\n") + "\n\n" : "";
}

export function downloadSubtitles(track: string, name: string) {
  if (!track) return;
  const link = document.createElement("a");
  const url = URL.createObjectURL(new Blob([track], { type: "text/vtt;charset=utf-8" }));
  link.href = url;
  link.download = name + ".vtt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
