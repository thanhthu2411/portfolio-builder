<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import Header from '#lib/components/Header.svelte';
	import { PUBLIC_API_URL } from '$app/env/public';
	import {goto} from "$app/navigation"
	let { children, data }: LayoutProps = $props();
	async function logout() {
		if (!data.user) return;

		try {
			const res = await fetch(`${PUBLIC_API_URL}/api/auth/logout`, {
				method: 'POST',
				credentials: 'include'          
			});

			if (!res.ok) {
				console.error('Failed to log out:', res.status);
				return;
			}

			await goto('/login', { refreshAll: true });
		} catch {
			console.error('Cannot reach the server');
		}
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
