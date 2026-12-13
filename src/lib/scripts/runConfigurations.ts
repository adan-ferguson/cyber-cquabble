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
		adapter: 'static',
		sendTelemetry: true,
	},
}

export const RunConfigurations = {
	getProps(mode: string): RunConfigurationProps {
		return {
			adapter: 'static',
			telemetrySource: mode,
			sendTelemetry: true,
			...(MODES[mode] ?? {}),
		}
	},
}
