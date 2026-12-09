import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({
	ADAPTER: {
		public: false,
		schema: (val) => (['static', 'vercel'].includes(val ?? 'vercel') ? val : 'vercel'),
	},
})
