import { defineConfig } from "@nsnanocat/arguments-builder";
import { dm, dynamic, feed, logLevel, output, pgc, privacy, reply, search, splash, storage, view, xlive } from "./arguments-builder.full.config.ts";

export default defineConfig({
	output: { ...output, boxjs: { ...output.boxjs, path: "./dist/BiliBili.ADBlock.boxjs.json" } },
	args: [...splash, ...feed, ...search, ...pgc, ...xlive, ...dynamic, ...view, ...dm, ...reply, ...privacy, ...storage, ...logLevel],
});
