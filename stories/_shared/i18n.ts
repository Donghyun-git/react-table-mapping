import type { AnnouncementStrings } from '@/headless';

import type { ControlledDemoLabels } from '../components/demos/ControlledDemo';
import type { UncontrolledDemoLabels } from '../components/demos/UncontrolledDemo';
import type { HeadlessBoardStrings } from '../headless/demos/HeadlessBoardDemo';

/** Picked from the globe menu in the Storybook toolbar — see `globalTypes.locale` in preview.ts. */
export type Locale = 'en' | 'ko';

export const localeOf = (globals: Record<string, unknown>): Locale => (globals.locale === 'ko' ? 'ko' : 'en');

/** A story's heading, written once per locale in its `parameters.shell`. */
export interface ShellCopy {
  title: string;
  description: React.ReactNode;
}

export type ShellParameters = Record<Locale, ShellCopy>;

export interface Messages {
  lineType: string;
  recentActions: string;
  logEmpty: string;
  controlled: ControlledDemoLabels;
  uncontrolled: UncontrolledDemoLabels;
  headless: HeadlessBoardStrings;
  /** What a screen reader hears from the headless board. Empty means the library's English. */
  announcements: Partial<AnnouncementStrings>;
}

// Module-level objects: the demos memoise on these, so their identity must not change per render.
const en: Messages = {
  lineType: 'Line type',
  recentActions: 'Recent actions',
  logEmpty: 'Make a connection — every onMappingChange shows up here.',
  controlled: {
    name: 'Name',
    data: 'Data',
    func: 'Function',
    sameLine: 'Same line',
    sameName: 'Same name',
    addSource: '+ Source',
    addTarget: '+ Target',
    clearMappings: 'Clear mappings',
  },
  uncontrolled: {
    name: 'Name',
    readRef: 'Read ref.getMappings()',
    noMappings: 'no mappings',
  },
  headless: {
    source: 'Source',
    target: 'Target',
    fieldsOf: (side) => `${side} fields`,
    boardLabel: 'Field mapping',
    connections: 'Connections',
    currentConnections: 'Current connections',
    pairByPosition: 'Pair by position',
    clear: 'Clear',
    mappingName: (source, target) => `${source} to ${target}`,
    refused: (source, sourceType, target, targetType) =>
      `Refused: ${source} (${sourceType}) cannot map to ${target} (${targetType})`,
  },
  announcements: {},
};

const ko: Messages = {
  lineType: '선 종류',
  recentActions: '최근 동작',
  logEmpty: '연결을 만들어 보세요 — onMappingChange 호출이 여기에 표시됩니다.',
  controlled: {
    name: '이름',
    data: '데이터',
    func: '함수',
    sameLine: '같은 줄끼리',
    sameName: '같은 이름끼리',
    addSource: '+ 소스',
    addTarget: '+ 타깃',
    clearMappings: '매핑 모두 지우기',
  },
  uncontrolled: {
    name: '이름',
    readRef: 'ref.getMappings() 읽기',
    noMappings: '매핑 없음',
  },
  headless: {
    source: '소스',
    target: '타깃',
    fieldsOf: (side) => `${side} 필드`,
    boardLabel: '필드 매핑',
    connections: '연결선',
    currentConnections: '현재 연결',
    pairByPosition: '순서대로 연결',
    clear: '모두 지우기',
    mappingName: (source, target) => `${source}에서 ${target}로`,
    refused: (source, sourceType, target, targetType) =>
      `거부됨: ${source}(${sourceType})는 ${target}(${targetType})에 연결할 수 없습니다`,
  },
  announcements: {
    connectStart: ({ source }) =>
      `${source}에서 연결을 시작했습니다. 타깃을 고르고 Enter를 누르면 연결되고, Escape를 누르면 취소됩니다.`,
    connect: ({ source, target, total }) => `${source}를 ${target}에 연결했습니다. 연결 ${total}개.`,
    disconnect: ({ mapping, total }) => `${mapping} 연결을 삭제했습니다. 남은 연결 ${total}개.`,
    cancel: ({ source }) => `${source}에서 시작한 연결을 취소했습니다.`,
    clear: ({ count }) => `연결 ${count}개를 모두 삭제했습니다.`,
  },
};

export const messages: Record<Locale, Messages> = { en, ko };
