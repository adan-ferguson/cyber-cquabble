<script lang="ts">

  import {onMount} from 'svelte'
  import {Consts} from '#lib/scripts/consts.ts'
  import {asset} from '$app/paths'

  const logoUrl = asset("assets/images/logo.png")
  const logoDxUrl = asset("assets/images/logodx.png")

  let showText = $state(false)

  onMount(() => {
    setTimeout(() => {
      showText = true
    }, 1500)
  })

</script>

<div class="cover-everything main">
  <div class="logo-window">
    <div class="logo-frame">
      <img
        class="logo"
        src={logoUrl}
        alt="Khananaphone Electronics"
      />
      <img
        class="dx-stamp"
        src={logoDxUrl}
        alt="DX Stamp"
      />
    </div>
  </div>
  {#if showText}
    <div class="copy">
      <p>EXTRA CQUABBLER EVERY <span class="crazy-text">{Consts.EXTRA_LIFE_EVERY} POINTS</span></p>
      <p>WASD TO MOVE + J/K TO JUMP/SHOOT</p>
      <p>OR ARROWS TO MOVE + Z/X TO JUMP/SHOOT</p>
      <p>OR USE A CONTROLLER</p>
    </div>
    <div class="credits">Press Any Button To Start</div>
  {/if}
</div>

<style>
  .main {
    font-family: 'Silkscreen', monospace;
    color: white;
    font-size: 4cqh;
  }

  .logo-window {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 50%;

    display: grid;
    place-items: center;

    overflow: hidden;

    animation: logo-window-wipe 900ms steps(12, end) both;
  }

  .logo-frame {
    position: relative;
    width: max-content;
    height: 100%;

    animation: logo-reveal 900ms steps(12, end) both;

    .logo {
      display: block;
      height: 100%;
      width: auto;
      max-height: 100%;
      image-rendering: pixelated;
    }

    .dx-stamp {
      position: absolute;
      width: 16cqh;
      height: 16cqh;
      right: 2cqh;
      bottom: 2cqh;

      clip-path: inset(0 100% 0 0);
      animation: dx-stamp-wipe 450ms steps(6, end) 900ms both;
      image-rendering: pixelated;
    }
  }

  .copy {
    text-align: center;
    position: absolute;
    width: 100%;
    top: 50%;
    font-size: 4cqh;
  }
  .credits {
    position: absolute;
    bottom: 2cqh;
    width: 100%;
    text-align: center;
  }

  @keyframes logo-window-wipe {
    from {
      clip-path: inset(0 100% 0 0);
    }

    to {
      clip-path: inset(0 0 0 0);
    }
  }

  @keyframes logo-reveal {
    from {
      transform: translateX(-4%);
    }

    to {
      transform: translateX(0);
    }
  }

  @keyframes dx-stamp-wipe {
    from {
      clip-path: inset(0 0 0 100%);
    }

    to {
      clip-path: inset(0 0 0 0);
    }
  }

</style>