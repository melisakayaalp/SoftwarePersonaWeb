import CalisanKarti from './CalisanKarti.jsx'

function CalisanListesi({ calisanlar, calisanSil, calisanGuncelle, saatEkle }) {
  if (calisanlar.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
        Henüz eklenmiş bir çalışan yok.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {calisanlar.map((calisan) => (
        <CalisanKarti
          key={calisan.id}
          calisan={calisan}
          calisanSil={calisanSil}
          calisanGuncelle={calisanGuncelle}
          saatEkle={saatEkle}
        />
      ))}
    </div>
  )
}

export default CalisanListesi
