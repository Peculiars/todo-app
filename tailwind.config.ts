import type {Config} from "tailwindcss";

import tailwindcss_animate from "tailwindcss-animate";

const config: Config = {
    darkMode: "class",
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/features/**/*.{js,ts,jsx,tsx,mdx}",
	],
  theme: {
  	container: {
  		center: true,
  		padding: '2rem',
  		screens: {
  			'2xl': '1400px'
  		}
  	},
  	extend: {
  		screens: {
  			xs: '250px',
  			sm: '640px',
  			md: '769px',
  			lg: '1024px',
  			xl: '1280px',
  			'2xl': '1536px'
  		},
		colors: {
      	  background: 'var(--background)',
      	  foreground: 'var(--foreground)',
      	},
		fontFamily: {
  			exo2: ['var(--font-exo-2)'],
  		},
  	}
  },
  plugins: [tailwindcss_animate],
};
export default config;
