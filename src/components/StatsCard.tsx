import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  variant?: 'default' | 'success' | 'warning' | 'destructive';
  onClick?: () => void;
}

export function StatsCard({ title, value, icon: Icon, variant = 'default', onClick }: StatsCardProps) {
  const variantClasses = {
    default: 'text-white',
    success: 'text-white',
    warning: 'text-white',
    destructive: 'text-white',
  };

  return (
    <Card 
      className={`p-4 cursor-pointer transition-all hover:scale-105 ${variantClasses[variant]}`}
      onClick={onClick}
      style={{ backgroundColor: '#205862', boxShadow: 'var(--shadow-card)' }}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm opacity-90 font-medium mb-1">{title}</p>
          <p className="text-3xl font-bold">{value}</p>
        </div>
        <div className="ml-4">
          <Icon className="h-10 w-10 opacity-80" />
        </div>
      </div>
    </Card>
  );
}
