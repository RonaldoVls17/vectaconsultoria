import React from 'react';

export default function BlingText({ children }) {
  if (typeof children !== 'string') return children;
  
  const parts = children.split(/(Bling)/g);
  
  return (
    <>
      {parts.map((part, i) =>
        part === 'Bling' ? (
          <span key={i} className="font-semibold" style={{ color: '#5AC782' }}>Bling</span>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export function Bling() {
  return <span className="font-semibold" style={{ color: '#5AC782' }}>Bling</span>;
}