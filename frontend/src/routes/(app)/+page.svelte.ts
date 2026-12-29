import  { PUBLIC_API_URL }  from '$app/env/public';
import type { PageLoad } from './$types';
import {error} from "@sveltejs/kit";

export const load: PageLoad = async ({request, fetch}) => {
    const res = await fetch(`${PUBLIC_API_URL}/api/projects`, {
        headers: {cookie: request.headers.get("cookie") ?? ""}
    })
    
}