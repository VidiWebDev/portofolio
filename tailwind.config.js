/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				brand: {
					DEFAULT: '#7F011F',
					cream: '#F5EBD0',
					dark: '#2B1418',
					accent: '#EDE0BE',
				},
			},
			backdropBlur: {
				sm: '4px',
			},
		},
	},
	plugins: [],
}
