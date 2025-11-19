import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-2xl border border-border-light bg-surface text-primary shadow-sm',
        'transition-all duration-300',
        className
      )}
      {...props}
    />
  )
);
Card.displayName = 'Card';

export { Card };
