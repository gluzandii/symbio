import type { Config } from 'tailwindcss';

export default {
    theme: {
        extend: {
            fontFamily: {
                megrim: ['Megrim', 'cursive']
            },
            colors: {
                gold: {
                    50: '#faf8f3',
                    100: '#f5f0e8',
                    200: '#e8dcc8',
                    300: '#d4c4a8',
                    400: '#b39c6f',
                    500: '#997d50',
                    600: '#8a6f47',
                    700: '#6d5539',
                    800: '#4a3a28',
                    900: '#2d2315'
                }
            },
            backgroundImage: {
                grain: "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 400 400\" xmlns=\"http://www.w3.org/2000/svg\"><filter id=\"noise\"><feTurbulance type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"4\" result=\"noise\" seed=\"2\"/></filter><rect width=\"400\" height=\"400\" fill=\"%23000000\" filter=\"url(%23noise)\" opacity=\"0.03\"/></svg>')"
            },
            keyframes: {
                shimmer: {
                    '0%': { backgroundPosition: '-1000px 0' },
                    '100%': { backgroundPosition: '1000px 0' }
                },
                'glow-pulse': {
                    '0%, 100%': { boxShadow: '0 0 10px rgba(212, 196, 168, 0.3)' },
                    '50%': { boxShadow: '0 0 30px rgba(212, 196, 168, 0.6)' }
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' }
                },
                'fade-in-up': {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                'fade-in-down': {
                    '0%': { opacity: '0', transform: 'translateY(-20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                'fade-in-left': {
                    '0%': { opacity: '0', transform: 'translateX(-40px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' }
                },
                'fade-in-right': {
                    '0%': { opacity: '0', transform: 'translateX(40px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' }
                },
                'scale-in': {
                    '0%': { opacity: '0', transform: 'scale(0.9)' },
                    '100%': { opacity: '1', transform: 'scale(1)' }
                },
                'slide-up': {
                    '0%': { transform: 'translateY(100%)' },
                    '100%': { transform: 'translateY(0)' }
                },
                marquee: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-50%)' }
                },
                'marquee-reverse': {
                    '0%': { transform: 'translateX(-50%)' },
                    '100%': { transform: 'translateX(0%)' }
                },
                'spin-slow': {
                    '0%': { transform: 'rotate(0deg)' },
                    '100%': { transform: 'rotate(360deg)' }
                },
                'pulse-slow': {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.4' }
                }
            },
            animation: {
                shimmer: 'shimmer 3s infinite',
                'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
                float: 'float 3s ease-in-out infinite',
                'fade-in-up': 'fade-in-up 0.6s ease-out',
                'fade-in-down': 'fade-in-down 0.6s ease-out',
                'fade-in-left': 'fade-in-left 0.6s ease-out',
                'fade-in-right': 'fade-in-right 0.6s ease-out',
                'scale-in': 'scale-in 0.5s ease-out',
                'slide-up': 'slide-up 0.6s ease-out',
                marquee: 'marquee 30s linear infinite',
                'marquee-reverse': 'marquee-reverse 30s linear infinite',
                'spin-slow': 'spin-slow 20s linear infinite',
                'pulse-slow': 'pulse-slow 3s ease-in-out infinite'
            }
        }
    },
    plugins: []
} satisfies Config;
