import type {LayoutServerLoad} from "./$types";
import {redirect} from "@sveltejs/kit";

// redirect to /login if no user
export const load: LayoutServerLoad = ({locals}) => {
    const user = locals.user
    if (!user) {
        redirect(303, "/login")
    }
}