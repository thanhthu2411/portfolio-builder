<script lang="ts">
    let {data} = $props()
   
</script>

{#each data.projects as project (project._id)}
    ...
{:else}
    <p>No projects yet</p>
{/each}