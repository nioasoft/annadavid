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
    <Card className={cn(
      'flex flex-col items-start gap-6 p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 h-full rounded-2xl',
      className
    )}>
      <div className="p-4 rounded-xl bg-accent-tertiary text-accent-primary transition-transform duration-300 group-hover:scale-110">
        <Icon className="w-8 h-8" />
      </div>
      <div className="space-y-3">
        <h3 className="font-bold text-xl leading-tight">{title}</h3>
        <p className="text-secondary leading-relaxed text-base">{description}</p>
      </div>
    </Card>
  );
}
