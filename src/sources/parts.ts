import { PDFDataRangeTransport } from "pdfjs-dist";

// Built in vite.config.ts. The file list is empty on the development server.
declare const __BOOK_PARTS__: {
  size: number;
  files: Record<string, [hash: string, length: number]>;
};
const { size, files } = __BOOK_PARTS__;
export { size as partSize };

export function bookParts(url: string, fail: () => void) {
  if (!files[url]) return;
  const [hash, length] = files[url];
  const stop = new AbortController();
  const transport = new PDFDataRangeTransport(length, null);
  async function load(begin: number, end: number) {
    const parts = await Promise.all(
      Array.from({ length: Math.ceil((end - begin) / size) }, (_, i) =>
        fetch("/assets/books/" + hash + "/" + (begin / size + i), {
          signal: stop.signal,
        }).then((r) => r.blob()),
      ),
    );
    const data = new Blob(parts);
    // The host answers a missing part with index.html and status 200.
    if (data.size !== end - begin) throw new Error("Incomplete book part");
    transport.onDataRange(begin, new Uint8Array(await data.arrayBuffer()));
  }
  transport.requestDataRange = (begin, end) => {
    load(begin, end)
      .catch(async () => {
        await new Promise((r) => setTimeout(r, 1500));
        await load(begin, end);
      })
      .catch(() => {
        if (!stop.signal.aborted) fail();
      });
  };
  transport.abort = () => stop.abort();
  return transport;
}
