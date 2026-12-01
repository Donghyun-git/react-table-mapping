import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'react-table-mapping',
    brandUrl: 'https://www.npmjs.com/package/react-table-mapping',
    brandTarget: '_blank',

    colorPrimary: '#2f6fed',
    colorSecondary: '#2f6fed',

    appBg: '#f6f7fb',
    appContentBg: '#ffffff',
    appPreviewBg: '#f6f7fb',
    appBorderColor: '#e4e6f0',
    appBorderRadius: 10,

    fontBase: "'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
    fontCode: "'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace",

    textColor: '#151826',
    textMutedColor: '#5f6275',
    barTextColor: '#5f6275',
    barSelectedColor: '#2f6fed',
    barBg: '#ffffff',

    inputBorderRadius: 8,
  }),
});
