<script lang="ts">
  import {onMount} from 'svelte'
  import HudOverlay from '#lib/components/HudOverlay.svelte'
  import type {GameController, GameTestProps, ScreenPhase} from '#lib/scripts/gameController.ts'
  import TitleScreen from '#lib/components/TitleScreen.svelte'
  import WaveScreen from '#lib/components/WaveScreen.svelte'
  import PostWaveScreen from '#lib/components/PostWaveScreen.svelte'
  import GameOverScreen from '#lib/components/GameOverScreen.svelte'
  import HighScoresScreen from '#lib/components/HighScoresScreen.svelte'
  import AttractModeScreen from '#lib/components/AttractModeScreen.svelte'
  import {initGame} from '#lib/scripts/initGame.ts'
  import TextOverlay from '#lib/components/TextOverlay.svelte'
  import PreWaveScreen from '#lib/components/PreWaveScreen.svelte'
  import CutsceneScreen from '#lib/components/CutsceneScreen.svelte'

  const { testProps }: { testProps?: GameTestProps } = $props()

  let gc = $state<GameController>()
  let phase = $state<ScreenPhase>()
  let canvas: HTMLCanvasElement

  onMount(async () => {
    gc = await initGame(canvas, testProps)
    phase = gc!.phase
    gc!.phaseChanged.listen(() => phase = gc!.phase)
  })

  $inspect(phase)

</script>
<canvas bind:this={canvas} class="size-full"></canvas>
{#if gc}
  <TextOverlay controller={gc.overlayTextController}></TextOverlay>
  <HudOverlay {gc}></HudOverlay>
  {#if phase}
    {#if phase.kind === 'title'}
      <TitleScreen></TitleScreen>
    {:else if phase.kind === 'prewave'}
      <PreWaveScreen {gc}/>
    {:else if phase.kind === 'wave'}
      <WaveScreen></WaveScreen>
    {:else if phase.kind === 'postwave'}
      <PostWaveScreen {phase}></PostWaveScreen>
    {:else if phase.kind === 'gameover'}
      <GameOverScreen {phase}></GameOverScreen>
    {:else if phase.kind === 'highscores'}
      <HighScoresScreen></HighScoresScreen>
    {:else if phase.kind === 'attract'}
      <AttractModeScreen></AttractModeScreen>
    {:else if phase.kind === 'cutscene'}
      <CutsceneScreen {phase}></CutsceneScreen>
    {/if}
  {/if}
{:else}
  <div class="size-full center-contents">
    <div>Loading...</div>
  </div>
{/if}