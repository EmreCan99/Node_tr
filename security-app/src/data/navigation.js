import {
  LayoutDashboard,
  Users,
  ShieldAlert,
  Video,
  Truck,
  FileText,
  LifeBuoy,
} from 'lucide-react'

export const navGroups = [
  {
    label: 'Operasyon',
    items: [
      { id: 'overview', title: 'Genel Bakış', icon: LayoutDashboard },
      { id: 'guard-tour', title: 'Fiziki Güvenlik ve Devriye', icon: Users,
        description: 'Vardiya çizelgeleri, personel durumu ve QR/NFC devriye kayıtları.' },
      { id: 'risk', title: 'Risk ve Olay İzleme', icon: ShieldAlert,
        description: 'Tesis risk haritası, olay raporları ve geçmiş vaka kayıtları.' },
    ],
  },
  {
    label: 'Sistemler',
    items: [
      { id: 'electronic', title: 'Elektronik Güvenlik', icon: Video,
        description: 'Kamera, alarm, yangın ve geçiş kontrol sistemlerinin durumu.' },
      { id: 'logistics', title: 'Lojistik ve Envanter', icon: Truck,
        description: 'Sevkiyat takibi, donanım seri numarası ve garanti kayıtları.' },
    ],
  },
  {
    label: 'Yönetim',
    items: [
      { id: 'contracts', title: 'Sözleşme ve Faturalama', icon: FileText,
        description: 'Sözleşmeler, 5188 sayılı Kanun uyum belgeleri ve faturalar.' },
      { id: 'support', title: 'Destek Merkezi', icon: LifeBuoy,
        description: 'Talep oluşturma, acil durum bildirimi ve çözüm takibi.' },
    ],
  },
]

// Tüm öğeleri tek bir listeye çevirir (başlık bulmak için kullanacağız)
export const navItems = navGroups.flatMap((group) => group.items)

console.log("*** log ***", navItems);