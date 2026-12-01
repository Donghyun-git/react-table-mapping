import { withThemeByClassName } from '@storybook/addon-themes';
import type { Preview } from '@storybook/react-vite';

import '@/lib/system.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: ['Introduction', 'Components', 'Headless'],
      },
    },
  },

  globalTypes: {
    locale: {
      description: 'Language of the stories',
      toolbar: {
        title: 'Language',
        icon: 'globe',
        items: [
          { value: 'en', right: 'EN', title: 'English' },
          { value: 'ko', right: 'KO', title: '한국어' },
        ],
        dynamicTitle: true,
      },
    },
  },

  initialGlobals: {
    locale: 'en',
  },

  decorators: [
    // So a screen reader reads the Korean copy with Korean pronunciation.
    (Story, context) => {
      document.documentElement.lang = context.globals.locale === 'ko' ? 'ko' : 'en';

      return Story();
    },
    withThemeByClassName({
      themes: {
        light: 'light',
        dark: 'dark',
      },
      defaultTheme: 'light',
      parentSelector: 'html',
    }),
  ],
};

export default preview;
