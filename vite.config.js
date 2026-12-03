import { defineConfig, normalizePath } from "vite";
import { readdirSync } from "node:fs";
import path from "node:path";

const moduleId = "virtual:gallery-photos";
const resolvedId = "\0" + moduleId;
const imageExtension = /\.(avif|gif|jpe?g|png|svg|webp|bmp|ico)$/i;
const label = value => value.replace(/[-_]+/g, " ").trim();

export default defineConfig({
  plugins: [{
    name: "gallery-photos",
    configureServer(server) {
      const directory = normalizePath(path.resolve(server.config.publicDir, "images/gallery"));
      server.watcher.add(directory);
      const refresh = file => {
        if (!normalizePath(file).startsWith(directory + "/")) return;
        const module = server.moduleGraph.getModuleById(resolvedId);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", refresh);
      server.watcher.on("unlink", refresh);
    },
    resolveId(id) {
      if (id === moduleId) return resolvedId;
    },
    load(id) {
      if (id !== resolvedId) return;
      const directory = path.resolve("public/images/gallery");
      const photos = [];
      const scan = (relative = "") => {
        const folder = path.join(directory, relative);
        let entries;
        try { entries = readdirSync(folder, { withFileTypes: true }); }
        catch (error) {
          if (error.code === "ENOENT") return;
          throw error;
        }
        for (const entry of entries) {
          const file = path.join(relative, entry.name);
          if (entry.isDirectory()) scan(file);
          else if (entry.isFile() && imageExtension.test(entry.name)) {
            const segments = file.split(path.sep);
            photos.push({
              src: "images/gallery/" + segments.map(encodeURIComponent).join("/"),
              title: label(path.parse(entry.name).name),
              category: segments.length > 1 ? label(segments[0]) : "Gallery",
            });
          }
        }
      };
      scan();
      photos.sort((a, b) => a.src.localeCompare(b.src, undefined, { numeric: true }));
      return `export default ${JSON.stringify(photos)};`;
    },
  }],
});
