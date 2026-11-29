import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const iconTones = {
  blue: 'bg-blue-50 text-blue-600',
  green: 'bg-emerald-50 text-emerald-600',
  red: 'bg-red-50 text-red-600',
  amber: 'bg-amber-50 text-amber-600',
}

export default function StatCard({ title, value, hint, icon: Icon, tone = 'blue' }) {
  return (
    <Card>
      <CardContent className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-1 text-3xl font-semibold tabular-nums">{value}</p>
          <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
        </div>
        <div className={cn('rounded-lg p-2.5', iconTones[tone])}>
          <Icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  )
}