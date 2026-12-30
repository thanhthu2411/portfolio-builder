import  { PUBLIC_API_URL }  from '$app/env/public';
import type { PageServerLoad } from './$types';
import {error, redirect} from "@sveltejs/kit";

export const load: PageServerLoad = async ({request, fetch}) => {
    
}