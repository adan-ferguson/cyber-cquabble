import { RunConfigurations } from '#lib/scripts/runConfigurations.ts'

export const prerender = RunConfigurations.getProps().adapter === 'static'
