import { type ColorSource, Container } from 'pixi.js'
import { CoolEvents } from '#lib/scripts/utils/coolEvents.ts'
import type { XY } from '#lib/scripts/utils/XY.ts'
import { VfxLayer } from '#lib/scripts/pixi/vfx/vfxLayer.ts'
import type { CutsceneActor } from '#lib/scripts/cutscenes/cutsceneActor.ts'
import type { GameController } from '#lib/scripts/gameController.ts'
import { CoolTimeline } from '#lib/scripts/utils/coolTimeline.ts'
import { Consts } from '#lib/scripts/consts.ts'
import { getInputState } from '#lib/scripts/game/player/inputManager.ts'
import { clamp } from '#lib/scripts/utils/clamp.ts'

export type TextData = {
	text: string
	color: ColorSource
	position: XY
}

const SKIP_TIME = 1

class Cutscene extends Container {
	events = CoolEvents.map({
		finished() {},
		skipChanged(_pct: number) {},
	})
	timeline = new CoolTimeline()
	#finished = false
	actorsLayer: Container<CutsceneActor>
	vfxLayerFront: VfxLayer
	vfxLayerBack: VfxLayer
	#gc: GameController
	#currentText: string = ''
	#skipTimer = 0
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
	get skipPct() {
		return clamp(this.#skipTimer / SKIP_TIME, 0, 1)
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
	finish() {
		if (this.#finished) {
			throw 'Cutscene already finished'
		}
		this.clearText()
		this.#finished = true
		this.events.finished.emit()
	}
	update(delta: number) {
		const state = getInputState()
		const previousSkipPct = this.skipPct
		if (state.button1 || state.button2) {
			this.#skipTimer += delta
			if (this.skipPct === 1) {
				this.finish()
			}
		} else {
			this.#skipTimer = 0
		}
		if (this.skipPct !== previousSkipPct) {
			this.events.skipChanged.emit(this.skipPct)
		}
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
