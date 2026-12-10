import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// WCAG 2.2 level AA (includes 2.0 and 2.1 A/AA rules).
const WCAG_AA = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const slugs = ["khazna", "route-hints", "alqawqaa-studio"];
const pages = ["en", "ar"].flatMap((lang) => [
	`/${lang}/`,
	...slugs.map((slug) => `/${lang}/projects/${slug}`),
]);
const themes = ["light", "dark"] as const;

for (const theme of themes) {
	for (const path of pages) {
		test(`${path} [${theme}] has no WCAG AA violations`, async ({ page }) => {
			await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
			await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
			await page.goto(path, { waitUntil: "networkidle" });

			const { violations } = await new AxeBuilder({ page })
				.withTags(WCAG_AA)
				.analyze();

			const summary = violations.map((v) => ({
				id: v.id,
				impact: v.impact,
				help: v.help,
				nodes: v.nodes.map((n) => ({
					target: n.target.join(" "),
					summary: n.failureSummary?.split("\n").slice(0, 2).join(" "),
				})),
			}));
			await test.info().attach("violations", {
				body: JSON.stringify(summary, null, 2),
				contentType: "application/json",
			});
			expect(summary).toEqual([]);
		});
	}
}
