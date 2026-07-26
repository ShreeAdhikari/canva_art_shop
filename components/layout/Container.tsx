import React from 'react';

type ContainerProps = {
  children: React.ReactNode;
  as?: 'div' | 'section' | 'main';
  className?: string;
};

export default function Container({ children, as = 'div', className = '' }: ContainerProps) {
  const Component = as;
  return (
    <Component className={`mx-auto w-full max-w-[1440px] px-6 sm:px-8 ${className}`}>{children}</Component>
  );
}
