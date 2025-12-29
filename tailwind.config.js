import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                sage: '#8BA888',
                tan: '#D2B48C',
                charcoal: '#333333',
                'off-white': '#F5F5F0',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [
        daisyui,
    ],
    daisyui: {
        themes: ["light"],
    }
}
