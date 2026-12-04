import type { GameController } from '#lib/scripts/gameController.ts'
import { type Man } from '#lib/scripts/game/entities/man.ts'
import { particlesAnimation } from '#lib/scripts/pixi/vfx/particlesAnimation.ts'
import { type AnimationDef, ManSprite } from '#lib/scripts/pixi/manSprite.ts'
import { GameEntityEl } from '#lib/scripts/pixi/entities/gameEntityEl.ts'

export type ManAnimationType = 'run' | 'attack' | 'attackWindup' | 'stand'

const defs: Record<ManAnimationType, AnimationDef> = {
	run: {
		frames: [0, 2, 3, 4],
		loop: true,
	},
	attack: {
		frames: [6, 7],
		speed: 0.3,
	},
	attackWindup: {
		frames: [5],
	},
	stand: {
		frames: [0],
	},
}

const DAMAGE_FLASH_TIME = 0.1

export class ManEl extends GameEntityEl {
	#flashTime = 0
	private sprite: ManSprite
	constructor(
		gc: GameController,
		private man: Man,
	) {
		super(gc, man)
		this.sprite = new ManSprite()
		this.sprite.setAnimation(defs[man.currentAnimation])
		this.sprite.tint = this.getHealthBasedColor()
		this.addChild(this.sprite)
		man.destroyed.listen(() => {
			gc.addAnimation(particlesAnimation(man.worldBounds, this.getHealthBasedColor(), 2, 3))
		})
		man.animationChanged.listen(() => {
			this.sprite.setAnimation(defs[man.currentAnimation])
		})
		man.damageTaken.listen(() => {
			this.#flashTime = DAMAGE_FLASH_TIME
			this.sprite.tint = 'white'
		})
	}

	override get minHealthColor() {
		return this.man.crazy ? 'lime' : super.minHealthColor
	}

	override get maxHealthColor() {
		return this.man.crazy ? 'green' : super.maxHealthColor
	}

	override get debugRects() {
		return [this.man.hitbox]
	}

	update2(delta: number) {
		if (this.#flashTime > 0) {
			this.#flashTime -= delta
			if (this.#flashTime <= 0) {
				this.sprite.tint = this.getHealthBasedColor()
			}
		}
		if (this.man.flashInterval) {
			const flash = Math.floor(this.man.time / this.man.flashInterval) % 2 === 0
			if (flash) {
				this.sprite.tint = 'white'
			} else {
				this.sprite.tint = this.getHealthBasedColor()
			}
		}
	}
}
