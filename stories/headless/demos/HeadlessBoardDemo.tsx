import { useState } from 'react';

import { MappingCanvas, useMappingBoard } from '@/headless';
import type {
  AnnouncementStrings,
  FieldItem,
  FieldItemInput,
  LineType,
  Mapping,
  TableMappingStateWithAction,
} from '@/headless';

import './HeadlessBoardDemo.css';

/*
 * Built only on `react-table-mapping/headless`: every element and class below is this file's.
 * The library contributes the state, the measuring and the gestures; the look comes from the
 * `data-*` attributes the getters return (see HeadlessBoardDemo.css).
 */

type DataType = 'number' | 'text' | 'date';

const field = (id: string, name: string, dataType: DataType): FieldItemInput => ({ id, key: id, name, dataType });

const SOURCES: FieldItemInput[] = [
  field('s-customer-id', 'customer_id', 'number'),
  field('s-first-name', 'first_name', 'text'),
  field('s-last-name', 'last_name', 'text'),
  field('s-email', 'email', 'text'),
  field('s-signup', 'signup_date', 'date'),
];

const TARGETS: FieldItemInput[] = [
  field('t-id', 'id', 'number'),
  field('t-full-name', 'full_name', 'text'),
  field('t-contact', 'contact_email', 'text'),
  field('t-created', 'created_at', 'date'),
];

const MAPPINGS: Mapping[] = [
  { id: 'mapping-s-customer-id-t-id', source: 's-customer-id', target: 't-id' },
  { id: 'mapping-s-email-t-contact', source: 's-email', target: 't-contact' },
];

const labelOf = (item: FieldItem) => String(item.name ?? item.key);
const typeOf = (item: FieldItem) => String(item.dataType ?? '') as DataType;

const nameIn = (items: FieldItem[], id: string) => {
  const found = items.find((candidate) => candidate.id === id);

  return found ? labelOf(found) : id;
};

const DEFAULT_STRINGS = {
  source: 'Source',
  target: 'Target',
  fieldsOf: (side: string) => `${side} fields`,
  boardLabel: 'Field mapping',
  connections: 'Connections',
  currentConnections: 'Current connections',
  pairByPosition: 'Pair by position',
  clear: 'Clear',
  mappingName: (source: string, target: string) => `${source} to ${target}`,
  refused: (source: string, sourceType: string, target: string, targetType: string) =>
    `Refused: ${source} (${sourceType}) cannot map to ${target} (${targetType})`,
};

export type HeadlessBoardStrings = typeof DEFAULT_STRINGS;

export interface HeadlessBoardDemoProps {
  lineType?: LineType;
  disabled?: boolean;
  /** Refuse a connection between fields of different types, through `onBeforeConnect`. */
  enforceTypes?: boolean;
  /** What is shown on screen. */
  strings?: HeadlessBoardStrings;
  /** What a screen reader hears. Anything left out falls back to the English default. */
  announcements?: Partial<AnnouncementStrings>;
  onMappingChange?: (state: TableMappingStateWithAction) => void;
}

