<script lang="ts">
    import { page } from '$app/state';
    import type { SafeUser } from '$lib/types.ts';

    interface Props {
        user?: SafeUser | null;
        onLogout: () => void;
    }

    let { user = null, onLogout }: Props = $props();

    const navLinks = [
        { label: 'Home', href: '/' }
        // { label: 'Contact', href: '/contact' },   // add back when the contact page exists
    ];
</script>

<header class="site-header">
    <a href="/" class="brand">PortfolioBuilder</a>

    <nav aria-label="Main">
        {#each navLinks as link (link.href)}
            <a
                    href={link.href}
                    aria-current={page.url.pathname === link.href ? 'page' : undefined}
            >
                {link.label}
            </a>
        {/each}
    </nav>

    <div class="header-actions">
        {#if user}
            <a href="/settings" class="user-link">{user.username}</a>
            <button type="button" class="btn btn-outline" onclick={onLogout}>Logout</button>
        {:else}
            <a href="/login" class="login-link">Login</a>
            <a href="/signup" class="btn btn-primary">Sign Up</a>
        {/if}
    </div>
</header>

<style>
    .site-header {
        position: sticky;
        top: 0;
        z-index: 10;
        display: flex;
        align-items: center;
        gap: 1.5rem;
        padding: 0.75rem 1.5rem;
        background: #fff;
        border-bottom: 1px solid #e5e7eb;
    }

    .brand {
        font-weight: 700;
        font-size: 1.1rem;
        color: #111827;
        text-decoration: none;
    }

    nav {
        display: flex;
        gap: 1rem;
        margin-right: auto;      /* pushes the action buttons to the right */
    }

    nav a,
    .login-link,
    .user-link {
        color: #4b5563;
        text-decoration: none;
        padding: 0.25rem 0;
        border-bottom: 2px solid transparent;
    }

    nav a:hover,
    .login-link:hover,
    .user-link:hover {
        color: #111827;
    }

    nav a[aria-current='page'] {
        color: #4f46e5;
        border-bottom-color: #4f46e5;
    }

    .header-actions {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .btn {
        padding: 0.5rem 1rem;
        border-radius: 8px;
        font: inherit;
        font-weight: 600;
        text-decoration: none;
        cursor: pointer;
    }

    .btn-primary {
        background: #4f46e5;
        color: #fff;
        border: 1px solid #4f46e5;
    }

    .btn-primary:hover {
        background: #4338ca;
    }

    .btn-outline {
        background: transparent;
        color: #374151;
        border: 1px solid #d1d5db;
    }

    .btn-outline:hover {
        background: #f3f4f6;
    }

    a:focus-visible,
    button:focus-visible {
        outline: 2px solid #4f46e5;
        outline-offset: 2px;
    }

    @media (max-width: 600px) {
        .site-header {
            flex-wrap: wrap;
            gap: 0.5rem 1rem;
            padding: 0.75rem 1rem;
        }
        nav {
            order: 3;              /* nav drops to its own row under the brand and buttons */
            width: 100%;
            margin-right: 0;
        }
        .header-actions {
            margin-left: auto;
        }
    }
</style>