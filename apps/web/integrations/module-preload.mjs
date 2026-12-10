import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Astro puts the page scripts at the end of <body>, and code they share (GSAP) in a separate
// chunk the browser only finds after the entry script has downloaded and parsed. On a phone
// that chain held up the hero animation, and with it LCP. This adds
// <link rel="modulepreload"> for every chunk the entry scripts import, so all of them start
// downloading with the HTML.

const ENTRY = /<script type="module" src="(\/_astro\/[^"]+\.js)"/g;
// Minified static imports: import"./a.js" and import{x}from"./a.js"
const STATIC_IMPORT = /(?:import|from)\s*"\.\/([^"]+\.js)"/g;

async function htmlFiles(dir) {
	const entries = await readdir(dir, { withFileTypes: true, recursive: true });
	return entries
		.filter((e) => e.isFile() && e.name.endsWith(".html"))
		.map((e) => join(e.parentPath, e.name));
}

export default function modulePreload() {
	return {
		name: "module-preload",
		hooks: {
			"astro:build:done": async ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				const importsOf = new Map(); // chunk URL -> URLs it imports, cached across pages

				const collect = async (url, seen) => {
					if (seen.has(url)) return;
					seen.add(url);
					if (!importsOf.has(url)) {
						const code = await readFile(join(root, url), "utf8");
						const base = url.slice(0, url.lastIndexOf("/") + 1);
						importsOf.set(
							url,
							[...code.matchAll(STATIC_IMPORT)].map((m) => base + m[1]),
						);
					}
					for (const dep of importsOf.get(url)) await collect(dep, seen);
				};

				let pages = 0;
				for (const file of await htmlFiles(root)) {
					const html = await readFile(file, "utf8");
					const entries = [...html.matchAll(ENTRY)].map((m) => m[1]);
					if (!entries.length) continue;

					const seen = new Set();
					for (const entry of entries) await collect(entry, seen);
					const chunks = [...seen].filter((url) => !entries.includes(url));
					if (!chunks.length) continue;

					const links = chunks
						.map((url) => `<link rel="modulepreload" href="${url}">`)
						.join("");
					await writeFile(file, html.replace("</head>", `${links}</head>`));
					pages++;
				}
				logger.info(`Added modulepreload links to ${pages} page(s).`);
			},
		},
	};
}
