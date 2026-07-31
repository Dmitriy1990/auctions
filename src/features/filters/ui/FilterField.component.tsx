import type { PropsWithChildren } from 'react';

import { cn } from '@/shared/lib/utils';

interface Props extends PropsWithChildren {
  label: string;
  className?: string;
}

export function FilterFieldComponent({ label, className, children }: Props) {
  return (
    <div className={cn(className)}>
      <label className="mb-1 block text-xs text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}
