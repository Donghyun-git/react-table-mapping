import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';

import type { LineType } from '@/headless';

import { ActivityPanel, Segmented, StoryShell } from '../_shared/StoryShell';
import { type Locale, type ShellParameters, localeOf, messages } from '../_shared/i18n';
import { sourceParameters, withStylesheet } from '../_shared/source';
import { useActionLog } from '../_shared/useActionLog';
import HeadlessBoardDemo, { type HeadlessBoardDemoProps } from './demos/HeadlessBoardDemo';
import demoStyles from './demos/HeadlessBoardDemo.css?raw';
import demoSource from './demos/HeadlessBoardDemo.tsx?raw';

const LINE_TYPES = ['bezier', 'straight', 'step'] as const satisfies readonly LineType[];

type DemoArgs = Required<Pick<HeadlessBoardDemoProps, 'lineType' | 'disabled' | 'enforceTypes'>>;

/** The Storybook frame around the demo: heading, line-type switch, and the activity log. */
function Frame({
  args,
  locale,
  shell,
  onLineTypeChange,
}: {
  args: DemoArgs;
  locale: Locale;
  shell: ShellParameters;
  onLineTypeChange: (lineType: LineType) => void;
}) {
  const t = messages[locale];
  const { entries, record } = useActionLog();

  return (
    <StoryShell
      eyebrow="Headless · useMappingBoard"
      title={shell[locale].title}
      description={shell[locale].description}
      toolbar={<Segmented label={t.lineType} value={args.lineType} options={LINE_TYPES} onChange={onLineTypeChange} />}
      footer={<ActivityPanel t={t} stats={[]} entries={entries} />}
    >
      <HeadlessBoardDemo {...args} strings={t.headless} announcements={t.announcements} onMappingChange={record} />
    </StoryShell>
  );
}

const meta = {
  title: 'Headless/useMappingBoard',
  parameters: {
    layout: 'fullscreen',
    docs: sourceParameters(withStylesheet(demoSource, 'HeadlessBoardDemo.css', demoStyles)),
  },
  args: {
    lineType: 'bezier',
    disabled: false,
    enforceTypes: false,
  },
  argTypes: {
    lineType: { control: 'inline-radio', options: LINE_TYPES, description: 'Passed to `useMappingBoard`' },
    disabled: { control: 'boolean', description: 'Passed to `useMappingBoard`' },
    enforceTypes: {
      control: 'boolean',
      description: 'Demo only — refuses mismatched types through `onBeforeConnect`',
    },
  },
  render: function Render(args, context) {
    // Only Storybook hooks here. React state lives in Frame: a state update re-renders this
    // function through React rather than Storybook, and useArgs then throws.
    const [, updateArgs] = useArgs<DemoArgs>();

    return (
      <Frame
        args={args}
        locale={localeOf(context.globals)}
        shell={context.parameters.shell as ShellParameters}
        onLineTypeChange={(lineType) => updateArgs({ lineType })}
      />
    );
  },
} satisfies Meta<DemoArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  parameters: {
    shell: {
      en: {
        title: 'Your markup, the library’s behaviour',
        description: (
          <>
            Every row, dot and line here is plain markup styled from the <code>data-connecting</code>,{' '}
            <code>data-candidate</code> and <code>data-active</code> attributes the getters return. Drag, click or use
            the keyboard — hover a line for its remove button.
          </>
        ),
      },
      ko: {
        title: '마크업은 직접, 동작은 라이브러리가',
        description: (
          <>
            여기 있는 행·점·선은 모두 직접 작성한 마크업이며, getter가 돌려주는 <code>data-connecting</code>,{' '}
            <code>data-candidate</code>, <code>data-active</code> 속성만으로 스타일을 입혔습니다. 드래그, 클릭, 키보드로
            연결해 보고, 연결선에 마우스를 올리면 삭제 버튼이 나타납니다.
          </>
        ),
      },
    } satisfies ShellParameters,
  },
};

export const ConnectionRules: Story = {
  args: { enforceTypes: true },
  parameters: {
    shell: {
      en: {
        title: 'Connection rules',
        description: (
          <>
            <code>onBeforeConnect</code> returns <code>false</code> to refuse a connection. Here a field may only map to
            one of the same type — try connecting <code>first_name</code> to <code>id</code>.
          </>
        ),
      },
      ko: {
        title: '연결 규칙',
        description: (
          <>
            <code>onBeforeConnect</code>가 <code>false</code>를 반환하면 연결이 거부됩니다. 이 예시에서는 같은
            타입끼리만 연결할 수 있습니다 — <code>first_name</code>을 <code>id</code>에 연결해 보세요.
          </>
        ),
      },
    } satisfies ShellParameters,
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  parameters: {
    shell: {
      en: {
        title: 'Disabled',
        description: (
          <>
            <code>disabled</code> turns off connecting and removing. Rows and lines still render.
          </>
        ),
      },
      ko: {
        title: '비활성화',
        description: (
          <>
            <code>disabled</code>를 켜면 연결과 삭제가 막힙니다. 행과 연결선은 그대로 보입니다.
          </>
        ),
      },
    } satisfies ShellParameters,
  },
};
