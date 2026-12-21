import  { PUBLIC_API_URL }  from '$app/env/public';
import type { PageLoad } from './$types';
import {error} from "@sveltejs/kit";

export const load: PageLoad = async ({fetch}) => {
    const res = await fetch(`${PUBLIC_API_URL}/api/health`)
    if (!res.ok) {
        throw error(res.status)
    }
    const data= await res.json()
    return {health: data}
}