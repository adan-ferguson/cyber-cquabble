import type { InputState } from '#lib/scripts/game/player/inputManager.ts'

export class AttractMode {
	getInputState(): InputState {
		return {
			moveX: 0,
			moveY: 0,
			button1: false,
			button2: false,
			pause: false,
		}
	}
	update(delta: number) {}
}
