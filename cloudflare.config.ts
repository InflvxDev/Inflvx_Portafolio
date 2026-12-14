import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "inflvxportafolio",
		compatibilityDate: "2026-03-10",
		compatibilityFlags: [
			"global_fetch_strictly_public",
		],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		observability: {
			enabled: true,
		},
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
