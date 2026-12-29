<script lang="ts">
    import type { Project } from "../types.js";

    interface Props {
        project: Project;
        editable?: boolean;                       
        onDelete?: (project: Project) => void;   
    }

    let { project, editable = false, onDelete }: Props = $props();

    function isHttpUrl(value: string): boolean {
        try {
            const url = new URL(value);
            return url.protocol === 'http:' || url.protocol === 'https:';
        } catch {
            return false;
        }
    }

    function hostLabel(value: string): string {
        return new URL(value).hostname.replace(/^www\./, '');
    }

    // $derived keeps these in sync when the prop changes
    const links = $derived((project.links ?? []).filter(isHttpUrl));
    const tags = $derived(project.tags ?? []);
    const dateLabel = $derived(
        new Date(project.createdAt).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    );
</script>

<article class="card">
    <div class="media">
        {#if project.imageUrl}
            <img src={project.imageUrl} alt={project.title} loading="lazy" />
        {:else}
            <div class="placeholder" aria-hidden="true">{project.title.charAt(0).toUpperCase()}</div>
        {/if}
    </div>

    <div class="body">
        <h2 class="title">{project.title}</h2>

        {#if project.description}
            <p class="description">{project.description}</p>
        {/if}

        {#if tags.length}
            <ul class="tags" aria-label="Tags">
                {#each tags as tag (tag)}
                    <li>{tag}</li>
                {/each}
            </ul>
        {/if}

        {#if links.length}
            <ul class="links" aria-label="Links">
                {#each links as link (link)}
                    <li>
                        <a href={link} target="_blank" rel="noopener noreferrer">{hostLabel(link)}</a>
                    </li>
                {/each}
            </ul>
        {/if}
    </div>

    <footer class="footer">
        <time datetime={project.createdAt}>{dateLabel}</time>

        {#if editable}
            <div class="actions">
                <a class="action" href={`/projects/${project._id}/edit`}>Edit</a>
                {#if onDelete}
                    <button type="button" class="action danger" onclick={() => onDelete(project)}>
                        Delete
                    </button>
                {/if}
            </div>
        {/if}
    </footer>
</article>

<style>
    .card {
        display: flex;
        flex-direction: column;
        height: 100%;
        border: 1px solid #e5e7eb;
        border-radius: 12px;
        background: #fff;
        overflow: hidden;
        transition: box-shadow 0.15s ease, transform 0.15s ease;
    }

    .card:hover {
        box-shadow: 0 6px 20px rgb(0 0 0 / 0.08);
        transform: translateY(-2px);
    }

    .media {
        aspect-ratio: 16 / 9;
        background: #f3f4f6;
    }

    .media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }

    .placeholder {
        width: 100%;
        height: 100%;
        display: grid;
        place-items: center;
        font-size: 2.5rem;
        font-weight: 700;
        color: #4f46e5;
        background: linear-gradient(135deg, #eef2ff, #e0e7ff);
    }

    .body {
        flex: 1;                         /* pushes the footer to the bottom so cards line up */
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        padding: 1rem;
    }

    .title {
        margin: 0;
        font-size: 1.1rem;
        overflow-wrap: anywhere;
    }

    .description {
        margin: 0;
        color: #4b5563;
        font-size: 0.9rem;
        line-height: 1.5;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }

    .tags,
    .links {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .tags li {
        padding: 0.15rem 0.6rem;
        border-radius: 999px;
        background: #eef2ff;
        color: #4338ca;
        font-size: 0.75rem;
        font-weight: 600;
    }

    .links a {
        font-size: 0.85rem;
        color: #4f46e5;
        text-decoration: none;
    }

    .links a:hover {
        text-decoration: underline;
    }

    .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        padding: 0.6rem 1rem;
        border-top: 1px solid #f0f0f0;
        font-size: 0.8rem;
        color: #6b7280;
    }

    .actions {
        display: flex;
        gap: 0.75rem;
    }

    .action {
        padding: 0;
        border: 0;
        background: none;
        font: inherit;
        font-weight: 600;
        color: #4f46e5;
        text-decoration: none;
        cursor: pointer;
    }

    .action:hover {
        text-decoration: underline;
    }

    .danger {
        color: #dc2626;
    }

    a:focus-visible,
    button:focus-visible {
        outline: 2px solid #4f46e5;
        outline-offset: 2px;
        border-radius: 4px;
    }
</style>