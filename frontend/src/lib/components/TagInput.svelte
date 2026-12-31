<script lang="ts">
    interface Props {
        id: string;                  
        value?: string[];
        suggestions?: string[];
        max?: number;
        maxLength?: number;
    }

    let {
        id,
        value = $bindable([]),
        suggestions = [],
        max = 10,
        maxLength = 30
    }: Props = $props();

    let draft = $state('');

    const available = $derived(suggestions.filter((s) => !value.includes(s)));
    const atLimit = $derived(value.length >= max);

    function addTag(raw: string) {
        const tag = raw.trim().toLowerCase().slice(0, maxLength);    // same rules as the server schema
        draft = '';
        if (!tag || atLimit || value.includes(tag)) return;
        value = [...value, tag];
    }

    function removeTag(tag: string) {
        value = value.filter((t) => t !== tag);
    }

    function handleKeydown(event: KeyboardEvent) {
        if (event.isComposing) return;                                // don't interfere with IME typing
        if (event.key === 'Enter' || event.key === ',') {
            event.preventDefault();                                     // stop Enter from submitting the form
            addTag(draft);
        } else if (event.key === 'Backspace' && draft === '' && value.length > 0) {
            value = value.slice(0, -1);
        }
    }

    // Picking an item from the suggestion list adds it right away (no Enter needed).
    // Browsers report that as a plain Event or an "insertReplacementText" input.
    // If this misbehaves in your browser, delete this function and rely on Enter.
    function handleInput(event: Event & { currentTarget: EventTarget & HTMLInputElement }) {
        const text = event.currentTarget.value;
        const picked = !(event instanceof InputEvent) || event.inputType === 'insertReplacementText';
        if (picked && suggestions.includes(text.trim().toLowerCase())) addTag(text);
    }
</script>

<div class="tag-input">
    {#if value.length}
        <ul class="chips" aria-label="Selected tags">
            {#each value as tag (tag)}
                <li class="chip">
                    {tag}
                    <button type="button" aria-label={`Remove ${tag}`} onclick={() => removeTag(tag)}>×</button>
                </li>
            {/each}
        </ul>
    {/if}

    <input
            {id}
            type="text"
            list={`${id}-options`}
            bind:value={draft}
            onkeydown={handleKeydown}
            oninput={handleInput}
            onblur={() => addTag(draft)}
            disabled={atLimit}
            placeholder={atLimit ? `Maximum of ${max} tags` : 'Type a tag and press Enter'}
            autocomplete="off"
    />

    <datalist id={`${id}-options`}>
        {#each available as option (option)}
            <option value={option}></option>
        {/each}
    </datalist>
</div>

<style>
    .tag-input {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.4rem;
        padding: 0.4rem 0.5rem;
        border: 1px solid #bbb;
        border-radius: 8px;
        background: #fff;
    }
    .tag-input:focus-within {
        outline: 2px solid #4f46e5;
        outline-offset: 1px;
        border-color: #4f46e5;
    }
    .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        margin: 0;
        padding: 0;
        list-style: none;
    }
    .chip {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.15rem 0.3rem 0.15rem 0.65rem;
        border-radius: 999px;
        background: #eef2ff;
        color: #4338ca;
        font-size: 0.8rem;
        font-weight: 600;
    }
    .chip button {
        border: 0;
        background: none;
        color: inherit;
        font-size: 1rem;
        line-height: 1;
        cursor: pointer;
        padding: 0 0.25rem;
        border-radius: 50%;
    }
    .chip button:hover {
        background: #c7d2fe;
    }
    input {
        flex: 1;
        min-width: 8rem;
        border: 0;
        outline: 0;            /* the focus ring is on the box (focus-within) */
        padding: 0.3rem;
        font: inherit;
        background: transparent;
    }
</style>