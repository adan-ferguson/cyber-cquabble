<script lang="ts">
  import type {CutscenePhase} from '#lib/scripts/gameController.ts'
  import {CoolEvents} from '#lib/scripts/utils/coolEvents.ts'

  const { phase }: {
    phase: CutscenePhase
  } = $props()

  let skipPct = $state(0)

  $effect(() => {
    skipPct = 0
    return CoolEvents.subscribe(phase.cutscene.events, {
      skipChanged(pct) {
        skipPct = pct
      },
      finished() {
        console.log('finished')
        skipPct = 0
      },
    })
  })

</script>

<div class="skip-meter">
  {#if skipPct > 0}
    <div class="skip-label">Skip</div>
    <div class="skip-track">
      <div
        class="skip-fill"
        style={`width: ${skipPct * 100 + 5}%`}
      ></div>
    </div>
  {/if}
</div>

<style>
  .skip-meter {
    position: absolute;
    right: 5cqh;
    bottom: 5cqh;
    width: 22cqh;
    color: white;
    font-size: 2cqh;
    text-shadow: 1px 1px 0 black;
  }
  .skip-label {
     margin-bottom: 0.75cqh;
   }
  .skip-track {
    width: 100%;
    height: 1.5cqh;
    border: 0.25cqh solid white;
    background: black;
    box-sizing: border-box;
  }
  .skip-fill {
    height: 100%;
    background: white;
    transition: width 0.05s linear;
  }
</style>