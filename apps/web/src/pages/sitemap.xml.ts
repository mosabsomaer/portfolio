import type { APIRoute } from "astro";
import { openSource } from "@/data/open-source";
import { locales } from "@/i18n/config";

// Every page path, without the locale prefix. Add new routes here.
const paths = ["/", ...openSource.map((p) => `/projects/${p.slug}/`)];

export const GET: APIRoute = ({ site }) => {
	const url = (locale: string, path: string) =>
		new URL(`/${locale}${path}`, site).href;

	const entries = paths.flatMap((path) =>
		locales.map((locale) => {
			const alternates = locales
				.map(
					(alt) =>
						`<xhtml:link rel="alternate" hreflang="${alt}" href="${url(alt, path)}"/>`,
				)
				.join("");
			return `<url><loc>${url(locale, path)}</loc>${alternates}</url>`;
		}),
	);

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
	return new Response(xml, {
		headers: { "Content-Type": "application/xml; charset=utf-8" },
	});
};
