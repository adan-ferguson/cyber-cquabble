import { createClient } from '@supabase/supabase-js'
import { browser } from '$app/env'
import { BuildProfiles } from '#lib/scripts/buildProfiles.ts'

const SUPABASE_URL = 'https://sfhqtpvzdykhgmxrdnbd.supabase.co'
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_pq6j9itvLtgIBJ_pJ-tEtQ_6fmexryP'

let sessionId: string = crypto.randomUUID()
if (browser) {
	try {
		sessionId = localStorage.getItem('telemetry-session') ?? sessionId
		localStorage.setItem('telemetry-session', sessionId)
	} catch (error) {
		console.warn('Persistent telemetry session unavailable', error)
	}
}

const client =
	SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY
		? createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
		: null

export const Telemetry = {
	gameStarted() {
		send('game_started')
	},
	playerDied(wave: number) {
		send('player_died', { wave })
	},
	waveCompleted(wave: number, treasure: boolean) {
		send('wave_completed', { wave, treasure })
	},
	gameCompleted(treasures: number) {
		send('game_completed', { treasures })
	},
}

async function send(kind: string, properties: Record<string, unknown> = {}) {
	if (!client) {
		return
	}
	const { error } = await client.from('game_events').insert({
		kind,
		source: BuildProfiles.get().telemetrySource,
		session_id: sessionId,
		properties,
	})
	if (error) {
		console.error('Telemetry insert failed:', error)
	} else {
		console.log('Telemetry sent:', kind)
	}
}
