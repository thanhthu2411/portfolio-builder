<script lang="ts">
    import {goto} from "$app/navigation";
    import { PUBLIC_API_URL } from '$app/env/public';
    import {getErrorMessage, NETWORK_ERROR_MESSAGE} from "#lib/errors.ts";
    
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
                error = await getErrorMessage(response, {401: "Invalid email or password"})
                return;
            }
            
            await goto("/", { refreshAll: true })
        } catch {
            error = NETWORK_ERROR_MESSAGE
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
        <p class="switch">Don't have an account? <a href="/signup">Sign up</a></p>
    </form>
</main>

<style>
    .auth-page {
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 1rem;
    }
    .auth-card {
        width: 100%;
        max-width: 24rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: 2rem;
        border: 1px solid #ddd;
        border-radius: 12px;
        background: #fff;
    }
    h1 {
        margin: 0;
        font-size: 1.5rem;
    }
    .form-group {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
    }
    label {
        font-weight: 600;
        font-size: 0.9rem;
    }
    input {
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
    input:user-invalid {
        border-color: #dc2626;
    }
    
    button {
        padding: 0.7rem;
        border: 0;
        border-radius: 8px;
        background: #4f46e5;
        color: #fff;
        font: inherit;
        font-weight: 600;
        cursor: pointer;
    }
    button:hover:not(:disabled) {
        background: #4338ca;
    }
    button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
    .error {
        margin: 0;
        padding: 0.6rem 0.75rem;
        border-radius: 8px;
        background: #fee2e2;
        color: #991b1b;
    }
    .switch {
        margin: 0;
        text-align: center;
        font-size: 0.9rem;
    }
</style>