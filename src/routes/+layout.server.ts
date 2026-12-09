import { ADAPTER } from '$app/env/private'
export const prerender = ADAPTER === 'static'
