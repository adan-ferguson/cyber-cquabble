import type { InputState } from '#lib/scripts/game/player/inputManager.ts'

type AttractInput = InputState & {
	duration: number
}

const input = (duration: number, overrides: Partial<InputState> = {}): AttractInput => ({
	duration,
	moveX: 0,
	moveY: 0,
	button1: false,
	button2: false,
	pause: false,
	...overrides,
})

const script = [
	input(0.8, { moveX: -1 }),
	input(0.15, { button1: true }),
	input(0.4),
	input(0.12, { moveX: 1 }),
	input(0.4),
	input(0.4, { moveX: -1 }),
	input(1.4),
	input(0.1, { moveX: 1 }),
	input(0.8),
	input(0.22, { moveX: -1 }),
	input(0.3, { moveX: -1, button2: true }),
	input(0.85, { moveX: -1 }),
	input(0.3, { moveX: -1, button2: true }),
	input(1),
	input(0.1, { moveX: 1 }),
	input(1),
	input(0.4, { button1: true }),
	input(1.25, { moveX: -1 }),
]

export class AttractMode {
	#step = 0
	#stepTime = 0
	getInputState(): InputState {
		const current = script[this.#step]
		return (
			current ?? {
				moveX: 0,
				moveY: 0,
				button1: false,
				button2: false,
				pause: false,
			}
		)
	}
	update(delta: number) {
		this.#stepTime += delta
		const current = script[this.#step]
		if (!current) {
			return
		}
		if (this.#stepTime >= current.duration) {
			this.#step++
			this.#stepTime = 0
		}
	}
}
