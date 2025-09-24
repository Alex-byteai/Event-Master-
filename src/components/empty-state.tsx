import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <Card className={cn("flex flex-1 items-center justify-center rounded-lg border-2 border-dashed shadow-none", className)}>
        <CardContent className="w-full text-center p-6">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-secondary/50">
                <Icon className="h-10 w-10 text-secondary-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-2 mb-4 text-sm text-muted-foreground">{description}</p>
            {action}
        </CardContent>
    </Card>
  );
}
