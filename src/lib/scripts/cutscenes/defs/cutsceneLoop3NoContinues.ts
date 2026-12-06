import Cutscene from '#lib/scripts/cutscenes/cutscene.ts'
import type { GameController } from '#lib/scripts/gameController.ts'
import { ManActor } from '#lib/scripts/cutscenes/actors/manActor.ts'

export function cutsceneLoop3NoContinues(gc: GameController) {
	const princess = new ManActor({ color: 'hotpink' })
	const man = new ManActor({ color: 'cyan' })
	const cutscene = new Cutscene(gc)
	cutscene.timeline
		.add(2, () => {
			princess.x = cutscene.width * 0.3
			princess.y = 0
			princess.run(-30)
			man.x = cutscene.width * -0.3
			man.y = 0
			man.run(30)
			cutscene.actorsLayer.addChild(princess, man)
		})
		.add(0.5, () => {
			princess.stand()
			man.stand()
		})
		.add(3, () => {
			cutscene.setText('Wow you beat the game without continues!', princess.position, 'hotpink')
		})
		.add(4, () => {
			cutscene.setText(
				'Though it would be more impressive if you also collected all the lemons.',
				princess.position,
				'hotpink',
			)
		})
		.add(2.5, () => {
			cutscene.setText('Who cares?', man.position, 'cyan')
		})
		.add(2.5, () => {
			cutscene.clearText()
		})
		.add(0, () => {
			cutscene.finish()
		})
	return cutscene
}
