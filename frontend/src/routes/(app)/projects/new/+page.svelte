<script lang="ts">
    import { goto } from '$app/navigation';
    import { PUBLIC_API_URL } from '$app/env/public';
    import ProjectForm from '#lib/components/ProjectForm.svelte';
    import type { ProjectInput } from '#lib/types.js';
    import {NETWORK_ERROR_MESSAGE} from "#lib/errors.ts";

    // ProjectForm calls this with the cleaned-up values.
    // Throwing an Error is how the form finds out saving failed: it shows the message in its red box.
    async function createProject(values: ProjectInput) {
        let response: Response;
        try {
            response = await fetch(`${PUBLIC_API_URL}/api/projects`, {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values)
            });

            if (!response.ok) {
                const data = await response.json().catch(() => null);
                throw new Error(data?.error?.message ?? 'Could not add the project');
            }
        } catch {
            throw new Error(NETWORK_ERROR_MESSAGE);
        }

        

        await goto('/', { refreshAll: true });
    }
</script>

<svelte:head>
    <title>Add project | PortfolioBuilder</title>
</svelte:head>

<div class="page">
    <p class="intro">Add something you've built. You can edit it later.</p>

    <ProjectForm
            heading="Add a project"
            submitLabel="Add project"
            onSubmit={createProject}
    />
</div>

<style>
    .page {
        min-height: calc(100vh - 4rem);       
        padding: 1.5rem 1rem 3rem;
        background: #f9fafb;
    }

    .intro {
        max-width: 36rem;
        margin: 0 auto;
        color: #6b7280;
        text-align: center;
    }

    @media (max-width: 520px) {
        .page {
            padding: 1rem 0.75rem 2rem;
        }
    }
</style>