export default function HeadlessBoardDemo({
  lineType = 'bezier',
  disabled = false,
  enforceTypes = false,
  strings = DEFAULT_STRINGS,
  announcements,
  onMappingChange,
}: HeadlessBoardDemoProps) {
  const [refusal, setRefusal] = useState('');

  const board = useMappingBoard({
    sources: SOURCES,
    targets: TARGETS,
    mappings: MAPPINGS,
    lineType,
    disabled,
    announcements,
    onMappingChange: (state) => {
      setRefusal('');
      onMappingChange?.(state);
    },
    // Return false to refuse. Here: only fields of the same type may be joined.
    onBeforeConnect: (sourceId, targetId) => {
      if (!enforceTypes) return true;

      const source = board.sources.find((item) => item.id === sourceId);
      const target = board.targets.find((item) => item.id === targetId);

      if (source && target && typeOf(source) !== typeOf(target)) {
        setRefusal(strings.refused(labelOf(source), typeOf(source), labelOf(target), typeOf(target)));

        return false;
      }

      return true;
    },
    // What a connector and a line are called when they are read out.
    describeField: (item) => labelOf(item),
    describeMapping: (mapping, { sources, targets }) =>
      strings.mappingName(nameIn(sources, mapping.source), nameIn(targets, mapping.target)),
  });

  const isLinked = (side: 'source' | 'target', id: string) =>
    board.mappings.some((mapping) => (side === 'source' ? mapping.source : mapping.target) === id);

  const renderColumn = (side: 'source' | 'target', items: FieldItem[], title: string) => (
    <div className="hb-column">
      <p className="hb-column__title">
        <span>{title}</span>
        <span>{items.length}</span>
      </p>
      {/* role="toolbar" from the getter is what lets a screen reader hand the arrow keys over. */}
      <ul {...board.getConnectorGroupProps({ side, label: strings.fieldsOf(title) })} className="hb-list">
        {items.map((item) => (
          <li key={item.id} className="hb-row" data-linked={isLinked(side, item.id) || undefined}>
            <span className="hb-row__name">{labelOf(item)}</span>
            <span className="hb-type" data-type={typeOf(item)}>
              {typeOf(item)}
            </span>
            <button
              {...board.getConnectorProps({ side, id: item.id })}
              className="hb-connector"
              data-hovered={(side === 'target' && board.dragLine?.hoveredTargetId === item.id) || undefined}
              // The getter keeps the connector focusable while disabled and says nothing about it,
              // so the state is announced here.
              aria-disabled={disabled || undefined}
            />
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        {/* `actions` are not gated by `disabled` — they are the caller's to switch off. */}
        <button type="button" className="sb-btn" disabled={disabled} onClick={() => board.actions.sameLineMapping()}>
          {strings.pairByPosition}
        </button>
        <button
          type="button"
          className="sb-btn sb-btn--danger"
          disabled={disabled}
          onClick={() => board.actions.clearMappings()}
        >
          {strings.clear}
        </button>
      </div>

      {/* The root is the frame every connector is measured against. */}
      <div
        {...board.getRootProps({ label: strings.boardLabel })}
        className="hb-board"
        data-disabled={disabled || undefined}
        onPointerLeave={board.clearHoveredMapping}
      >
        {renderColumn('source', board.sources, strings.source)}
        {renderColumn('target', board.targets, strings.target)}

        <MappingCanvas {...board.getCanvasProps({ label: strings.connections })} markers={board.markers}>
          {board.lines.map((line) => (
            <g key={line.id} {...board.getMappingLineProps({ id: line.id })} className="hb-line">
              <path d={line.path} />
              {/* A wider invisible stroke, so the line is not a one-pixel target. */}
              <path d={line.path} stroke="transparent" strokeWidth={14} fill="none" />

              {/* Inside the line's group, so moving the pointer onto it does not leave the line. */}
              {line.id === board.activeMappingId && !disabled ? (
                <foreignObject x={line.mid.x - 11} y={line.mid.y - 11} width={22} height={22}>
                  <button {...board.getRemoveMappingProps({ id: line.id })} className="hb-remove">
                    ×
                  </button>
                </foreignObject>
              ) : null}
            </g>
          ))}

          {board.dragLine ? (
            <path
              className="hb-drag-line"
              d={`M ${board.dragLine.from.x} ${board.dragLine.from.y} C ${board.dragLine.from.x + 80} ${board.dragLine.from.y}, ${board.dragLine.to.x - 80} ${board.dragLine.to.y}, ${board.dragLine.to.x} ${board.dragLine.to.y}`}
            />
          ) : null}
        </MappingCanvas>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <p className="hb-toast" role="alert">
          {refusal}
        </p>
        {/* The connections as text too, each with a remove button that has a name and a tab stop. */}
        <ul className="hb-connections" aria-label={strings.currentConnections}>
          {board.mappingDescriptions.map((entry) => (
            <li key={entry.id} className="hb-chip" data-active={entry.id === board.activeMappingId || undefined}>
              {nameIn(board.sources, entry.mapping.source)} → {nameIn(board.targets, entry.mapping.target)}
              <button {...board.getRemoveMappingProps({ id: entry.id, standalone: true })}>×</button>
            </li>
          ))}
        </ul>
      </div>

      {/* Always rendered: a live region added at the moment it has something to say is often not read. */}
      <div {...board.getLiveRegionProps()}>{board.announcement}</div>
    </div>
  );
}
