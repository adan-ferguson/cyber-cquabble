export class CoolTimeline {
	#callbacks = new Set<{ time: number; callback: () => void }>()
	#time = 0
	#nextTime = 0

	add(duration: number, callback: () => void) {
		this.#callbacks.add({
			time: this.#nextTime,
			callback,
		})

		this.#nextTime += duration
		return this
	}

	update(delta: number) {
		this.#time += delta

		for (const entry of this.#callbacks) {
			if (this.#time >= entry.time) {
				entry.callback()
				this.#callbacks.delete(entry)
			}
		}
	}
}
