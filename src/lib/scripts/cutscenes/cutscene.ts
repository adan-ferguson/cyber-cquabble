import { Container } from 'pixi.js'
import { CoolEvents } from '#lib/scripts/utils/coolEvents.ts'
import { CoolCounter } from '#lib/scripts/utils/coolCounter.ts'
import type { XY } from '#lib/scripts/utils/XY.ts'
import { VfxLayer } from '#lib/scripts/pixi/vfx/vfxLayer.ts'
import type { CutsceneActor } from '#lib/scripts/cutscenes/cutsceneActor.ts'

class Cutscene extends Container {
	events = CoolEvents.map({
		finished() {},
		textRenderRequested(_text: string, _position: XY) {},
	})
	timeline = new CoolCounter()
	#finished = false
	actorsLayer: Container<CutsceneActor>
	vfxLayerFront: VfxLayer
	vfxLayerBack: VfxLayer
	constructor() {
		super()
		this.actorsLayer = new Container<CutsceneActor>()
		this.vfxLayerBack = new VfxLayer()
		this.vfxLayerFront = new VfxLayer()
		this.addChild(this.vfxLayerBack, this.actorsLayer, this.vfxLayerFront)
	}
	setText(text: string, position: XY) {
		this.events.textRenderRequested.emit(text, position)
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
		this.timeline.value += delta
	}
}

export default Cutscene
