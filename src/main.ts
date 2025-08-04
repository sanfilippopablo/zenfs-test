import { fs, configureSingle } from "@zenfs/core";
import { WebAccess } from "@zenfs/dom";

const rootHandle = await navigator.storage.getDirectory();

await configureSingle({
  backend: WebAccess,
  handle: rootHandle,
});

const fileHandle = await rootHandle.getFileHandle("a.txt", { create: true });
const writable = await fileHandle.createWritable();
await writable.write("hello");
await writable.close();

try {
  console.log(await fs.promises.readdir("/", { withFileTypes: true }));
} catch (e) {
  console.log("Failed reading dir");
}

try {
  console.log(await fs.promises.readFile("/a.txt", { encoding: "utf-8" }));
} catch (e) {
  console.log("Failed reading file");
}
