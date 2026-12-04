<script lang="ts">
  import type {OverlayTextController} from '#lib/scripts/sv/overlayTextController.svelte.ts'
  import {onMount} from 'svelte'
  import {Consts} from '#lib/scripts/consts.ts'

  const { controller }: {
    controller: OverlayTextController
  } = $props()

  let overlay: HTMLDivElement
  let scale = $state(1)

  function updateScale() {
    const rect = overlay.getBoundingClientRect()
    scale = rect.width / Consts.GAME_WIDTH
  }

  onMount(() => {
    updateScale()
    const observer = new ResizeObserver(updateScale)
    observer.observe(overlay)
    return () => observer.disconnect()
  })

</script>

<div
  bind:this={overlay}
  class="size-full"
>
  <div
    class="game-space"
    style:transform={`scale(${scale})`}
  >
    {#each controller.instances as instance (instance.def.uuid)}
      <div
        class="text"
        style:left={`${instance.currentPosition.x}px`}
        style:top={`${instance.currentPosition.y}px`}
        style:opacity={1 - instance.t * instance.t}
        style:color={instance.def.color}
      >
        {instance.def.text}
      </div>
    {/each}
  </div>
</div>

<style>
  .game-space {
    position: absolute;
    width: 256px;
    height: 144px;
    transform-origin: top left;
  }
  .text {
    position: absolute;
    transform: translate(-50%, -50%);
    font-size: 0.5px;
    /*white-space: nowrap;*/
    pointer-events: none;
    letter-spacing: 0;
  }
</style>