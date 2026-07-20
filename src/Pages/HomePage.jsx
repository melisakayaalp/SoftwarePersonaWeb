import CalisanEkleFormu from '../Components/CalisanEkleFormu.jsx'
import CalisanListesi from '../Components/CalisanListesi.jsx'

function HomePage({ calisanlar, calisanEkle, calisanSil, calisanGuncelle, saatEkle }) {
  
  const toplamKazanc = calisanlar.reduce(
    (toplam, calisan) => toplam + calisan.saatlikUcret * calisan.calismaSaati,
    0
  )

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Çalışan Kazanç Takip Programı
        </h1>

        <CalisanEkleFormu calisanEkle={calisanEkle} />

        <div className="bg-white rounded-lg shadow p-4 mt-6 mb-4 flex justify-between items-center">
          <span className="text-gray-600">Toplam Çalışan Sayısı: {calisanlar.length}</span>
          <span className="text-lg font-semibold text-green-700">
            Toplam Kazanç: {toplamKazanc.toFixed(2)} ₺
          </span>
        </div>

        <CalisanListesi
          calisanlar={calisanlar}
          calisanSil={calisanSil}
          calisanGuncelle={calisanGuncelle}
          saatEkle={saatEkle}
        />
      </div>
    </div>
  )
}

export default HomePage
