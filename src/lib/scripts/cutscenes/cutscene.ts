import { type ColorSource, Container } from 'pixi.js'
import { CoolEvents } from '#lib/scripts/utils/coolEvents.ts'
import type { XY } from '#lib/scripts/utils/XY.ts'
import { VfxLayer } from '#lib/scripts/pixi/vfx/vfxLayer.ts'
import type { CutsceneActor } from '#lib/scripts/cutscenes/cutsceneActor.ts'
import type { GameController } from '#lib/scripts/gameController.ts'
import { CoolTimeline } from '#lib/scripts/utils/coolTimeline.ts'
import { Consts } from '#lib/scripts/consts.ts'
import { SpearSprite } from '#lib/scripts/pixi/spearSprite.ts'
import { VfxAnimation } from '#lib/scripts/pixi/vfx/vfxAnimation.ts'

export type TextData = {
	text: string
	color: ColorSource
	position: XY
}

class Cutscene extends Container {
	events = CoolEvents.map({
		finished() {},
	})
	timeline = new CoolTimeline()
	#finished = false
	actorsLayer: Container<CutsceneActor>
	vfxLayerFront: VfxLayer
	vfxLayerBack: VfxLayer
	#gc: GameController
	#currentText: string = ''
	constructor(gc: GameController) {
		super()
		this.#gc = gc
		this.x = this.width / 2
		this.y = this.height / 2
		this.actorsLayer = new Container<CutsceneActor>()
		this.vfxLayerBack = new VfxLayer()
		this.vfxLayerFront = new VfxLayer()
		this.addChild(this.vfxLayerBack, this.actorsLayer, this.vfxLayerFront)
	}
	get width() {
		return Consts.GAME_WIDTH
	}
	get height() {
		return Consts.GAME_HEIGHT
	}
	clearText() {
		if (this.#currentText) {
			this.#gc.overlayTextController.remove(this.#currentText)
			this.#currentText = ''
		}
	}
	setText(text: string, speakerPosition: XY, color: string) {
		this.clearText()
		this.#currentText = crypto.randomUUID()
		this.#gc.overlayTextController.addText({
			text,
			origin: {
				x: speakerPosition.x + this.width / 2 + 5,
				y: speakerPosition.y - 15 + this.height / 2,
			},
			color,
			uuid: this.#currentText,
		})
	}
	shootSpear() {
		this.vfxLayerFront.addAnimation(
			new VfxAnimation(
				SpearSprite.create({
					style: 'small',
					tint: color,
					origin: origin,
				}),
				{},
			),
		)
	}
	finish() {
		if (this.#finished) {
			throw 'Cutscene already finished'
		}
		this.#finished = true
		this.events.finished.emit()
	}
	update(delta: number) {
		if (this.#finished) {
			return
		}
		for (const child of this.actorsLayer.children) {
			child.update(delta)
		}
		this.vfxLayerBack.update(delta)
		this.vfxLayerFront.update(delta)
		this.timeline.update(delta)
	}
}

export default Cutscene
