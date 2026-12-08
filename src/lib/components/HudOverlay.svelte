<script lang="ts">

  import type {GameController} from '#lib/scripts/gameController.ts'
  import {onMount} from 'svelte'
  import {asset} from '$app/paths'

  const { gc }: {gc: GameController } = $props()

  let wave = $state("")
  let score = $state(0)
  let lives = $state(0)
  let levelName = $state("")
  let darkMode = $state(false)
  let gameOn = $state(false)
  let attractMode = $state(false)

  const scoreDisplay = $derived(score.toString().padStart(12, '0'))

  onMount(() => {
    return gc.updated.listen(() => {
      attractMode = gc.game?.isAttractMode ?? false
      score = gc.game?.score ?? 0
      wave = gc.game ? gc.game.wave.toString() : ""
      lives = gc.game?.lives ?? 0
      levelName = attractMode ? 'Demo' : (gc.game?.level?.displayName ?? "")
      darkMode = gc.phase.kind !== 'wave'
      gameOn = !!gc.game
    })
  })
</script>

<div
  class="size-full main"
  class:dark-mode={darkMode}
>
  <div class="top">
    {levelName}
  </div>
  <div class="bottom" style:visibility={gameOn && !attractMode ? 'visible' : 'hidden'}>
    <div class="lives-and-score">
      {lives}x
      <img src={asset("assets/sprites/man-icon.png")} alt="Lives">
      {scoreDisplay}
    </div>
    <div>
      Wave {wave}
    </div>
  </div>
</div>

<style>
  div.main {
    z-index: 10;
    color: black;
    pointer-events: none;
    font-size: 3.5cqh;
    &.dark-mode {
      color: white;
    }
  }
  .top {
    position: absolute;
    top: 0.5cqh;
    left: 0;
    width: 100%;
    text-align: center;
  }
  .bottom {
    position: absolute;
    left: 5cqh;
    right: 5cqh;
    bottom: 0.5cqh;

    display: flex;
    flex-direction: row;
    justify-content: space-between;

    img {
      width: 3cqh;
      height: 3cqh;
      margin-left: -1cqh;
    }
  }
</style>