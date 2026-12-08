import { CoolAudio } from '#lib/scripts/audio/coolAudio.ts'
import bossAttack from '#lib/assets/sfx/bossattack.ogg'
import bossKill from '#lib/assets/sfx/bosskill.ogg'
import damage from '#lib/assets/sfx/damage2.ogg'
import enemyDeath from '#lib/assets/sfx/damage.ogg'
import playerDeath from '#lib/assets/sfx/dead.ogg'
import enemyShoot from '#lib/assets/sfx/playershoot.ogg'
import jumpGround from '#lib/assets/sfx/jump1.ogg'
import jumpAir from '#lib/assets/sfx/jump2.ogg'
import land from '#lib/assets/sfx/land2.ogg'
import win from '#lib/assets/sfx/win.ogg'
import scoreCounting from '#lib/assets/sfx/scorecount.ogg'
import treasure from '#lib/assets/sfx/treasure.ogg'
import extraLife from '#lib/assets/sfx/extralife.ogg'
import projhit from '#lib/assets/sfx/enemyshoot.ogg'

type Sfx = {
	buffer: AudioBuffer
	duration?: number
	volume: number
	loop: boolean
}

type SfxDef = {
	url: string
	duration?: number
	volume?: number
	loop?: boolean
}

const sfxDefs = {
	bossAttack: { url: bossAttack },
	bossKill: { url: bossKill },
	damage: { url: damage },
	enemyDeath: { url: enemyDeath, volume: 0.7 },
	playerDeath: { url: playerDeath },
	enemyShoot: { url: enemyShoot },
	playerShoot: { url: enemyShoot, volume: 0.7 },
	jumpGround: { url: jumpGround, volume: 0.5 },
	jumpAir: { url: jumpAir, volume: 0.5 },
	land: { url: land, volume: 0.4 },
	win: { url: win },
	scoreCounting: { url: scoreCounting, loop: true },
	treasure: { url: treasure },
	extraLife: { url: extraLife, volume: 0.8 },
	projhit: { url: projhit },
} satisfies Record<string, SfxDef>

type SfxName = keyof typeof sfxDefs

const BASE_SFX_VOLUME = 0.6

const sfxCache = new Map<SfxName, Sfx>()

export const SfxPlayer = {
	async preload() {
		await Promise.all([
			...Object.keys(sfxDefs).map(async (key) => {
				const name = key as SfxName
				const def = sfxDefs[name] as SfxDef
				const buffer = await CoolAudio.loadBuffer(def.url)
				sfxCache.set(name as SfxName, {
					buffer,
					duration: def.duration,
					volume: BASE_SFX_VOLUME * (def.volume ?? 1),
					loop: def.loop ?? false,
				})
			}),
		])
	},
	play(sfxName: SfxName, pan: number = 0) {
		const sfx = sfxCache.get(sfxName)
		if (!sfx) {
			throw new Error(`Sfx was not preloaded: ${sfxName}`)
		}
		return CoolAudio.play(sfx.buffer, 'sfx', {
			duration: sfx.duration,
			volume: sfx.volume,
			pan,
			loop: sfx.loop,
		})
	},
}
