import Cutscene from '#lib/scripts/cutscenes/cutscene.ts'
import type { GameController } from '#lib/scripts/gameController.ts'
import { ManActor } from '#lib/scripts/cutscenes/actors/manActor.ts'

export function cutsceneLoop3Best(gc: GameController) {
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
		.add(4, () => {
			cutscene.setText('Plot Twist: I, the protagonist, am also a woman.', man.position, 'cyan')
		})
		.add(4, () => {
			cutscene.setText('Reflect on this and your biases.', man.position, 'cyan')
		})
		.add(3, () => {
			cutscene.clearText()
		})
		.add(0, () => {
			cutscene.finish()
		})
	return cutscene
}
