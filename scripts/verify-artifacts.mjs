import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const channel = process.argv[2];
assert.ok(["dev", "release"].includes(channel));
const dev = channel === "dev";
const version = process.env.BUILD_VERSION;
assert.ok(version, "Missing BUILD_VERSION");
const base = dev ? "https://gist.githubusercontent.com/VirgilClyne/0b0c5ac2b8977d5461d4b3276d120896/raw/" : `https://github.com/Biliverse/ADBlock/releases/download/v${version}/`;
const suffix = dev ? ".dev" : "";
const modules = ["sgmodule", "plugin", "stoverride", "snippet", "srmodule", "yaml"];
const bundles = ["request", "response", "config"];
const expected = [...modules.map(ext => `BiliBili.ADBlock${suffix}.${ext}`), ...bundles.map(name => `${name}${suffix}.bundle.js`), `BiliBili.ADBlock${suffix}.boxjs.json`];
assert.deepEqual(readdirSync("dist").sort(), expected.sort());
for (const name of expected) {
	const source = readFileSync(`dist/${name}`, "utf8");
	if (name.endsWith(".json")) {
		JSON.parse(source);
		continue;
	}
	assert.ok(source.includes(version), name);
	if (name.endsWith(".js")) {
		assert.doesNotMatch(source, /^import\s/m, name);
		if (name.startsWith("config.")) assert.match(source, /X-PreferencePanes-Version/, name);
	} else {
		assert.doesNotMatch(source, /\{\{[@#]|\{\{version\}\}|\/vundefined\//, name);
		assert.ok(source.includes(base), name);
		for (const link of source.split(base).slice(1)) {
			const asset = link.match(/^[\w.-]+/)[0];
			assert.ok(expected.includes(asset), `${name}: ${asset}`);
		}
	}
}
console.log(`Verified ${expected.length} ${channel} artifacts (${version})`);
