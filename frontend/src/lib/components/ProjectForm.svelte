<script lang="ts">
    import type { Project, ProjectInput } from '#lib/types.js';
    import TagInput from '#lib/components/TagInput.svelte';
    import LinkListInput from '#lib/components/LinkListInput.svelte';
    import {NETWORK_ERROR_MESSAGE} from "#lib/errors.ts";

    const tagSuggestions = [
        'svelte', 'sveltekit', 'typescript', 'javascript', 'react', 'vue', 'node', 'express',
        'mongodb', 'postgresql', 'html', 'css', 'tailwind', 'python', 'java', 'api', 'web',
        'mobile', 'game', 'design', 'full-stack'
    ];

    interface Props {
        heading: string;
        submitLabel: string;
        initialValues?: Partial<Project>;
        onSubmit: (values: ProjectInput) => Promise<void>;
    }

    let { heading, submitLabel, initialValues = {}, onSubmit }: Props = $props();
    
    let form = $state({
        title: initialValues.title ?? '',
        description: initialValues.description ?? '',
        tags: (initialValues.tags ?? []),
        links: (initialValues.links ?? []),
        imageUrl: initialValues.imageUrl ?? ''
    });
    let error = $state('');
    let loading = $state(false);

    function toInput(): ProjectInput {
        const description = form.description.trim();
        const imageUrl = form.imageUrl.trim();
        return {
            title: form.title.trim(),
            ...(description ? { description } : {}),     // leave out empty optional fields
            tags: form.tags,
            links: form.links.map((l) => l.trim()).filter(Boolean),
            ...(imageUrl ? { imageUrl } : {})
        };
    }

    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();
        if (loading) return;

        error = '';
        loading = true;
        try {
            await onSubmit(toInput());                   // the page decides what "submit" does
        } catch (err) {
            error = err instanceof Error ? err.message : NETWORK_ERROR_MESSAGE;
        } finally {
            loading = false;
        }
    }
</script>

<form class="project-form" onsubmit={handleSubmit}>
    <h1>{heading}</h1>

    {#if error}
        <p class="error" role="alert">{error}</p>
    {/if}

    <div class="form-group">
        <label for="title">Title</label>
        <input id="title" name="title" type="text" bind:value={form.title} required maxlength="100" />
    </div>

    <div class="form-group">
        <label for="description">Description <span class="optional">(optional)</span></label>
        <textarea id="description" name="description" rows="4" maxlength="2000" bind:value={form.description}></textarea>
    </div>

    <div class="form-group">
        <label for="tags">Tags <span class="optional">(optional)</span></label>
        <TagInput id="tags" bind:value={form.tags} suggestions={tagSuggestions} />
        <small>Press Enter or comma to add. Up to 10 tags.</small>
    </div>

    <fieldset class="form-group">
        <legend>Links <span class="optional">(optional)</span></legend>
        <LinkListInput bind:value={form.links} />
    </fieldset>

    <div class="form-group">
        <label for="imageUrl">Image URL <span class="optional">(optional)</span></label>
        <input id="imageUrl" name="imageUrl" type="url" bind:value={form.imageUrl} />
        <small>Image upload comes later.</small>
    </div>

    <div class="actions">
        <a class="cancel" href="/">Cancel</a>
        <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : submitLabel}
        </button>
    </div>
</form>

<style>
    .project-form {
        max-width: 36rem;
        margin: 2rem auto;
        padding: 2rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        border: 1px solid #ddd;
        border-radius: 12px;
        background: #fff;
    }
    h1 { margin: 0; font-size: 1.5rem; }
    .form-group { display: flex; flex-direction: column; gap: 0.35rem; }
    label { font-weight: 600; font-size: 0.9rem; }
    .optional { font-weight: 400; color: #6b7280; }
    input, textarea {
        padding: 0.6rem 0.75rem;
        border: 1px solid #bbb;
        border-radius: 8px;
        font: inherit;
    }
    textarea { resize: vertical; }
    input:focus-visible, textarea:focus-visible {
        outline: 2px solid #4f46e5;
        outline-offset: 1px;
        border-color: #4f46e5;
    }
    small { color: #666; font-size: 0.8rem; }
    .actions { display: flex; align-items: center; justify-content: flex-end; gap: 1rem; }
    .cancel { color: #4b5563; text-decoration: none; }
    .cancel:hover { text-decoration: underline; }
    button {
        padding: 0.7rem 1.2rem;
        border: 0;
        border-radius: 8px;
        background: #4f46e5;
        color: #fff;
        font: inherit;
        font-weight: 600;
        cursor: pointer;
    }
    button:hover:not(:disabled) { background: #4338ca; }
    button:disabled { opacity: 0.6; cursor: not-allowed; }
    .error {
        margin: 0;
        padding: 0.6rem 0.75rem;
        border-radius: 8px;
        background: #fee2e2;
        color: #991b1b;
    }
    
    fieldset { border: 0; padding: 0; margin: 0; }
    legend { padding: 0; margin-bottom: 0.35rem; font-weight: 600; font-size: 0.9rem; }
</style>