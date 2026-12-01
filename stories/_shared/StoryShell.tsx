import type { Messages } from './i18n';
import './story-kit.css';
import type { LogEntry } from './useActionLog';

interface StoryShellProps {
  eyebrow: string;
  title: string;
  description?: React.ReactNode;
  toolbar?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

/** The frame every story sits in: a heading, an optional toolbar, the board, and a footer. */
export function StoryShell({ eyebrow, title, description, toolbar, footer, children }: StoryShellProps) {
  return (
    <div className="sb-shell">
      <header>
        <p className="sb-shell__eyebrow">{eyebrow}</p>
        <h1 className="sb-shell__title">{title}</h1>
        {description ? <p className="sb-shell__description">{description}</p> : null}
      </header>

      {toolbar ? <div className="sb-card sb-toolbar">{toolbar}</div> : null}

      <section className="sb-card sb-stage">{children}</section>

      {footer}
    </div>
  );
}

export function ToolbarDivider() {
  return <span className="sb-toolbar__divider" aria-hidden />;
}

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
}

export function Segmented<T extends string>({ label, value, options, onChange }: SegmentedProps<T>) {
  return (
    <div className="sb-segmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={option === value} onClick={() => onChange(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}

interface ActivityPanelProps {
  stats: Array<{ label: string; value: number }>;
  entries: LogEntry[];
  t: Messages;
}

/** Counts on the left, the latest `onMappingChange` actions on the right. */
export function ActivityPanel({ stats, entries, t }: ActivityPanelProps) {
  return (
    <div className="sb-card sb-activity">
      <div className="sb-stats">
        {stats.map((stat) => (
          <div key={stat.label} className="sb-stat">
            <span className="sb-stat__value">{stat.value}</span>
            <span className="sb-stat__label">{stat.label}</span>
          </div>
        ))}
      </div>

      <ul className="sb-log" aria-label={t.recentActions}>
        {entries.length === 0 ? (
          <li className="sb-log__empty">{t.logEmpty}</li>
        ) : (
          entries.map((entry) => (
            <li key={entry.id}>
              <span className="sb-log__type">{entry.type}</span>
              <span>{entry.detail}</span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
