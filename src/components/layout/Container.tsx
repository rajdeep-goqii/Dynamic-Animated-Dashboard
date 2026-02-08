import type { ReactNode } from 'react';

export interface ContainerProps {
  children: ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

const maxWidthClasses: Record<ContainerProps['maxWidth'] & string, string> = {
  sm: 'max-w-screen-sm',
  md: 'max-w-screen-md',
  lg: 'max-w-screen-lg',
  xl: 'max-w-screen-xl',
  '2xl': 'max-w-screen-2xl',
  full: 'max-w-full',
};

const paddingClasses: Record<ContainerProps['padding'] & string, string> = {
  none: '',
  sm: 'px-4 py-4',
  md: 'px-6 py-6 md:px-8',
  lg: 'px-6 py-8 md:px-10 lg:px-12',
};

export const Container = ({
  children,
  maxWidth = 'xl',
  padding = 'md',
  className = '',
  as: Component = 'div',
}: ContainerProps) => {
  const maxWidthClass = maxWidthClasses[maxWidth];
  const paddingClass = paddingClasses[padding];

  return (
    <Component
      className={`w-full mx-auto ${maxWidthClass} ${paddingClass} ${className}`}
      data-custom-cursor-mount
    >
      {children}
    </Component>
  );
};
