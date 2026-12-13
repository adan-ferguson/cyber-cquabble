import { BuildProfiles } from '#lib/scripts/buildProfiles.ts'

export const prerender = BuildProfiles.get().adapter === 'static'
