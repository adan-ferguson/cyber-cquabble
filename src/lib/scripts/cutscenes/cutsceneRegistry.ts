import Cutscene from '#lib/scripts/cutscenes/cutscene.ts'
import { cutsceneLoop1 } from '#lib/scripts/cutscenes/defs/cutsceneLoop1.ts'
import { cutsceneLoop2 } from '#lib/scripts/cutscenes/defs/cutsceneLoop2.ts'
import { cutsceneLoop3Worst } from '#lib/scripts/cutscenes/defs/cutsceneLoop3Worst.ts'
import { cutsceneLoop3Best } from '#lib/scripts/cutscenes/defs/cutsceneLoop3Best.ts'
import type { GameController } from '#lib/scripts/gameController.ts'

export type CutsceneId = 'loop1' | 'loop2' | 'loop3_worst' | 'loop3_best'

const CUTSCENE_MAP: Record<CutsceneId, (gc: GameController) => Cutscene> = {
	loop1: cutsceneLoop1,
	loop2: cutsceneLoop2,
	loop3_worst: cutsceneLoop3Worst,
	loop3_best: cutsceneLoop3Best,
}

function create(id: CutsceneId, gc: GameController): Cutscene {
	const cutscene = CUTSCENE_MAP[id](gc)
	if (!cutscene) {
		throw 'Invalid cutscene id'
	}
	return cutscene
}

export const CutsceneRegistry = {
	create,
	getIds() {
		return Object.keys(CUTSCENE_MAP) as CutsceneId[]
	},
	isValidId(id: string): id is CutsceneId {
		return id in CUTSCENE_MAP
	},
}
