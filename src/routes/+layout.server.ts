import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals: { safeGetSession } }) => {
    const { user } = await safeGetSession();

    return {
        session: null,
        user: user ? {
            id: user.id,
            email: user.email
        } : null
    };
};
