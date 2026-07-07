import React from 'react';

// NEUTRAL PLACEHOLDER ICON — not the official Requesty brand mark.
// A generic router/gateway glyph: a rounded badge with a centered "R" letterform.
// Replace with the official Requesty logo when brand assets are available.
const RequestyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" style={{flex: '0 0 auto', lineHeight: 1}}>
    <title>Requesty</title>
    <rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor" opacity="0.12" />
    <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="4.25" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8.5 17V7h4.2c1.9 0 3.05 1.05 3.05 2.75 0 1.28-.68 2.2-1.85 2.55L16.2 17h-2.05l-1.98-4.35H10.4V17H8.5zm1.9-6.05h2.15c.9 0 1.45-.5 1.45-1.28 0-.78-.55-1.27-1.45-1.27H10.4v2.55z" fill="currentColor" />
  </svg>
);

export default RequestyIcon;
