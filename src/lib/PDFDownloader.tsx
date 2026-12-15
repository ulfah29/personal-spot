type DownloadResult =
  | { success: true; filename: string }
  | { success: false; error: string; status?: number };

async function PDFDownloader(
  url: string | URL,
  filename: string = "document.pdf",
  options: RequestInit = {}
): Promise<DownloadResult> {
  try {
    const res = await fetch(url, options);
    if (!res.ok) {
      return { success: false, error: res.statusText || "Request failed", status: res.status };
    }

    const blob = await res.blob();
    const objectUrl = URL.createObjectURL(new Blob([blob], { type: "application/pdf" }));

    const a = document.createElement("a");
    a.href = objectUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();

    URL.revokeObjectURL(objectUrl);
    return { success: true, filename };
  } catch (err) {
    // network failure, CORS block, etc.
    return { success: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export default PDFDownloader;