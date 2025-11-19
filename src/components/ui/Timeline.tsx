import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

interface TimelineProps {
  steps: {
    title: string;
    description: string;
  }[];
}

export function Timeline({ steps }: TimelineProps) {
  return (
    <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
      {steps.map((step, index) => (
        <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
          
          {/* Icon */}
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-accent-tertiary text-accent-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
             <span className="font-bold text-sm">{index + 1}</span>
          </div>
          
          {/* Content Card */}
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 bg-white border border-border-light rounded-xl shadow-sm">
            <div className="flex items-center justify-between space-x-2 mb-1">
              <h3 className="font-bold text-lg text-primary">{step.title}</h3>
            </div>
            <p className="text-secondary">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
