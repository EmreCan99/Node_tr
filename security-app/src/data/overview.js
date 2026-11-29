// Sözleşme tarihleri. Hesaplamayı modül seviyesinde yapıyoruz.
const start = new Date('2025-04-01')
const end = new Date('2027-03-31')
const now = new Date()

export const contract = {
  name: 'Entegre Güvenlik Hizmet Sözleşmesi',
  endDate: '31 Mart 2027',
  daysLeft: Math.max(0, Math.ceil((end - now) / 86400000)),
  elapsedPercent: Math.min(
    100,
    Math.round(((now - start) / (end - start)) * 100),
  ),
}

export const incidentTrend = [
  { month: 'Haz', olay: 14 },
  { month: 'Tem', olay: 19 },
  { month: 'Ağu', olay: 11 },
  { month: 'Eyl', olay: 16 },
  { month: 'Eki', olay: 9 },
  { month: 'Kas', olay: 7 },
]

export const liveTours = [
  { site: 'Merkez Depo', guard: 'Ahmet K.', done: 6, total: 8 },
  { site: 'Kuzey Kapı', guard: 'Selin A.', done: 4, total: 6 },
  { site: 'Otopark', guard: 'Hasan T.', done: 7, total: 8 },
  { site: 'Ofis Binası', guard: 'Burak Y.', done: 2, total: 6 },
]

export const recentAlerts = [
  { time: '14:32', title: 'Kamera bağlantısı koptu (CAM-17)', site: 'Merkez Depo', level: 'Kritik', tone: 'danger' },
  { time: '13:05', title: 'Devriye noktası atlandı (Nokta 4)', site: 'Kuzey Kapı', level: 'Uyarı', tone: 'warning' },
  { time: '11:48', title: 'Yetkisiz geçiş denemesi', site: 'Ofis Binası', level: 'Kritik', tone: 'danger' },
  { time: '09:20', title: 'Yangın dedektörü bakım zamanı', site: 'Otopark', level: 'Bilgi', tone: 'info' },
]