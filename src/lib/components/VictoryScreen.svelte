<script lang="ts">
  import type {VictoryPhase} from '#lib/scripts/gameController.ts'

  const { phase }: { phase: VictoryPhase } = $props()
  const game = $derived(phase.game)
</script>
<div class="mid-wave-overlay">
  <div class="crazy-text">Congratulations!</div>
  <div>You have completed a great game!</div>
  <br/>
  <div class="stats">
    <span>Final Score:</span><span class="value">{game.score.toString().padStart(12, '0')}</span>
    <span>Deaths:</span><span class="value">{game.deaths}</span>
    <span>Continues Used:</span><span class="value">{game.continuesUsed}</span>
    <span>Lemons:</span><span class="value" class:crazy-text={game.treasures.allCollected}>{game.treasures.collectedCount} out of 30</span>
  </div>
</div>