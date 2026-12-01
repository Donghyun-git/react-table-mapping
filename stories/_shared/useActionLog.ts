import { useCallback, useState } from 'react';

import type { Mapping, TableMappingStateWithAction } from '@/types/table-mapping';

export interface LogEntry {
  id: number;
  type: string;
  detail: string;
}

const summarise = ({ action }: TableMappingStateWithAction) => {
  const payload = action.payload as Record<string, unknown>;

  if ('mapping' in payload) {
    const mapping = payload.mapping as Mapping;

    return `${mapping.source} → ${mapping.target}`;
  }

  if ('mappingId' in payload) return String(payload.mappingId);
  if ('newMappings' in payload) return `${(payload.newMappings as Mapping[]).length} mappings`;
  if ('clearedMappings' in payload) return `${(payload.clearedMappings as Mapping[]).length} cleared`;

  return '';
};

/** Keeps the last few `onMappingChange` reports, newest first, for the activity panel. */
export function useActionLog(limit = 4) {
  const [entries, setEntries] = useState<LogEntry[]>([]);

  const record = useCallback(
    (state: TableMappingStateWithAction) => {
      setEntries((previous) =>
        [{ id: Date.now() + Math.random(), type: state.action.type, detail: summarise(state) }, ...previous].slice(
          0,
          limit,
        ),
      );
    },
    [limit],
  );

  return { entries, record };
}
