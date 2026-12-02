import { TerrainLayer } from '#lib/scripts/pixi/terrain/terrainLayer.ts'
import { EntitiesLayer } from '#lib/scripts/pixi/entities/entitiesLayer.ts'
import { type ColorSource, Container, Graphics } from 'pixi.js'
import type { GameController } from '#lib/scripts/gameController.ts'
import { VfxLayer } from '#lib/scripts/pixi/vfx/vfxLayer.ts'
import type { LevelInstance } from '#lib/scripts/game/levelInstance.ts'
import { spiralSpawnAnimation } from '#lib/scripts/pixi/vfx/spiralSpawnAnimation.ts'
import { Consts } from '#lib/scripts/consts.ts'

export class MainContainer extends Container {
	private terrainLayer: TerrainLayer
	private entitiesLayer: EntitiesLayer
	vfxLayer: VfxLayer
	backgroundLayer = new Graphics()
	constructor(private gc: GameController) {
		super()
		this.terrainLayer = new TerrainLayer()
		this.entitiesLayer = new EntitiesLayer(gc)
		this.vfxLayer = new VfxLayer()
		this.addChild(this.backgroundLayer, this.terrainLayer, this.entitiesLayer, this.vfxLayer)
		gc.phaseChanged.listen((phase) => {
			this.vfxLayer.clear()
			this.entitiesLayer.clear()
			this.terrainLayer.clear()
			this.visible = phase.kind === 'wave'
			if (phase.kind === 'wave') {
				const level = gc.game?.level
				if (!level) {
					throw new Error('Wave phase requires an active level')
				}
				this.terrainLayer.setLevel(level)
			}
		})
	}
	setColor(color: ColorSource) {
		this.backgroundLayer.clear().rect(0, 0, Consts.GAME_WIDTH, Consts.GAME_HEIGHT).fill(color)
	}
	update(delta: number) {
		if (!this.visible) {
			return
		}
		this.entitiesLayer.update(delta)
		this.vfxLayer.update(delta)
	}
	showPlayerSpawnAnimation(level: LevelInstance) {
		return new Promise<void>((onFinished) => {
			this.vfxLayer.addAnimation(
				spiralSpawnAnimation({
					targetPosition: level.player.xy,
					onFinished,
					color: 'cyan',
				}),
			)
		})
	}
}
