import { PUBLIC_API_URL } from '$app/env/public';

export const handle = async ({event, resolve}) => {
    event.locals.user = null
    const cookie = event.request.headers.get('cookie');
    if (cookie?.includes('token=')) {
        try {
            const res = await fetch(`${PUBLIC_API_URL}/api/auth/me`, {
                headers: { cookie }                             
            });
            
            console.log("Is res ok:", res.ok)
            if (res.ok) {
                const data = await res.json();
                event.locals.user = data.user;
            }
            
        } catch {
            // backend unreachable: treat as logged out
            console.log("Something went wrong")
        }
    }
    return resolve(event)
}
