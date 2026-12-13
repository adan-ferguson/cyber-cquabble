type BuildProfile = {
	adapter: 'static' | 'vercel'
	telemetrySource: string
	sendTelemetry: boolean
}

const MODES: Record<string, Partial<BuildProfile>> = {
	vercel: {
		adapter: 'vercel',
	},
	itchio: {
		sendTelemetry: true,
	},
	dev: {
		sendTelemetry: false,
	},
}

export const BuildProfiles = {
	get() {
		return BuildProfiles.getForMode(import.meta.env.MODE ?? 'dev')
	},
	getForMode(mode: string): BuildProfile {
		return {
			adapter: 'static',
			telemetrySource: mode,
			sendTelemetry: true,
			...(MODES[mode] ?? {}),
		}
	},
}
