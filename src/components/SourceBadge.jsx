import React from 'react';

export default function SourceBadge({ sourceId, sourceUrl, label }) {
  const display = label || sourceId || 'Source';
  if (sourceUrl) {
    return (
      <a
        href={sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 3,
          background: 'var(--accent-bg, rgba(51,154,240,0.1))',
          color: 'var(--accent, #74c0fc)',
          padding: '1px 6px', borderRadius: 6, fontSize: 9,
          textDecoration: 'none', fontWeight: 500,
          cursor: 'pointer',
        }}
        title={`Source: ${sourceId}\nClick to view original data`}
      >
        <span style={{ fontSize: 8 }}>&#128279;</span>
        {display}
      </a>
    );
  }
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center',
        background: 'var(--accent-bg, rgba(51,154,240,0.1))',
        color: 'var(--accent, #74c0fc)',
        padding: '1px 6px', borderRadius: 6, fontSize: 9,
        fontWeight: 500,
      }}
      title={`Source: ${sourceId}`}
    >
      {display}
    </span>
  );
}
