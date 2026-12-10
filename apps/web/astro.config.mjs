import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
// @ts-check
import tailwindcss from "@tailwindcss/vite";
import varlockAstroIntegration from "@varlock/astro-integration";
import { defineConfig } from "astro/config";
import modulePreload from "./integrations/module-preload.mjs";

// Absolute base for sitemap.xml and robots.txt. SITE_URL wins if set;
// otherwise Vercel's production domain (set automatically at build time).
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site =
	process.env.SITE_URL ??
	(productionHost ? `https://${productionHost}` : "http://localhost:4321");

// https://astro.build/config
export default defineConfig({
	site,
	integrations: [
		varlockAstroIntegration({ ssrInjectMode: "resolved-env" }),
		react(),
		modulePreload(),
	],
	output: "static",
	// CSP as a <meta> tag on every page. Astro hashes its own inline and bundled
	// scripts. frame-ancestors can't live in a meta tag, so it's in vercel.json.
	security: {
		csp: {
			scriptDirective: {
				resources: ["'self'", "https://app.cal.com"],
			},
			styleDirective: {
				resources: [
					"'self'",
					"https://app.cal.com",
					// Shiki (<Code>) sets style="" attributes and the Cal.com embed
					// injects <style> tags at runtime; neither can be hashed at build.
					// Scripts stay hash-only, so this does not allow script injection.
					{ resource: "'unsafe-inline'", kind: "attribute" },
					// style-src-elem replaces style-src for <link> too, so repeat the sources.
					{ resource: "'self'", kind: "element" },
					{ resource: "https://app.cal.com", kind: "element" },
					{ resource: "'unsafe-inline'", kind: "element" },
				],
			},
			directives: [
				"default-src 'self'",
				"img-src 'self' data: https:",
				"font-src 'self' data:",
				"connect-src 'self' https://app.cal.com",
				"frame-src https://app.cal.com",
				"object-src 'none'",
				"base-uri 'self'",
				"form-action 'self'",
			],
		},
	},
	// Dev only: let Cloudflare quick tunnels (cloudflared tunnel --url ...) reach the dev server.
	server: { allowedHosts: [".trycloudflare.com"] },
	adapter: vercel(),
	vite: {
		plugins: [tailwindcss()],
	},
});
