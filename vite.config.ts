import { defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import { sveltekit } from '@sveltejs/kit/vite'
import vercelAdapter from '@sveltejs/adapter-vercel'
import staticAdapter from '@sveltejs/adapter-static'
import { RunConfigurations } from '#lib/scripts/runConfigurations.ts'

function makeStaticAdapter() {
	return staticAdapter({
		// default options are shown. On some platforms
		// these options are set automatically — see below
		pages: 'build',
		assets: 'build',
		precompress: false,
		strict: true,
	})
}

function makeVercelAdapter() {
	return vercelAdapter()
}
export default defineConfig(({ mode }) => {
	const modeProps = RunConfigurations.getPropsForMode(mode)
	const adapter = modeProps.adapter === 'static' ? makeStaticAdapter() : makeVercelAdapter()
	return {
		plugins: [
			sveltekit({
				adapter,
				paths: {
					relative: true,
				},
				prerender:
					modeProps.adapter === 'static'
						? {
								entries: ['/'],
								handleUnseenRoutes: 'ignore',
							}
						: undefined,
			}),
		],
		test: {
			expect: { requireAssertions: true },
			projects: [
				{
					extends: './vite.config.ts',
					test: {
						name: 'client',
						browser: {
							enabled: true,
							provider: playwright(),
							instances: [{ browser: 'chromium', headless: true }],
						},
						include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
						exclude: ['src/lib/server/**'],
					},
				},

				{
					extends: './vite.config.ts',
					test: {
						name: 'server',
						environment: 'node',
						include: ['src/**/*.{test,spec}.{js,ts}'],
						exclude: ['src/**/*.svelte.{test,spec}.{js,ts}'],
					},
				},
			],
		},
	}
})
