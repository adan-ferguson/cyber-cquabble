<script lang="ts">
  import SvGame from '#lib/components/SvGame.svelte'
  const { data } = $props()
</script>
<SvGame testProps={{ kind: 'wave', wave: data.wave }}></SvGame>