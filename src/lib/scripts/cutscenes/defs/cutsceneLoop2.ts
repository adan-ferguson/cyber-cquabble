import Cutscene from '#lib/scripts/cutscenes/cutscene.ts'
import type { GameController } from '#lib/scripts/gameController.ts'
import { particlesAnimation } from '#lib/scripts/pixi/vfx/particlesAnimation.ts'
import { SpearSprite } from '#lib/scripts/pixi/spearSprite.ts'
import { VfxAnimation } from '#lib/scripts/pixi/vfx/vfxAnimation.ts'
import { XY } from '#lib/scripts/utils/XY.ts'
import { ManActor } from '#lib/scripts/cutscenes/actors/manActor.ts'

export function cutsceneLoop2(gc: GameController) {
	const princess = new ManActor({ color: 'hotpink' })
	const man = new ManActor({ color: 'cyan' })
	const redMan = new ManActor({ color: 'red' })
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
		.add(3.2, () => {
			princess.removeFromParent()
			cutscene.vfxLayerFront.addAnimation(particlesAnimation(princess.bounds, 'hotpink', 4, 12))
			redMan.x = princess.x
			redMan.y = princess.y
			redMan.setFacing(-1)
			cutscene.actorsLayer.addChild(redMan)
			man.jump(-24)
		})
		.add(4.4, () => {
			cutscene.setText('Surprise, it was me yet again.', redMan.position, 'red')
		})
		.add(8, () => {
			cutscene.setText('I, for one, am shocked.', man.position, 'cyan')
		})
		.add(11, () => {
			cutscene.setText(
				"There's one more loop, and it's frankly unfair and annoying.",
				redMan.position,
				'red',
			)
		})
		.add(16, () => {
			cutscene.clearText()
			throwSpear()
		})
		.add(16.5, () => {
			redMan.jump(24)
			throwSpear()
		})
		.add(17.52, () => {
			redMan.removeFromParent()
			cutscene.vfxLayerFront.addAnimation(particlesAnimation(redMan.bounds, 'red', 4, 12))
		})
		.add(19.5, () => {
			cutscene.finish()
		})
	return cutscene

	function throwSpear() {
		man.sprite.attack()
		const origin = { x: man.x, y: man.y }
		const spearSprite = SpearSprite.create({
			style: 'small',
			tint: 'cyan',
			angle: 0,
		})
		cutscene.vfxLayerFront.addAnimation(
			new VfxAnimation(spearSprite, {
				duration: 2,
				update({ time }) {
					spearSprite.position = XY.sum(origin, XY.scale({ x: 1, y: 0 }, time * 80))
				},
			}),
		)
	}
}
