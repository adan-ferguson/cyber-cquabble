export class CoolTimeline {
	#callbacks = new Set<{ time: number; callback: () => void }>()
	#time = 0
	add(time: number, callback: () => void) {
		this.#callbacks.add({ time, callback })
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
