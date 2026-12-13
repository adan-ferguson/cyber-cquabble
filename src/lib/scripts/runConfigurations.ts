type RunConfigurationProps = {
	adapter: 'static' | 'vercel'
	telemetrySource: string
	sendTelemetry: boolean
}

const MODES: Record<string, Partial<RunConfigurationProps>> = {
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

export const RunConfigurations = {
	getProps() {
		return RunConfigurations.getPropsForMode(import.meta.env.MODE ?? 'dev')
	},
	getPropsForMode(mode: string): RunConfigurationProps {
		return {
			adapter: 'static',
			telemetrySource: mode,
			sendTelemetry: true,
			...(MODES[mode] ?? {}),
		}
	},
}
