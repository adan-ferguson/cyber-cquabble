import Cutscene from '#lib/scripts/cutscenes/cutscene.ts'
import type { GameController } from '#lib/scripts/gameController.ts'
import { ManActor } from '#lib/scripts/cutscenes/actors/manActor.ts'

export function cutsceneLoop3Worst(gc: GameController) {
	const princess = new ManActor({ color: 'hotpink' })
	const man = new ManActor({ color: 'cyan' })
	const cutscene = new Cutscene(gc)
	cutscene.timeline
		.add(0, () => {
			princess.x = cutscene.width * 0.3
			princess.y = 0
			princess.run(-30)
			man.x = cutscene.width * -0.3
			man.y = 0
			man.run(30)
			cutscene.actorsLayer.addChild(princess, man)
		})
		.add(2, () => {
			princess.stand()
			man.stand()
		})
		.add(2.4, () => {
			cutscene.setText('Thank you for saving me!', princess.position, 'hotpink')
		})
		.add(5.5, () => {
			cutscene.setText(
				'Unfortunately, you got the BAD ENDING! So I will not marry you.',
				princess.position,
				'hotpink',
			)
		})
		.add(9.5, () => {
			cutscene.setText("I barely know you, so... that's fine.", man.position, 'cyan')
		})
		.add(11.5, () => {
			cutscene.clearText()
		})
		.add(14, () => {
			cutscene.finish()
		})
	return cutscene
}
