import { Container } from 'pixi.js'
import type { XY } from '#lib/scripts/utils/XY.ts'

export abstract class CutsceneActor extends Container {
	velocity: XY = { x: 0, y: 0 }
	accel: XY = { x: 0, y: 0 }
	protected constructor() {
		super()
	}
	update(delta: number) {
		this.velocity = {
			x: this.velocity.x + this.accel.x * delta,
			y: this.velocity.y + this.accel.y * delta,
		}
		this.x += this.velocity.x * delta
		this.y += this.velocity.y * delta
	}
}
