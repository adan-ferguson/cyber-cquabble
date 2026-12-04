import { type ColorSource, Container, Graphics } from 'pixi.js'
import type { GameEntity } from '#lib/scripts/game/gameEntity.ts'
import type { GameController } from '#lib/scripts/gameController.ts'
import { Consts } from '#lib/scripts/consts.ts'
import type CoolRect from '#lib/scripts/utils/coolRect.ts'
import { formatHex, interpolate } from 'culori'
import { clamp } from '#lib/scripts/utils/clamp.ts'

const DEBUG = false
const ONE_HEALTH_COLOR = 'magenta'
const MULTI_HEALTH_COLOR = '#600060'

export abstract class GameEntityEl extends Container {
	private debugGfx: Graphics
	protected get debugRects(): CoolRect[] {
		return []
	}
	constructor(
		protected gc: GameController,
		protected entity: GameEntity,
	) {
		super()
		this.zIndex = 0
		this.addChild((this.debugGfx = new Graphics()))
	}
	get minHealthColor() {
		return ONE_HEALTH_COLOR
	}
	get maxHealthColor() {
		return MULTI_HEALTH_COLOR
	}
	getHealthBasedColor(): ColorSource {
		return pctToColor(
			this.minHealthColor,
			this.maxHealthColor,
			(this.entity.health - 1) / this.entity.maxHealth,
		)
	}
	public update(delta: number) {
		this.scale.set(this.entity.scale * this.entity.facing, this.entity.scale)
		this.x = Math.round(this.entity.x * Consts.RESOLUTION) / Consts.RESOLUTION
		this.y = Math.round(this.entity.y * Consts.RESOLUTION) / Consts.RESOLUTION
		if (DEBUG) {
			this.debugGfx
				.clear()
				.rect(...this.entity.localBounds.asXywh())
				.stroke({ color: 0x00ff00, width: 0.25 })
			if (this.entity.hazardHurtbox) {
				this.debugGfx
					.clear()
					.rect(...this.entity.hazardHurtbox.asXywh())
					.stroke({ color: 0xffff00, width: 0.25 })
			}
			// this.debugRects.forEach((r) => {
			// 	this.debugGfx
			// 		.rect(...r.asXywh())
			// 		.stroke({ color: 0x0000ff, width: 0.25 })
			// 		.fill('yellow')
			// })
		}
		this.update2(delta)
	}
	protected update2(_delta: number) {}
}

function pctToColor(minColor: string, maxColor: string, pct: number): ColorSource {
	const ptm = interpolate([minColor, maxColor])
	return formatHex(ptm(clamp(pct, 0, 1)))
}
