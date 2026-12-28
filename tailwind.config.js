
/** @type {import('tailwindcss').Config} */
import PrimeUI from 'tailwindcss-primeui';

export default {
    darkMode: 'class',
    content: ['./src/**/*.{html,ts}'],
    plugins: [PrimeUI],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Outfit"', '"Inter"', 'sans-serif'],
                display: ['"Outfit"', 'sans-serif'],
                editorial: ['"Instrument Serif"', 'Georgia', 'serif'],
                heading: ['"Outfit"', 'sans-serif'],
                caveat: ['"Caveat"', 'cursive'],
                mono: ['"JetBrains Mono"', 'monospace'],
                cursive: ['"Dancing Script"', 'cursive'],
                serif: ['"Instrument Serif"', 'Georgia', 'serif'],
            },
            colors: {
                primary: 'var(--primary-color)',
            }
        },
        screens: {
            sm: '576px',
            md: '768px',
            lg: '992px',
            xl: '1200px',
            '2xl': '1920px'
        }
    }
};

