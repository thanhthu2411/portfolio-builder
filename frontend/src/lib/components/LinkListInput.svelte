<script lang="ts">
    import { tick } from 'svelte';

    interface Props {
        value?: string[];
        max?: number;
    }

    let { value = $bindable([]), max = 5 }: Props = $props();

    let inputs: (HTMLInputElement | null)[] = $state([]);

    async function addLink() {
        if (value.length >= max) return;
        value = [...value, ''];
        await tick();                                   // wait for the new row to exist
        inputs[value.length - 1]?.focus();
    }

    function removeLink(index: number) {
        value = value.filter((_, i) => i !== index);
    }
</script>

<div class="link-list">
    {#each value as _, i (i)}
        <div class="row">
            <input
                    type="url"
                    bind:value={value[i]}
                    bind:this={inputs[i]}
                    placeholder="https://github.com/you/project"
                    aria-label={`Link ${i + 1}`}
            />
            <button type="button" class="remove" aria-label={`Remove link ${i + 1}`} onclick={() => removeLink(i)}>
                ×
            </button>
        </div>
    {/each}

    {#if value.length < max}
        <button type="button" class="add" onclick={addLink}>+ Add link</button>
    {:else}
        <small>Maximum of {max} links</small>
    {/if}
</div>

<style>
    .link-list {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        align-items: flex-start;
    }
    .row {
        display: flex;
        gap: 0.5rem;
        width: 100%;
    }
    input {
        flex: 1;
        padding: 0.6rem 0.75rem;
        border: 1px solid #bbb;
        border-radius: 8px;
        font: inherit;
    }
    input:focus-visible {
        outline: 2px solid #4f46e5;
        outline-offset: 1px;
        border-color: #4f46e5;
    }
    .remove {
        width: 2.25rem;
        border: 1px solid #d1d5db;
        border-radius: 8px;
        background: #fff;
        font-size: 1.1rem;
        cursor: pointer;
    }
    .remove:hover {
        background: #fee2e2;
        border-color: #fca5a5;
    }
    .add {
        padding: 0.4rem 0.2rem;
        border: 0;
        background: none;
        color: #4f46e5;
        font: inherit;
        font-weight: 600;
        cursor: pointer;
    }
    .add:hover {
        text-decoration: underline;
    }
    small {
        color: #666;
    }
</style>