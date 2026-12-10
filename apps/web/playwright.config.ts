import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.BASE_URL ?? "http://localhost:4321";

export default defineConfig({
	testDir: "./tests",
	outputDir: "./test-results",
	reporter: [["list"], ["json", { outputFile: "test-results/a11y.json" }]],
	use: { baseURL, ...devices["Desktop Chrome"] },
	webServer: process.env.BASE_URL
		? undefined
		: {
				command: "bun run dev",
				url: baseURL,
				reuseExistingServer: true,
			},
});
