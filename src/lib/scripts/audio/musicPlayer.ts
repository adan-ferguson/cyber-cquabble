import { CoolAudio } from '#lib/scripts/audio/coolAudio.ts'
import { asset } from '$app/paths'
const bossfightLeadin = asset('assets/music/bossfightleadin.ogg')
const bossfight = asset('assets/music/bossfight.ogg')
const spawn = asset('assets/music/spawn.ogg')
const stage1 = asset('assets/music/stage1-v2.ogg')
const stage1Fast = asset('assets/music/stage1-v2-fast.ogg')
const stage2 = asset('assets/music/stage2.ogg')
const stage3 = asset('assets/music/stage3-v2.ogg')
const stage3Fast = asset('assets/music/stage3-v2-fast.ogg')
const stage2Fast = asset('assets/music/stage2fast.ogg')
const hurry = asset('assets/music/hurry.ogg')
const gameOver = asset('assets/music/gameover.ogg')
const cutscene = asset('assets/music/cutscene.ogg')
const victory = asset('assets/music/victory.ogg')

type Music = {
	leadin?: AudioBuffer
	main: AudioBuffer
	fast?: AudioBuffer
	loop?: boolean
	volume: number
}

type MusicDef = {
	leadin?: string
	main: string
	fast?: string
	loop?: boolean
	volume?: number
}

const songDefs = {
	bossfight: {
		leadin: bossfightLeadin,
		main: bossfight,
		loop: true,
		volume: 1.2,
	},
	spawn: {
		main: spawn,
	},
	level1: {
		main: stage1,
		fast: stage1Fast,
		loop: true,
	},
	level2: {
		main: stage2,
		fast: stage2Fast,
		loop: true,
		volume: 1.25,
	},
	level3: {
		main: stage3,
		fast: stage3Fast,
		loop: true,
	},
	hurry: {
		main: hurry,
		loop: true,
	},
	gameOver: {
		main: gameOver,
	},
	cutscene: {
		main: cutscene,
		loop: true,
	},
	victory: {
		main: victory,
		loop: true,
	},
} satisfies Record<string, MusicDef>

export type SongName = keyof typeof songDefs

const songCache = new Map<SongName, Music>()

const BASE_MUSIC_VOLUME = 0.4

const SONG_CHANNEL = 'song'

export const MusicPlayer = {
	async preload() {
		await Promise.all([
			...Object.keys(songDefs).map(async (key) => {
				const name = key as SongName
				const def = songDefs[name] as MusicDef
				const [leadin, main, fast] = await Promise.all([
					def.leadin ? CoolAudio.loadBuffer(def.leadin) : undefined,
					CoolAudio.loadBuffer(def.main),
					def.fast ? CoolAudio.loadBuffer(def.fast) : undefined,
				])
				songCache.set(name as SongName, {
					leadin,
					main,
					fast,
					loop: def.loop,
					volume: (def.volume ?? 1) * BASE_MUSIC_VOLUME,
				})
			}),
		])
	},
	play(songName: SongName, fastVersion: boolean = false) {
		const song = songCache.get(songName)
		if (!song) {
			throw new Error(`Music was not preloaded: ${songName}`)
		}
		const options = {
			loop: song.loop,
			replace: true,
			volume: song.volume,
		}
		if (fastVersion && song.fast) {
			CoolAudio.play(song.fast, SONG_CHANNEL, options)
		} else if (song.leadin) {
			CoolAudio.play([song.leadin, song.main], SONG_CHANNEL, options)
		} else {
			CoolAudio.play(song.main, SONG_CHANNEL, options)
		}
	},
	stop() {
		CoolAudio.stop(SONG_CHANNEL)
	},
	mute() {
		CoolAudio.mute(SONG_CHANNEL)
	},
	unmute() {
		CoolAudio.unmute(SONG_CHANNEL)
	},
}
