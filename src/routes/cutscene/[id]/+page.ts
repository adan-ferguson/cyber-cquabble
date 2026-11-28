import { error } from '@sveltejs/kit'
import { CutsceneRegistry } from '#lib/scripts/cutscenes/cutsceneRegistry.ts'

export function load({ params }) {
	const { id } = params
	if (!CutsceneRegistry.isValidId(id)) {
		throw error(400, 'Invalid wave')
	}
	return { id }
}
