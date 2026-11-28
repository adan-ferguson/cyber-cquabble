<script lang="ts">
	import { resolve } from '$app/paths'
  import {CutsceneRegistry} from '#lib/scripts/cutscenes/cutsceneRegistry.ts'
</script>
<ul>
  {#each CutsceneRegistry.getIds() as cutsceneId (cutsceneId)}
    <li>
      <a href={resolve("/cutscene/[id]", { id: cutsceneId })}>{cutsceneId}</a>
    </li>
  {/each}
</ul>