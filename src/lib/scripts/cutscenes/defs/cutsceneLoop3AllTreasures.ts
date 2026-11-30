import Cutscene from '#lib/scripts/cutscenes/cutscene.ts'
import type { GameController } from '#lib/scripts/gameController.ts'

export function cutsceneLoop3AllTreasures(gc: GameController) {
	return new Cutscene(gc)
}
