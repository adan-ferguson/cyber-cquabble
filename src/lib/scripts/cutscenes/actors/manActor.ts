import { CutsceneActor } from '#lib/scripts/cutscenes/cutsceneActor.ts'
import CoolRect from '#lib/scripts/utils/coolRect.ts'
import { ManSprite } from '#lib/scripts/pixi/manSprite.ts'

type Options = {
	color: string
}

export class ManActor extends CutsceneActor {
	sprite: ManSprite
	#jumping = false
	#options: Options
	constructor(options: Partial<Options>) {
		super()
		this.#options = {
			color: 'white',
			...options,
		}
		this.sprite = new ManSprite()
		this.sprite.tint = this.#options.color
		this.addChild(this.sprite)
	}
	get bounds() {
		return CoolRect.fromMidpointCoords({
			x: this.x,
			y: this.y,
			width: 8,
			height: 12,
		})
	}
	setFacing(facing: number) {
		this.scale.set(facing > 0 ? 1 : -1, 1)
	}
	run(speed: number) {
		const dir = Math.sign(speed)
		this.setFacing(dir)
		this.velocity = { x: speed, y: 0 }
		this.sprite.run()
	}
	stand() {
		this.velocity = { x: 0, y: 0 }
		this.sprite.stand()
	}
	jump(xVel: number) {
		this.velocity = { x: xVel, y: -48 }
		this.accel = { x: 0, y: 96 }
		this.sprite.jump()
		this.#jumping = true
	}
	override update(delta: number) {
		if (this.#jumping && this.velocity.y > 0 && this.y > 0) {
			this.#jumping = false
			this.sprite.stand()
			this.velocity = { x: 0, y: 0 }
			this.accel = { x: 0, y: 0 }
		}
		super.update(delta)
	}
}
