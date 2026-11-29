import { Users, Siren, Video, LifeBuoy, CalendarClock, Download } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import PageHeader from '@/components/PageHeader'
import StatCard from '@/components/StatCard'
import StatusBadge from '@/components/StatusBadge'
import { contract, incidentTrend, liveTours, recentAlerts } from '@/data/overview'

export default function OverviewPage({ user }) {
  return (
    <div>
      <PageHeader
        title={`Hoş geldiniz, ${user.name.split(' ')[0]} ${user.hitap}`}
        description={`${user.company} · Operasyonel durumunuza genel bakış`}
      >
        <Button variant="outline">
          <Download className="size-4" />
          Aylık Rapor
        </Button>
      </PageHeader>

      {/* Özet kartları */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Aktif Personel" value="24" hint="Şu an sahada" icon={Users} tone="blue" />
        <StatCard title="Açık Alarm" value="3" hint="1 kritik" icon={Siren} tone="red" />
        <StatCard title="Cihazlar Çevrimiçi" value="%97,4" hint="152 cihazdan 148'i" icon={Video} tone="green" />
        <StatCard title="Açık Talepler" value="5" hint="2 tanesi SLA riskinde" icon={LifeBuoy} tone="amber" />
      </div>

      {/* Grafik + Sözleşme */}
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Aylık Olay Trendi</CardTitle>
            <CardDescription>Son 6 ayda kaydedilen olay sayısı</CardDescription>
          </CardHeader>
          <CardContent>
            {/* ResponsiveContainer'ın çalışması için üst elemanın yüksekliği belli olmalı */}
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={incidentTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e3e7ee" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
                  <YAxis tickLine={false} axisLine={false} fontSize={12} width={30} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="olay"
                    name="Olay"
                    stroke="#2563eb"
                    strokeWidth={2}
                    fill="#2563eb"
                    fillOpacity={0.12}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarClock className="size-4 text-gold" />
              Sözleşme Süresi
            </CardTitle>
            <CardDescription>{contract.name}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-semibold tabular-nums">{contract.daysLeft}</p>
            <p className="text-sm text-muted-foreground">gün kaldı</p>
            <Progress value={contract.elapsedPercent} className="mt-6" />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>%{contract.elapsedPercent} tamamlandı</span>
              <span>Bitiş: {contract.endDate}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Devriye + Alarmlar */}
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Canlı Devriye Durumu</CardTitle>
            <CardDescription>Bugünkü devriye turlarının ilerlemesi</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {liveTours.map((tour) => (
              <div key={tour.site}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium">{tour.site}</span>
                  <span className="text-muted-foreground">
                    {tour.guard} · {tour.done}/{tour.total}
                  </span>
                </div>
                <Progress value={(tour.done / tour.total) * 100} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Son Uyarılar</CardTitle>
            <CardDescription>Dikkat gerektiren son gelişmeler</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Saat</TableHead>
                  <TableHead>Olay</TableHead>
                  <TableHead>Seviye</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentAlerts.map((alert) => (
                  <TableRow key={alert.time + alert.title}>
                    <TableCell className="tabular-nums text-muted-foreground">
                      {alert.time}
                    </TableCell>
                    <TableCell>
                      <p className="font-medium">{alert.title}</p>
                      <p className="text-xs text-muted-foreground">{alert.site}</p>
                    </TableCell>
                    <TableCell>
                      <StatusBadge tone={alert.tone}>{alert.level}</StatusBadge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}