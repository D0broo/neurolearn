import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";

// Static hosting ignores Range requests, so the build also publishes each book in parts.
function bookParts(size: number): Plugin {
  const files: Record<string, [hash: string, length: number]> = {};
  return {
    name: "book-parts",
    config(_, { command }) {
      if (command === "build")
        for (const name of readdirSync("public/sources", {
          recursive: true,
          encoding: "utf8",
        })) {
          if (!name.endsWith(".pdf")) continue;
          const data = readFileSync("public/sources/" + name);
          const hash = createHash("sha256").update(data).digest("hex");
          files["/sources/" + name.replaceAll("\\", "/")] = [
            hash.slice(0, 16),
            data.length,
          ];
        }
      return { define: { __BOOK_PARTS__: JSON.stringify({ size, files }) } };
    },
    writeBundle({ dir }) {
      for (const [url, [hash, length]] of Object.entries(files)) {
        const data = readFileSync("public" + url);
        const folder = dir + "/assets/books/" + hash;
        mkdirSync(folder, { recursive: true });
        for (let at = 0; at < length; at += size)
          writeFileSync(folder + "/" + at / size, data.subarray(at, at + size));
      }
    },
  };
}

// The first page needs only the names of the lessons. app/lessons.ts loads the texts.
const outline: Plugin = {
  name: "lesson-outline",
  enforce: "pre",
  transform(code, id) {
    if (!id.endsWith("topic.json?outline")) return;
    const { title, description, lessons } = JSON.parse(code);
    const keys = ["id", "title", "lecture", "source", "refs"];
    const topic = {
      title,
      description,
      lessons: lessons.map((lesson: Record<string, unknown>) =>
        Object.fromEntries(keys.map((key) => [key, lesson[key]])),
      ),
    };
    return { code: "export default " + JSON.stringify(topic), map: null };
  },
};

export default defineConfig({
  plugins: [outline, react(), tailwind(), bookParts(2 ** 17)],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: "icons", test: /node_modules[\\/]lucide-react/ }],
        },
      },
    },
  },
  optimizeDeps: { include: ["pdfjs-dist"] },
});
