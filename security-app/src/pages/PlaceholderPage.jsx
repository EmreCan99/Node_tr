import { Hammer } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import PageHeader from '@/components/PageHeader'

export default function PlaceholderPage({ title, description }) {
  return (
    <div>
      <PageHeader title={title} description={description} />
      <Card>
        <CardContent className="flex flex-col items-center py-16 text-center">
          <div className="mb-4 rounded-full bg-muted p-4">
            <Hammer className="size-6 text-muted-foreground" />
          </div>
          <p className="font-medium">Bu modül yapım aşamasında</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Sıradaki adımlarda bu sayfanın içeriğini birlikte oluşturacağız.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}