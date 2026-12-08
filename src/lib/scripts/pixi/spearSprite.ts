import {
	AnimatedSprite,
	Assets,
	type ColorSource,
	type Spritesheet,
	type Texture,
	type TextureSource,
} from 'pixi.js'
import { AssetUtils } from '#lib/scripts/pixi/assetUtils.ts'
import type { ProjectileStyle } from '#lib/scripts/game/projectile.ts'
import { asset } from '$app/paths'

AssetUtils.requestPreload({
	src: asset(`assets/sprites/projectile_small.json`),
	alias: `projectile_small`,
})

AssetUtils.requestPreload({
	src: asset(`assets/sprites/projectile_large.json`),
	alias: `projectile_large`,
})

const frames: Map<ProjectileStyle, Texture<TextureSource<any>>[]> = new Map()

type Options = {
	style: ProjectileStyle
	angle: number
	tint: ColorSource
}

export const SpearSprite = {
	create(options: Options) {
		const spritesheet = Assets.get<Spritesheet>(`projectile_${options.style}`)
		if (!spritesheet) {
			throw new Error('The projectile spritesheet has not been loaded')
		}
		const sprite = new AnimatedSprite({
			textures: getFrames(options.style),
			animationSpeed: 0.33,
			loop: true,
			autoPlay: true,
			anchor: { x: 0.5, y: 0.5 },
			rotation: options.angle,
		})
		sprite.tint = options.tint
		return sprite
	},
}

function getFrames(style: ProjectileStyle) {
	if (!frames.has(style)) {
		const spritesheet = Assets.get<Spritesheet>(`projectile_${style}`)
		if (!spritesheet) {
			throw new Error('The man spritesheet has not been loaded')
		}
		frames.set(style, extractFrames(spritesheet))
	}
	return frames.get(style)!
}

function extractFrames(spritesheet: Spritesheet) {
	const textureNames = Object.keys(spritesheet.textures).sort(
		(a, b) => getFrameNumber(a) - getFrameNumber(b),
	)
	return textureNames.map((name) => spritesheet.textures[name]!)
}

function getFrameNumber(name: string) {
	const match = name.match(/(\d+)/)

	if (!match) {
		throw new Error(`Could not find a frame number in sprite name "${name}"`)
	}

	return Number(match[1])
}
