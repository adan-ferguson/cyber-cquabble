import Cutscene from '#lib/scripts/cutscenes/cutscene.ts'
import { ManActor } from '#lib/scripts/cutscenes/actors/manActor.ts'
import { particlesAnimation } from '#lib/scripts/pixi/vfx/particlesAnimation.ts'
import type { GameController } from '#lib/scripts/gameController.ts'
import { XY } from '#lib/scripts/utils/XY.ts'
import { VfxAnimation } from '#lib/scripts/pixi/vfx/vfxAnimation.ts'
import { SpearSprite } from '#lib/scripts/pixi/spearSprite.ts'

export function cutsceneLoop1(gc: GameController) {
	const princess = createPrincessActor()
	const man = createManActor()
	const redMan = createRedManActor()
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
			cutscene.setText(
				'Sorry, this was an illusion devisut by...uh...I dunno, Dracula?',
				redMan.position,
				'red',
			)
		})
		.add(8.4, () => {
			cutscene.setText('...', man.position, 'cyan')
		})
		.add(11.4, () => {
			cutscene.setText(
				'Anyway, to save the princess, play the entire game again!',
				redMan.position,
				'red',
			)
		})
		.add(15.5, () => {
			cutscene.clearText()
			man.sprite.attack()
			const origin = man.position
			const spearSprite = SpearSprite.create({
				style: 'small',
				tint: 'cyan',
				angle: 0,
			})
			cutscene.vfxLayerFront.addAnimation(
				new VfxAnimation(spearSprite, {
					duration: 2,
					update({ time }) {
						spearSprite.position = XY.sum(origin, XY.scale({ x: 1, y: 0 }, time * 64))
					},
				}),
			)
		})
		.add(16.1, () => {
			redMan.jump(24)
		})
		.add(18, () => {
			man.run(42)
			redMan.run(42)
		})
		.add(21, () => {
			cutscene.finish()
		})
	return cutscene
}

function createPrincessActor() {
	const actor = new ManActor()
	actor.sprite.tint = 'hotpink'
	return actor
}

function createManActor() {
	const actor = new ManActor()
	actor.sprite.tint = 'cyan'
	return actor
}

function createRedManActor() {
	const actor = new ManActor()
	actor.sprite.tint = 'red'
	return actor
}
