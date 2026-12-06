<script lang="ts">
  import type {VictoryPhase} from '#lib/scripts/gameController.ts'

  const { phase }: { phase: VictoryPhase } = $props()
  const game = $derived(phase.game)
</script>
<div class="mid-wave-overlay">
  <div class="crazy-text">Congratulations!</div>
  <div>You have completed a great game!</div>
  <div>   Final Score: {game.score}</div>
  <div>Continues Used: {game.wave}</div>
  <div>        Lemons: <span class:crazy-text={game.treasures.allCollected}>{game.treasures.collectedCount} out of 30</span></div>
</div>