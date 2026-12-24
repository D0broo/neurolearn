import { topics, type Topic } from "./model";

// Importing this file adds the lesson texts to the outlines in the model.
const files = import.meta.glob<Topic>("../../content/*/*/topic.json", {
  eager: true,
  import: "default",
});
for (const [path, { lessons }] of Object.entries(files)) {
  const outline =
    topics[path.split("content")[1].replace("/topic.json", "")].lessons;
  lessons.forEach((lesson, i) => Object.assign(outline[i], lesson));
}
