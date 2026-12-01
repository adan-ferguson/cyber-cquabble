<script lang="ts">
  import type {CutscenePhase} from '#lib/scripts/gameController.ts'

  const { phase }: {
    phase: CutscenePhase
  } = $props()

  $effect(() => {
    phase.cutscene.events.skipping.listen((t) => {
      
    })
  })

</script>

<div class="skipper">
  Skip
</div>

<style>

</style>