import  { PUBLIC_API_URL }  from '$app/env/public';
import type { PageServerLoad } from './$types';
import {error, redirect} from "@sveltejs/kit";

export const load: PageServerLoad = async ({request, fetch, params}) => {
    const proId = params.id
    const res = await fetch(`${PUBLIC_API_URL}/api/projects/${proId}`, {
        headers: {cookie: request.headers.get("cookie") ?? ""}
    })
    if (res.status === 401) redirect(303, "/login")
    if (res.status === 400 || res.status === 404) error(404, 'Project not found');
    if (!res.ok) error(502, "Could not load your projects")
    
    const {project} = await res.json()
    return {project}
}