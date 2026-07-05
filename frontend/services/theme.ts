import type { CSSProperties } from 'react';

interface ThemePalette {
  pageStart: string;
  pageMid: string;
  pageEnd: string;
  glowStrong: string;
  surface: string;
  surfaceStrong: string;
  surfaceBorder: string;
  textMain: string;
  textSoft: string;
  accent: string;
  accentStrong: string;
}

const palettes: Record<string, ThemePalette> = {
  'clear-day': {
    pageStart: '#f7d47f',
    pageMid: '#95dce0',
    pageEnd: '#2b6179',
    glowStrong: 'rgba(255, 239, 189, 0.82)',
    surface: 'rgba(255, 252, 245, 0.68)',
    surfaceStrong: 'rgba(255, 253, 249, 0.92)',
    surfaceBorder: 'rgba(255, 255, 255, 0.36)',
    textMain: '#112332',
    textSoft: '#425463',
    accent: '#1186a5',
    accentStrong: '#0c4f70'
  },
  'clear-night': {
    pageStart: '#071423',
    pageMid: '#173453',
    pageEnd: '#335a86',
    glowStrong: 'rgba(139, 209, 255, 0.42)',
    surface: 'rgba(8, 23, 39, 0.72)',
    surfaceStrong: 'rgba(10, 25, 42, 0.9)',
    surfaceBorder: 'rgba(177, 219, 255, 0.16)',
    textMain: '#eef5ff',
    textSoft: '#bfd8ee',
    accent: '#79d4ff',
    accentStrong: '#d8f3ff'
  },
  cloudy: {
    pageStart: '#d8dfdf',
    pageMid: '#9caec1',
    pageEnd: '#566877',
    glowStrong: 'rgba(255, 255, 255, 0.4)',
    surface: 'rgba(250, 252, 255, 0.44)',
    surfaceStrong: 'rgba(255, 255, 255, 0.78)',
    surfaceBorder: 'rgba(255, 255, 255, 0.3)',
    textMain: '#172836',
    textSoft: '#506272',
    accent: '#4a90b4',
    accentStrong: '#204a66'
  },
  rain: {
    pageStart: '#50718c',
    pageMid: '#35566f',
    pageEnd: '#1e3141',
    glowStrong: 'rgba(155, 227, 255, 0.34)',
    surface: 'rgba(244, 249, 252, 0.18)',
    surfaceStrong: 'rgba(250, 252, 255, 0.24)',
    surfaceBorder: 'rgba(255, 255, 255, 0.18)',
    textMain: '#f6fbff',
    textSoft: '#d1e4f0',
    accent: '#9be3ff',
    accentStrong: '#dff7ff'
  },
  snow: {
    pageStart: '#f5fbff',
    pageMid: '#ddedf6',
    pageEnd: '#99bccb',
    glowStrong: 'rgba(255, 255, 255, 0.65)',
    surface: 'rgba(255, 255, 255, 0.74)',
    surfaceStrong: 'rgba(255, 255, 255, 0.92)',
    surfaceBorder: 'rgba(255, 255, 255, 0.5)',
    textMain: '#17303f',
    textSoft: '#567282',
    accent: '#63a9cb',
    accentStrong: '#1c546c'
  },
  storm: {
    pageStart: '#31244b',
    pageMid: '#182740',
    pageEnd: '#101926',
    glowStrong: 'rgba(242, 212, 143, 0.28)',
    surface: 'rgba(18, 29, 46, 0.74)',
    surfaceStrong: 'rgba(18, 29, 46, 0.9)',
    surfaceBorder: 'rgba(255, 255, 255, 0.14)',
    textMain: '#f4f7ff',
    textSoft: '#c6d3ea',
    accent: '#f2d48f',
    accentStrong: '#fff0c6'
  },
  fog: {
    pageStart: '#e7e3d9',
    pageMid: '#cfd8d5',
    pageEnd: '#8e9a9a',
    glowStrong: 'rgba(255, 255, 255, 0.52)',
    surface: 'rgba(255, 255, 255, 0.62)',
    surfaceStrong: 'rgba(255, 255, 255, 0.88)',
    surfaceBorder: 'rgba(255, 255, 255, 0.36)',
    textMain: '#1f3138',
    textSoft: '#55666d',
    accent: '#708a8e',
    accentStrong: '#274b53'
  }
};

function getPalette(iconKey?: string) {
  if (!iconKey) {
    return palettes['clear-day'];
  }

  if (iconKey === 'partly-cloudy-night' || iconKey === 'clear-night') {
    return palettes['clear-night'];
  }

  if (iconKey === 'partly-cloudy-day') {
    return palettes.cloudy;
  }

  return palettes[iconKey] ?? palettes['clear-day'];
}

export function getDashboardTheme(iconKey?: string): CSSProperties {
  const palette = getPalette(iconKey);

  return {
    backgroundImage: `radial-gradient(circle at top left, ${palette.glowStrong}, transparent 34%), linear-gradient(150deg, ${palette.pageStart}, ${palette.pageMid}, ${palette.pageEnd})`,
    ['--surface' as string]: palette.surface,
    ['--surface-strong' as string]: palette.surfaceStrong,
    ['--surface-border' as string]: palette.surfaceBorder,
    ['--text-main' as string]: palette.textMain,
    ['--text-soft' as string]: palette.textSoft,
    ['--accent' as string]: palette.accent,
    ['--accent-strong' as string]: palette.accentStrong,
    ['--glow-strong' as string]: palette.glowStrong
  };
}
