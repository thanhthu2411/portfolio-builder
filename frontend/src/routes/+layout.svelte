<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import Header from '#lib/components/Header.svelte';
	
	let { children, data }: LayoutProps = $props();
	
	async function logout() {
		
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="min-h-screen flex flex-col">
	<Header user={data.user} onLogout={logout} />

	<!-- Page content -->
	<main>
		{@render children()}
	</main>

	
</div>
