import adapter from '@sveltejs/adapter-vercel';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter({
			// see below for options that can be set here
		}),
		alias: {
			$lib: 'src/lib'
		}
	},
	vite: {
		ssr: {
			external: ['@prisma/client', '.prisma/client']
		}
	}
};

export default config;
