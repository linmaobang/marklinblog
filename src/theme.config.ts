export type Theme = 'default' | 'saral';

export interface ThemeConfig {
  id: Theme;
  name: string;
  description: string;
  layout: string;
  components: {
    header: string;
    footer: string;
    blogCard: string;
    blogPostLayout: string;
  };
  styles: string[];
}

export const themes: Record<Theme, ThemeConfig> = {
  default: {
    id: 'default',
    name: 'Default Astro Blog',
    description: 'The original Astro blog theme with clean design',
    layout: 'src/layouts/BlogPost.astro',
    components: {
      header: 'src/components/Header.astro',
      footer: 'src/components/Footer.astro',
      blogCard: 'src/components/HeaderLink.astro', // placeholder
      blogPostLayout: 'src/layouts/BlogPost.astro',
    },
    styles: ['src/styles/global.css'],
  },
  saral: {
    id: 'saral',
    name: 'Saral Theme',
    description: 'A minimal, content‑focused theme with Tailwind CSS',
    layout: 'src/themes/saral/layouts/BlogPostLayout.astro',
    components: {
      header: 'src/themes/saral/components/Navbar.astro',
      footer: 'src/themes/saral/components/Footer.astro',
      blogCard: 'src/themes/saral/components/BlogCard.astro',
      blogPostLayout: 'src/themes/saral/layouts/BlogPostLayout.astro',
    },
    styles: [
      'src/themes/saral/styles/global.css',
      '@fontsource-variable/inter',
      '@fontsource-variable/jetbrains-mono',
    ],
  },
};

export const defaultTheme: Theme = 'default';

// Helper to get theme config
export function getThemeConfig(theme: Theme): ThemeConfig {
  return themes[theme] || themes[defaultTheme];
}

// Detect stored theme preference
export function getStoredTheme(): Theme {
  if (typeof localStorage === 'undefined') return defaultTheme;
  const stored = localStorage.getItem('theme') as Theme;
  return themes[stored] ? stored : defaultTheme;
}