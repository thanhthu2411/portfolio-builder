import  { PUBLIC_API_URL }  from '$app/env/public';
import type { PageServerLoad } from './$types';
import {error, redirect} from "@sveltejs/kit";

export const load: PageServerLoad = async ({request, fetch}) => {
    const res = await fetch(`${PUBLIC_API_URL}/api/projects`, {
        headers: {cookie: request.headers.get("cookie") ?? ""}
    })
    if (res.status === 401) redirect(303, "/login")
    if (!res.ok) error(502, "Could not load your projects")
    
    const {projects} = await res.json()
    return {projects}
}