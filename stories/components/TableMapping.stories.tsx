import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';

import type { LineType, TableMappingProps } from '@/types/table-mapping';

import { ActivityPanel, Segmented, StoryShell } from '../_shared/StoryShell';
import { type Locale, type ShellParameters, localeOf, messages } from '../_shared/i18n';
import { asPublished, sourceParameters } from '../_shared/source';
import { useActionLog } from '../_shared/useActionLog';
import ControlledDemo from './demos/ControlledDemo';
import controlledSource from './demos/ControlledDemo.tsx?raw';
import UncontrolledDemo from './demos/UncontrolledDemo';
import uncontrolledSource from './demos/UncontrolledDemo.tsx?raw';

const LINE_TYPES = ['bezier', 'straight', 'step'] as const satisfies readonly LineType[];

type DemoArgs = Pick<TableMappingProps, 'lineType' | 'lineColor' | 'lineWidth' | 'hoverLineColor' | 'disabled'>;

/** The Storybook frame around a demo: heading, line-type switch, and the activity log. */
function Frame({
  args,
  locale,
  shell,
  demo,
  onLineTypeChange,
}: {
  args: DemoArgs;
  locale: Locale;
  shell: ShellParameters;
  demo: 'controlled' | 'uncontrolled';
  onLineTypeChange: (lineType: LineType) => void;
}) {
  const t = messages[locale];
  const { entries, record } = useActionLog();

  return (
    <StoryShell
      eyebrow="Components · TableMapping"
      title={shell[locale].title}
      description={shell[locale].description}
      toolbar={
        <Segmented
          label={t.lineType}
          value={args.lineType ?? 'bezier'}
          options={LINE_TYPES}
          onChange={onLineTypeChange}
        />
      }
      footer={<ActivityPanel t={t} stats={[]} entries={entries} />}
    >
      {/* Storybook-only: greys the board's connectors and lines while disabled (story-kit.css). */}
      <div className="sb-board-frame" data-disabled={args.disabled || undefined}>
        {demo === 'controlled' ? (
          <ControlledDemo {...args} labels={t.controlled} onMappingChange={record} />
        ) : (
          <UncontrolledDemo {...args} labels={t.uncontrolled} onMappingChange={record} />
        )}
      </div>
    </StoryShell>
  );
}

const meta = {
  title: 'Components/TableMapping',
  parameters: {
    layout: 'fullscreen',
    docs: sourceParameters(asPublished(controlledSource)),
  },
  tags: ['autodocs'],
  args: {
    lineType: 'bezier',
    lineColor: '#009bff',
    lineWidth: 1.7,
    hoverLineColor: '#e3f3ff',
    disabled: false,
  },
  argTypes: {
    lineType: { control: 'inline-radio', options: LINE_TYPES, description: 'Shape of the connection lines' },
    lineColor: { control: 'color', description: 'Colour of the connection lines' },
    hoverLineColor: { control: 'color', description: 'Colour of a line under the pointer' },
    lineWidth: { control: { type: 'range', min: 1, max: 6, step: 0.1 }, description: 'Stroke width of the lines' },
    disabled: { control: 'boolean', description: 'Turns off connecting and removing' },
  },
  render: function Render(args, context) {
    // The toolbar and the Controls panel edit the same arg, so neither falls out of step.
    const [, updateArgs] = useArgs<DemoArgs>();
    return (
      <Frame
        args={args}
        locale={localeOf(context.globals)}
        shell={context.parameters.shell as ShellParameters}
        demo={(context.parameters.demo as 'controlled' | 'uncontrolled' | undefined) ?? 'controlled'}
        onLineTypeChange={(next) => updateArgs({ lineType: next })}
      />
    );
  },
} satisfies Meta<DemoArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  parameters: {
    shell: {
      en: {
        title: 'Playground',
        description: (
          <>
            Drag from a dot on the left to a dot on the right, or click one then the other. Every change is reported
            through <code>onMappingChange</code> and fed back as props.
          </>
        ),
      },
      ko: {
        title: '플레이그라운드',
        description: (
          <>
            왼쪽 점에서 오른쪽 점으로 드래그하거나, 두 점을 차례로 클릭해 연결하세요. 모든 변경은{' '}
            <code>onMappingChange</code>로 보고되고 다시 props로 전달됩니다.
          </>
        ),
      },
    } satisfies ShellParameters,
  },
};

export const StraightLines: Story = {
  args: { lineType: 'straight', lineColor: '#e23137' },
  parameters: {
    shell: {
      en: { title: 'Straight lines', description: <code>lineType=&quot;straight&quot;</code> },
      ko: { title: '직선', description: <code>lineType=&quot;straight&quot;</code> },
    } satisfies ShellParameters,
  },
};

export const StepLines: Story = {
  args: { lineType: 'step', lineColor: '#31b47b' },
  parameters: {
    shell: {
      en: { title: 'Step lines', description: <code>lineType=&quot;step&quot;</code> },
      ko: { title: '계단선', description: <code>lineType=&quot;step&quot;</code> },
    } satisfies ShellParameters,
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  parameters: {
    shell: {
      en: { title: 'Disabled', description: 'Rows and lines still render, but nothing can be connected or removed.' },
      ko: { title: '비활성화', description: '행과 연결선은 그대로 보이지만, 연결하거나 삭제할 수 없습니다.' },
    } satisfies ShellParameters,
  },
};

export const KeyboardAccess: Story = {
  parameters: {
    shell: {
      en: {
        title: 'Keyboard access',
        description: (
          <>
            Tab into the board, move between connectors with the arrow keys and press <code>Enter</code> on a source to
            start a connection. <code>Enter</code> on a target finishes it, <code>Escape</code> cancels. Tab onto a line
            and press <code>Delete</code> to remove it.
          </>
        ),
      },
      ko: {
        title: '키보드 조작',
        description: (
          <>
            Tab으로 보드에 들어간 뒤 방향키로 연결점 사이를 이동하고, 소스에서 <code>Enter</code>를 눌러 연결을
            시작하세요. 타깃에서 <code>Enter</code>를 누르면 연결되고 <code>Escape</code>는 취소합니다. 연결선으로 Tab
            이동 후 <code>Delete</code>를 누르면 삭제됩니다.
          </>
        ),
      },
    } satisfies ShellParameters,
  },
};

export const Uncontrolled: Story = {
  parameters: {
    demo: 'uncontrolled',
    docs: sourceParameters(asPublished(uncontrolledSource)),
    shell: {
      en: {
        title: 'Uncontrolled',
        description: (
          <>
            Initial values only — the board keeps its own state, and the parent reads it through the ref with{' '}
            <code>getMappings()</code>. The props must keep a stable reference.
          </>
        ),
      },
      ko: {
        title: '비제어 모드',
        description: (
          <>
            초기값만 넘기면 보드가 상태를 직접 관리하고, 부모는 ref의 <code>getMappings()</code>로 읽어 옵니다. props는
            참조가 바뀌지 않도록 고정해야 합니다.
          </>
        ),
      },
    } satisfies ShellParameters,
  },
};
