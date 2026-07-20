import { useState } from 'react'

function CalisanKarti({ calisan, calisanSil, calisanGuncelle, saatEkle }) {
  const [duzenlemeModu, setDuzenlemeModu] = useState(false)
  const [ad, setAd] = useState(calisan.ad)
  const [soyad, setSoyad] = useState(calisan.soyad)
  const [saatlikUcret, setSaatlikUcret] = useState(calisan.saatlikUcret)

  const [eklenecekSaat, setEklenecekSaat] = useState('')

  const kazanc = calisan.saatlikUcret * calisan.calismaSaati

  function handleKaydet() {
    if (!ad || !soyad || !saatlikUcret) {
      alert('Ad, soyad ve saatlik ücret boş bırakılamaz.')
      return
    }

    calisanGuncelle(calisan.id, {
      ad: ad,
      soyad: soyad,
      saatlikUcret: Number(saatlikUcret),
    })
    setDuzenlemeModu(false)
  }

  function iptalEt() {
    setAd(calisan.ad)
    setSoyad(calisan.soyad)
    setSaatlikUcret(calisan.saatlikUcret)
    setDuzenlemeModu(false)
  }

  function handleSaatEkle() {
    if (!eklenecekSaat || Number(eklenecekSaat) <= 0) {
      alert('Geçerli bir saat girin.')
      return
    }
    saatEkle(calisan.id, Number(eklenecekSaat))
    setEklenecekSaat('')
  }

  if (duzenlemeModu) {
    return (
      <div className="bg-white rounded-lg shadow p-4 border border-blue-300">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
          <input
            type="text"
            value={ad}
            onChange={(e) => setAd(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2"
          />
          <input
            type="text"
            value={soyad}
            onChange={(e) => setSoyad(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2"
          />
          <input
            type="number"
            value={saatlikUcret}
            onChange={(e) => setSaatlikUcret(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2"
            min="0"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleKaydet}
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded text-sm"
          >
            Kaydet
          </button>
          <button
            onClick={iptalEt}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-3 py-1.5 rounded text-sm"
          >
            Vazgeç
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <p className="font-semibold text-gray-800">
            {calisan.ad} {calisan.soyad}
          </p>
          <p className="text-sm text-gray-500">
            Saatlik Ücret: {calisan.saatlikUcret} ₺ &middot; Çalışma Saati: {calisan.calismaSaati}
          </p>
          <p className="text-sm font-medium text-green-700">Kazanç: {kazanc.toFixed(2)} ₺</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setDuzenlemeModu(true)}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1.5 rounded text-sm"
          >
            Düzenle
          </button>
          <button
            onClick={() => calisanSil(calisan.id)}
            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded text-sm"
          >
            Sil
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
        <input
          type="number"
          placeholder="Saat gir"
          value={eklenecekSaat}
          onChange={(e) => setEklenecekSaat(e.target.value)}
          className="border border-gray-300 rounded px-3 py-1.5 w-32 text-sm"
          min="0"
        />
        <button
          onClick={handleSaatEkle}
          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm"
        >
          Çalışma Saati Ekle
        </button>
      </div>
    </div>
  )
}

export default CalisanKarti
