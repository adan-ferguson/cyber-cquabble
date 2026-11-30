import { GameEntityEl } from '#lib/scripts/pixi/entities/gameEntityEl.ts'
import type { Projectile, ProjectileStyle } from '#lib/scripts/game/projectile.ts'
import { Assets, Graphics, type Spritesheet, Texture, TextureSource } from 'pixi.js'
import type { GameController } from '#lib/scripts/gameController.ts'
import { particlesAnimation } from '#lib/scripts/pixi/vfx/particlesAnimation.ts'
import { SpearSprite } from '#lib/scripts/pixi/spearSprite.ts'

export class ProjectileEl extends GameEntityEl {
	constructor(
		gc: GameController,
		private proj: Projectile,
	) {
		super(gc, proj)
		if (proj.options.style === 'dot') {
			this.gfxy()
		} else {
			this.spritey()
		}
		proj.destroyed.listen((reason) => {
			if (reason !== 'hit') {
				return
			}
			gc.addAnimation(particlesAnimation(proj.worldBounds, proj.options.tint, 1, 2))
		})
	}
	gfxy() {
		const gfx = new Graphics()
		const { x, y } = this.proj.options.hitbox
		gfx
			.rect(-x / 2, -y / 2, x, y)
			.fill('red')
			.stroke({ color: 'white', width: 0.25 })
		this.addChild(gfx)
	}
	spritey() {
		this.zIndex = 2
		this.addChild(SpearSprite.create(this.proj.options))
	}
}
