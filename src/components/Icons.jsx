import React from 'react';

const defaultProps = { width: 18, height: 18, strokeWidth: 1.6, stroke: 'currentColor', fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round', xmlns: 'http://www.w3.org/2000/svg' };

export const Icon = {
  Sun: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ),
  Moon: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  ),
  Settings: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.7 1.7 1.7 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  ),
  Search: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3-3" />
    </svg>
  ),
  Star: ({ filled = false, ...p }) => (
    <svg {...defaultProps} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} {...p}>
      <path d="M12 2l2.9 6.1 6.7.9-4.9 4.6 1.2 6.6L12 17l-5.9 3.2 1.2-6.6L2.4 9l6.7-.9L12 2z" />
    </svg>
  ),
  Check: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <path d="M4 12.5 9 17.5 20 6.5" />
    </svg>
  ),
  X: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  ),
  SkipForward: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <path d="M5 4l10 8-10 8V4zM19 5v14" />
    </svg>
  ),
  Shuffle: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <path d="M16 3h5v5M4 20l17-17M21 16v5h-5M15 15l6 6M4 4l5 5" />
    </svg>
  ),
  ArrowLeft: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  ),
  ArrowRight: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  ),
  Volume: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <path d="M11 5 6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14" />
    </svg>
  ),
  Book: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14zM4 19.5V21h16" />
    </svg>
  ),
  Clock: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  Grid: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  ),
  Globe: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  ),
  Flip: (p) => (
    <svg {...defaultProps} viewBox="0 0 24 24" {...p}>
      <path d="M12 3v18M7 7l-4 5 4 5M17 7l4 5-4 5" />
    </svg>
  ),
};
