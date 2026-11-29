const replies = [
  {
    keywords: ['cihaz', 'kamera', 'çevrimdışı'],
    text: 'Şu anda 1 kamera (CAM-17) çevrimdışı görünüyor. Merkez Depo girişindeki cihaz için bakım talebi açmamı ister misiniz?',
  },
  {
    keywords: ['olay', 'incident', 'özet'],
    text: 'Bu ay 7 olay kaydedildi. Bu, geçen aya göre %22 düşüş demek. Kritik olayların çoğu Merkez Depo kaynaklı.',
  },
  {
    keywords: ['sözleşme', 'fatura'],
    text: 'Sözleşmenizin bitişine yaklaşık 4 ay kaldı. Yenileme görüşmesi için Sözleşme modülünden talep oluşturabilirsiniz.',
  },
]

const fallback =
  'Bu bir demo asistanıdır. Gerçek yapay zekâ entegrasyonu daha sonra eklenecek. Şimdilik "cihaz", "olay" veya "sözleşme" yazmayı deneyebilirsiniz.'

export async function sendMessage(text) {
  // Gerçek bir API çağrısını taklit etmek için yapay gecikme
  await new Promise((resolve) => setTimeout(resolve, 1200))

  const lower = text.toLowerCase()
  const match = replies.find((r) => r.keywords.some((k) => lower.includes(k)))
  return match ? match.text : fallback
}