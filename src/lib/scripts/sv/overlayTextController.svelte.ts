import { SvelteSet } from 'svelte/reactivity'
import { XY } from '#lib/scripts/utils/XY.ts'

type TextDef = {
	text: string
	origin: XY
	velocity: XY
	startTime: number
	duration: number
	uuid: string
	color: string
}

type OverlayTextInstance = {
	def: TextDef
	currentPosition: XY
	t: number
}

type AddParams = {
	uuid?: string
	text: string
	origin: XY
	velocity?: XY
	duration?: number
	color?: string
}

export class OverlayTextController {
	texts = new SvelteSet<TextDef>()
	time = $state(0)
	get instances(): OverlayTextInstance[] {
		const time = this.time
		return [...this.texts].map((def) => {
			const delta = time - def.startTime
			return {
				def,
				currentPosition: XY.sum(def.origin, XY.scale(def.velocity, delta)),
				t: delta / def.duration,
			}
		})
	}
	addText(options: AddParams) {
		this.texts.add({
			uuid: options.uuid ?? crypto.randomUUID(),
			startTime: this.time,
			duration: options.duration ?? 0,
			origin: options.origin,
			text: options.text,
			velocity: options.velocity ?? { x: 0, y: 0 },
			color: options.color ?? 'white',
		})
	}
	addFlyingText(options: AddParams) {
		this.addText({
			velocity: { x: 0, y: -5 },
			duration: 1,
			...options,
		})
	}
	addFlyingScore(amount: number, origin: XY) {
		this.addFlyingText({
			text: amount.toString(),
			origin,
			color: 'lime',
		})
	}
	remove(uuid: string) {
		for (const text of this.texts.values()) {
			if (text.uuid === uuid) {
				this.texts.delete(text)
				break
			}
		}
	}
	update(delta: number) {
		this.time += delta
		for (const text of this.texts.values()) {
			if (text.duration > 0 && this.time - text.startTime > text.duration) {
				this.texts.delete(text)
			}
		}
	}
}
