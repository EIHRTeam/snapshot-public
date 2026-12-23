import { useState } from "react";
import { type Asset } from "./catalog";

export async function downloadFile(asset: Asset) {
  const response = await fetch(asset.url);
  if (!response.ok) throw new Error("Asset unavailable");
  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = asset.filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
}

export function useDownloads() {
  const [state, setState] = useState<"failed" | "done" | "progress" | null>(
    null,
  );
  const [failed, setFailed] = useState<Asset[]>([]);
  async function save(files: Asset[]) {
    if (!files.length || state === "progress") return;
    setState("progress");
    const failures: Asset[] = [];
    for (const file of files) {
      try {
        await downloadFile(file);
      } catch {
        failures.push(file);
      }
    }
    setFailed(failures);
    setState(failures.length ? "failed" : files.length > 1 ? "done" : null);
  }
  return {
    state,
    save,
    retry: () => save(failed),
    dismiss: () => setState(null),
  };
}
