<script lang="ts">
  import SvGame from '#lib/components/SvGame.svelte'
  const { data } = $props()
</script>
<SvGame testProps={{ kind: 'cutscene', cutscene: data.id }}></SvGame>