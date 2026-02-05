import type { PageServerLoad } from './$types';
import { redirect } from '@sveltejs/kit';
import { prisma } from '$lib/server/prisma';

export const load: PageServerLoad = async ({ locals: { safeGetSession }, url }) => {
    const { session, user } = await safeGetSession();

    // Redirect to login if not authenticated
    if (!user) {
        redirect(302, '/login');
    }

    // Get the profile ID from query parameters, default to current user
    const profileId = url.searchParams.get('id') || user.id;

    // Fetch the profile from database
    const profile = await prisma.company.findUnique({
        where: { id: profileId }
    });

    return {
        user: {
            id: user.id,
            email: user.email
        },
        profile,
        isOwnProfile: profileId === user.id
    };
};
