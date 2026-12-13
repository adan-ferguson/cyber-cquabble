import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({
	ADAPTER: {
		public: false,
		schema: (val) => (['static', 'vercel'].includes(val ?? 'static') ? val : 'static'),
	},
	PUBLIC_TELEMETRY_SOURCE: {
		public: true,
		static: true,
		schema: (val) => (typeof val === 'string' ? val : 'unknown'),
	},
})
