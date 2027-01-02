<script lang="ts">
    import ProjectCard from "#lib/components/ProjectCard.svelte";
    import type {Project} from "#lib/types.ts";
    import { PUBLIC_API_URL } from '$app/env/public';
    import {refreshAll} from "$app/navigation";
    import {getErrorMessage, NETWORK_ERROR_MESSAGE} from "#lib/errors.ts";

    let { data } = $props();

    const count = $derived(data.projects.length);
    let deleteError = $state('');
    let deletingId = $state<string | null>(null);
    async function deleteProject(project: Project) {
        if (deletingId) return;                                       
        if (!confirm(`Delete "${project.title}"? This can't be undone.`)) return;

        deleteError = '';
        deletingId = project._id;

        try {
            const res = await fetch(`${PUBLIC_API_URL}/api/projects/${project._id}`, {
                method: 'DELETE',
                credentials: 'include'                                    
            });

            if (!res.ok) {
                const body = await res.json().catch(() => null);
                deleteError = await getErrorMessage(res, {404: "Project not found"});
                return;
            }

            await refreshAll();                                         
        } catch {
            deleteError = NETWORK_ERROR_MESSAGE;
        } finally {
            deletingId = null;
        }
    }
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
        {#if deleteError}
            <p class="error" role="alert">{deleteError}</p>
        {/if}
        <ul class="grid">
            {#each data.projects as project (project._id)}
                <li>
                    <ProjectCard {project} editable onDelete={deleteProject} />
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

    .error {
        margin: 0 0 1rem;
        padding: 0.6rem 0.75rem;
        border-radius: 8px;
        background: #fee2e2;
        color: #991b1b;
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