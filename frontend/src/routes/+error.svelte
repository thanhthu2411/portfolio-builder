<script lang="ts">
    import { page } from '$app/state';
</script>

<svelte:head>
    <title>{page.status} | PortfolioBuilder</title>
</svelte:head>

<main class="error-page">
    <h1>{page.status}</h1>
    <p>{page.error?.message ?? 'Something went wrong.'}</p>
    <a href="/">Back to home</a>
</main>

<style>
    .error-page {
        max-width: 32rem;
        margin: 4rem auto;
        padding: 0 1rem;
        text-align: center;
    }
    h1 { margin: 0; font-size: 3rem; color: #4f46e5; }
    p { color: #4b5563; }
    a { color: #4f46e5; font-weight: 600; }
</style>