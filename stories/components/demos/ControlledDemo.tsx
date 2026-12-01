import { useMemo, useRef, useState } from 'react';

import TableMapping from '@/components/TableMapping';
import '@/lib/system.css';
import type {
  FieldItem,
  FieldItemInput,
  LineType,
  Mapping,
  TableMappingRef,
  TableMappingStateWithAction,
} from '@/types/table-mapping';

const FUNCTION_OPTIONS = [
  { label: 'NONE', value: 'NONE' },
  { label: 'CONCAT', value: 'CONCAT' },
  { label: 'SUM', value: 'SUM' },
];

const sourceRow = (id: string, value: string): FieldItem => ({
  id,
  key: id,
  name: { type: 'string', columnKey: 'name', value },
});

const targetRow = (id: string, name: string, data = '', func = 'NONE'): FieldItem => ({
  id,
  key: id,
  name: { type: 'input', columnKey: 'name', value: name },
  data: { type: 'input', columnKey: 'data', value: data },
  func: { type: 'select', columnKey: 'func', value: func, options: FUNCTION_OPTIONS },
});

const INITIAL_SOURCES: FieldItemInput[] = [
  sourceRow('0', 'KEY'),
  sourceRow('1', 'COL1'),
  sourceRow('2', 'COL2'),
  sourceRow('3', 'COL3'),
  sourceRow('4', 'COL4'),
];

const INITIAL_TARGETS: FieldItemInput[] = [
  targetRow('0', 'KEY'),
  targetRow('1', 'CONCAT_COL', 'CONCAT(COL1,COL2)', 'CONCAT'),
  targetRow('2', 'SUM_COL', 'SUM(,)', 'SUM'),
];

const INITIAL_MAPPINGS: Mapping[] = [{ id: 'mapping-4-2', source: '4', target: '2' }];

const DEFAULT_LABELS = {
  name: 'Name',
  data: 'Data',
  func: 'Function',
  sameLine: 'Same line',
  sameName: 'Same name',
  addSource: '+ Source',
  addTarget: '+ Target',
  clearMappings: 'Clear mappings',
};

export type ControlledDemoLabels = typeof DEFAULT_LABELS;

export interface ControlledDemoProps {
  lineType?: LineType;
  lineColor?: string;
  lineWidth?: number;
  hoverLineColor?: string;
  disabled?: boolean;
  labels?: ControlledDemoLabels;
  onMappingChange?: (state: TableMappingStateWithAction) => void;
}

const nextId = (prefix: string) => `${prefix}-${Date.now().toString(36)}`;

/**
 * The controlled usage: every change comes back through `onMappingChange` and is fed down as
 * props again. The buttons drive the board through its ref.
 */
export default function ControlledDemo({
  labels = DEFAULT_LABELS,
  onMappingChange,
  disabled = false,
  ...lineProps
}: ControlledDemoProps) {
  const ref = useRef<TableMappingRef | null>(null);
  const [sources, setSources] = useState(INITIAL_SOURCES);
  const [targets, setTargets] = useState(INITIAL_TARGETS);
  const [mappings, setMappings] = useState(INITIAL_MAPPINGS);

  // Memoised so the board's own memoisation is not defeated by a new array every render.
  const columns = useMemo(
    () => ({
      source: [{ title: labels.name, key: 'name' }],
      target: [
        { title: labels.name, key: 'name' },
        { title: labels.data, key: 'data' },
        { title: labels.func, key: 'func' },
      ],
    }),
    [labels],
  );

  const handleMappingChange = (state: TableMappingStateWithAction) => {
    setSources(state.sources);
    setTargets(state.targets);
    setMappings(state.mappings);
    onMappingChange?.(state);
  };

  const addSource = () => {
    const id = nextId('source');
    ref.current?.appendSource(sourceRow(id, `NEW_${id.slice(-3).toUpperCase()}`));
  };

  const addTarget = () => {
    const id = nextId('target');
    ref.current?.appendTarget(targetRow(id, `NEW_${id.slice(-3).toUpperCase()}`));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* The ref methods are not gated by `disabled` — they are the caller's to switch off. */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button type="button" className="sb-btn" disabled={disabled} onClick={() => ref.current?.sameLineMapping()}>
          {labels.sameLine}
        </button>
        <button
          type="button"
          className="sb-btn"
          disabled={disabled}
          onClick={() => ref.current?.sameNameMapping('name')}
        >
          {labels.sameName}
        </button>
        <button type="button" className="sb-btn" disabled={disabled} onClick={addSource}>
          {labels.addSource}
        </button>
        <button type="button" className="sb-btn" disabled={disabled} onClick={addTarget}>
          {labels.addTarget}
        </button>
        <button
          type="button"
          className="sb-btn sb-btn--danger"
          disabled={disabled}
          onClick={() => ref.current?.clearMappings()}
        >
          {labels.clearMappings}
        </button>
      </div>

      <TableMapping
        {...lineProps}
        disabled={disabled}
        ref={ref}
        sourceColumns={columns.source}
        targetColumns={columns.target}
        sources={sources}
        targets={targets}
        mappings={mappings}
        onMappingChange={handleMappingChange}
      />
    </div>
  );
}
