<script lang="ts">
  import type {CutscenePhase} from '#lib/scripts/gameController.ts'
  import {onMount} from 'svelte'

  const { phase }: {
    phase: CutscenePhase
  } = $props()

  let skipPct = $state(0)

  onMount(() => {
    skipPct = phase.cutscene.skipPct
  })

</script>

<div class="skipper">
  Skip
</div>

<style>

</style>