import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils' // sınıf adlarını birleştiren yardımcı (shadcn ekledi)

const tones = {
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  danger: 'bg-red-50 text-red-700 border-red-200',
  info: 'bg-blue-50 text-blue-700 border-blue-200',
  neutral: 'bg-slate-100 text-slate-600 border-slate-200',
}

export default function StatusBadge({ tone = 'neutral', children }) {
  return (
    <Badge variant="outline" className={cn('font-medium', tones[tone])}>
      {children}
    </Badge>
  )
}