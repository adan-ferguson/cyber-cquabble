import { GameEntity } from '#lib/scripts/game/gameEntity.ts'
import type { GameEntityEl } from '../pixi/entities/gameEntityEl'
import { ProjectileEl } from '#lib/scripts/pixi/entities/projectileEl.ts'
import type { ColorSource } from 'pixi.js'
import type { GameController } from '#lib/scripts/gameController.ts'
import { Player } from '#lib/scripts/game/player/player.ts'
import { Enemy } from '#lib/scripts/game/entities/enemy.ts'
import type { XY } from '#lib/scripts/utils/XY.ts'
import CoolRect from '#lib/scripts/utils/coolRect.ts'
import type { LevelInstance } from '#lib/scripts/game/levelInstance.ts'

export type ProjectileStyle = 'small' | 'large' | 'dot'

type Options = {
	style: ProjectileStyle
	hitbox: XY
	wallHitbox: XY
	source: GameEntity
	lifetime: number
	x: number
	y: number
	velX: number
	velY: number
	angle: number
	tint: ColorSource
	scale?: number
}

export class Projectile extends GameEntity {
	constructor(
		level: LevelInstance,
		public options: Options,
	) {
		super(level)
		this.x = options.x
		this.y = options.y
		this.velX = options.velX
		this.velY = options.velY
		this.scale = options.scale ?? 1
	}
	public update2(delta: number) {
		this.time += delta
		if (this.time > this.options.lifetime) {
			this.destroy('lifetime')
		}
		if (this.options.source instanceof Player) {
			const target = this.level.entitiesManager.activeEntities.find(
				(ent) => ent.canBeHitByPlayer && ent.worldBounds.intersects(this.worldBounds),
			)
			if (target) {
				target.takeDamage(1)
				this.playSfx('projhit')
				this.playSfx('damage')
				this.destroy('hit')
			}
		} else if (this.options.source instanceof Enemy) {
			const { player } = this.level
			if (player && player.isReady && player.worldBounds.intersects(this.worldBounds)) {
				player.takeDamage(1)
				this.playSfx('projhit')
				this.playSfx('damage')
				this.destroy('hit')
			}
		}
		if (this.level.worldCollision.projectileBlockers.some((pb) => pb.intersects(this.wallHitbox))) {
			this.playSfx('projhit')
			this.destroy('hit')
		}
	}
	public createPixiEl(gc: GameController): GameEntityEl {
		return new ProjectileEl(gc, this)
	}
	public get baseWidth(): number {
		return this.options.hitbox.x
	}
	public get baseHeight(): number {
		return this.options.hitbox.y
	}
	public get wallHitbox() {
		return CoolRect.fromMidpointCoords({
			x: this.x,
			y: this.y,
			width: this.options.wallHitbox.x * this.scale,
			height: this.options.wallHitbox.y * this.scale,
		})
	}
}
