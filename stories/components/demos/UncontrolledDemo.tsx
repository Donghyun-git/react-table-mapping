import { useMemo, useRef, useState } from 'react';

import TableMapping from '@/components/TableMapping';
import '@/lib/system.css';
import type {
  FieldItemInput,
  LineType,
  Mapping,
  TableMappingRef,
  TableMappingStateWithAction,
} from '@/types/table-mapping';

/*
 * Uncontrolled: the props are initial values only. They are declared at module level so their
 * reference never changes — a new array on every render would be read as new values and wipe
 * whatever the user had changed.
 */
const SOURCES: FieldItemInput[] = ['KEY', 'COL1', 'COL2', 'COL3', 'COL4'].map((value, index) => ({
  id: String(index),
  key: String(index),
  name: { type: 'string', columnKey: 'name', value },
}));

const TARGETS: FieldItemInput[] = ['KEY', 'CONCAT_COL', 'SUM_COL'].map((value, index) => ({
  id: String(index),
  key: String(index),
  name: { type: 'string', columnKey: 'name', value },
}));

const MAPPINGS: Mapping[] = [{ id: 'mapping-4-2', source: '4', target: '2' }];

const DEFAULT_LABELS = {
  name: 'Name',
  readRef: 'Read ref.getMappings()',
  noMappings: 'no mappings',
};

export type UncontrolledDemoLabels = typeof DEFAULT_LABELS;

export interface UncontrolledDemoProps {
  lineType?: LineType;
  lineColor?: string;
  lineWidth?: number;
  hoverLineColor?: string;
  disabled?: boolean;
  labels?: UncontrolledDemoLabels;
  /** Only observed here — nothing is fed back down. */
  onMappingChange?: (state: TableMappingStateWithAction) => void;
}

export default function UncontrolledDemo({
  labels = DEFAULT_LABELS,
  onMappingChange,
  ...lineProps
}: UncontrolledDemoProps) {
  const ref = useRef<TableMappingRef | null>(null);
  const [snapshot, setSnapshot] = useState<Mapping[] | null>(null);
  const columns = useMemo(() => [{ title: labels.name, key: 'name' }], [labels]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          type="button"
          className="sb-btn sb-btn--primary"
          onClick={() => setSnapshot(ref.current?.getMappings() ?? [])}
        >
          {labels.readRef}
        </button>
        {snapshot ? (
          <code>
            {snapshot.map((mapping) => `${mapping.source}→${mapping.target}`).join(', ') || labels.noMappings}
          </code>
        ) : null}
      </div>

      <TableMapping
        {...lineProps}
        ref={ref}
        sourceColumns={columns}
        targetColumns={columns}
        sources={SOURCES}
        targets={TARGETS}
        mappings={MAPPINGS}
        onMappingChange={onMappingChange}
      />
    </div>
  );
}
