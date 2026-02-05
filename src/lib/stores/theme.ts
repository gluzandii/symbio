import { writable } from 'svelte/store';
import { browser } from '$app/environment';

type Theme = 'light' | 'dark';

function createThemeStore() {
	// Check if we're in the browser and if user has saved preference
	const savedTheme = browser ? localStorage.getItem('theme') as Theme | null : null;

	// Check system preference if no saved preference
	const prefersDark = browser ? window.matchMedia('(prefers-color-scheme: dark)').matches : false;

	// Default to saved theme, system preference, or light
	const initialTheme: Theme = savedTheme || (prefersDark ? 'dark' : 'light');

	const { subscribe, set, update } = writable<Theme>(initialTheme);

	// Apply theme to document
	function applyTheme(theme: Theme) {
		if (browser) {
			localStorage.setItem('theme', theme);

			if (theme === 'dark') {
				document.documentElement.classList.add('dark');
			} else {
				document.documentElement.classList.remove('dark');
			}
		}
	}

	// Apply initial theme
	applyTheme(initialTheme);

	return {
		subscribe,
		// toggle: () => {
		// 	update((current: Theme) => {
		// 		const newTheme: Theme = current === 'light' ? 'dark' : 'light';
		// 		applyTheme(newTheme);
		// 		return newTheme;
		// 	});
		// },
		set: (theme: Theme) => {
			applyTheme(theme);
			set(theme);
		}
	};
}

export const theme = createThemeStore();
