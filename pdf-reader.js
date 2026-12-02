// PDF.js (Mozilla, Apache-2.0) is loaded only when a PDF is selected.
const base = "https://cdn.jsdelivr.net/npm/pdfjs-dist@5.6.205/build/";
let library;

async function moduleUrl(file, integrity) {
  const response = await fetch(base + file, {
    credentials: "omit",
    referrerPolicy: "no-referrer",
    integrity: "sha384-" + integrity
  });
  if (!response.ok) throw new Error("PDF reader download failed.");
  return URL.createObjectURL(new Blob([await response.arrayBuffer()], { type: "text/javascript" }));
}

async function loadPdfJs() {
  const main = await moduleUrl("pdf.min.mjs", "sfVIUNurWp6s9lXJDrPCvC2JDtjF871M0ER6b5/miQp0vmd0DMcYNG9T/P3JWHSk");
  try {
    const api = await import(main);
    api.GlobalWorkerOptions.workerSrc = await moduleUrl("pdf.worker.min.mjs", "r+v7valyP+Zngo8+Z4PXjhQQPVmnAGB76tYU0BRrtcyH5ueek2POzl/YQtvRmVBB");
    return api;
  } finally {
    URL.revokeObjectURL(main);
  }
}

export async function readPdf(file) {
  library ??= loadPdfJs().catch(() => {
    library = undefined;
    throw new Error("The PDF reader could not load. Check access to cdn.jsdelivr.net in a recent browser, or paste the manuscript text.");
  });
  const api = await library;
  const task = api.getDocument({
    data: await file.arrayBuffer(),
    isEvalSupported: false,
    useSystemFonts: false,
    useWorkerFetch: false,
    useWasm: false
  });
  try {
    const pdf = await task.promise;
    const pages = [];
    for (let number = 1; number <= pdf.numPages; number++) {
      const page = await pdf.getPage(number);
      const { items } = await page.getTextContent();
      const text = items
        .filter(item => typeof item.str === "string")
        .map(item => item.str + (item.hasEOL ? "\n" : " "))
        .join("").trim();
      page.cleanup();
      if (!text) throw new Error("Page " + number + " has no extractable text. Use OCR or paste a checked transcript.");
      pages.push("[Page " + number + "]\n" + text);
    }
    return pages.join("\n\n");
  } finally {
    await task.destroy();
  }
}
