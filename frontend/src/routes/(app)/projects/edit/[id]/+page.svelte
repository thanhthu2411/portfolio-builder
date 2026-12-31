<script lang="ts">
    import ProjectCard from "#lib/components/ProjectCard.svelte";

    let { data } = $props();

    const count = $derived(data.projects.length);
</script>

<svelte:head>
    <title>My projects | PortfolioBuilder</title>
</svelte:head>

<section class="page">
    <div class="page-header">
        <div>
            <h1>Your projects</h1>
            <p class="subtitle">
                {count === 0 ? 'Nothing here yet' : `${count} ${count === 1 ? 'project' : 'projects'}`}
            </p>
        </div>
        <a class="btn" href="/projects/new">Add project</a>
    </div>

    {#if count > 0}
        <ul class="grid">
            {#each data.projects as project (project._id)}
                <li>
                    <ProjectCard {project} editable />
                </li>
            {/each}
        </ul>
    {:else}
        <div class="empty">
            <h2>No projects yet</h2>
            <p>Add your first project and it will show up here.</p>
            <a class="btn" href="/projects/new">Add your first project</a>
        </div>
    {/if}
</section>

<style>
    .page {
        max-width: 64rem;
        margin: 0 auto;
        padding: 2rem 1.5rem;
    }

    .page-header {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1.5rem;
    }

    h1 {
        margin: 0;
        font-size: 1.75rem;
    }

    .subtitle {
        margin: 0.25rem 0 0;
        color: #6b7280;
    }

    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
        gap: 1.25rem;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .btn {
        display: inline-block;
        padding: 0.6rem 1.1rem;
        border-radius: 8px;
        background: #4f46e5;
        color: #fff;
        font-weight: 600;
        text-decoration: none;
        white-space: nowrap;
    }

    .btn:hover {
        background: #4338ca;
    }

    .empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
        padding: 3rem 1rem;
        border: 2px dashed #d1d5db;
        border-radius: 12px;
        text-align: center;
        color: #4b5563;
    }

    .empty h2 {
        margin: 0;
        color: #111827;
    }

    .empty p {
        margin: 0 0 0.75rem;
    }

    @media (max-width: 520px) {
        .page-header {
            flex-direction: column;
            align-items: stretch;
        }
        .btn {
            text-align: center;
        }
    }
</style>