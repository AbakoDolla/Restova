import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

export function Button({
  children,
  ...props
}: PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>) {
  return (
    <button
      {...props}
      style={{
        backgroundColor: '#0F766E',
        border: 0,
        borderRadius: 10,
        color: '#fff',
        cursor: 'pointer',
        fontWeight: 600,
        padding: '10px 16px',
      }}
    >
      {children}
    </button>
  );
}