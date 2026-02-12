// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import { defineConfig } from 'astro/config';
import keystatic from '@keystatic/astro';

// https://astro.build/config
export default defineConfig({
	site: 'https://example.com',
	integrations: [
		react(),
		mdx(),
		sitemap(),
		keystatic(),
		icon(),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
