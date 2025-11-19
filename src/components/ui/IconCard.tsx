import { Card } from './Card';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface IconCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

export function IconCard({ icon: Icon, title, description, className }: IconCardProps) {
  return (
    <Card className={cn('flex flex-col items-start gap-4 transition-shadow hover:shadow-md h-full', className)}>
      <div className="p-3 rounded-lg bg-accent-tertiary text-accent-primary">
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <h3 className="font-bold text-lg mb-2">{title}</h3>
        <p className="text-secondary leading-relaxed">{description}</p>
      </div>
    </Card>
  );
}
