<script lang="ts">
    import {goto} from "$app/navigation";
    import { PUBLIC_API_URL } from '$app/env/public';

    let form = $state({ email: '', password: '' });
    let error = $state('');
    let loading = $state(false);

    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();

        if (loading) return
        // validate
        if (!form.email.trim()) {
            error = "Email is required"
            return
        }

        if (!form.password.trim()) {
            error = "Password is required"
            return
        }

        error = ""
        loading = true
        try {
            const response = await fetch(`${PUBLIC_API_URL}/api/auth/login`, {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            })
            if (!response.ok) {
                const data = await response.json().catch(() => null);
                error = data?.error?.message ?? 'Could not log in';
                return;
            }

            await goto("/", { refreshAll: true })
        } catch {
            error = 'Cannot reach the server. Please try again.'
        } finally {
            loading = false
        }
    }
</script>

<main class="auth-page">
    <form class="auth-card" onsubmit={handleSubmit}>
        <h1>Welcome back</h1>

        {#if error}
            <p class="error" role="alert">{error}</p>
        {/if}

        <div class="form-group">
            <label for="email">Email</label>
            <input id="email" name="email" type="email" bind:value={form.email} required autocomplete="email" />
        </div>

        <div class="form-group">
            <label for="password">Password</label>
            <input
                    id="password"
                    name="password"
                    type="password"
                    bind:value={form.password}
                    required
                    autocomplete="current-password"
            />

        </div>

        <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Log in'}
        </button>
    </form>
</main>
