import { useState } from 'react'

function CalisanEkleFormu({ calisanEkle }) {
  const [ad, setAd] = useState('')
  const [soyad, setSoyad] = useState('')
  const [saatlikUcret, setSaatlikUcret] = useState('')
  const [calismaSaati, setCalismaSaati] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (ad.trim() === '' || soyad.trim() === '' || !saatlikUcret) {
      alert('Lütfen ad, soyad ve saatlik ücret alanlarını doldurun.')
      return
    }

    calisanEkle({
      ad,
      soyad,
      saatlikUcret: Number(saatlikUcret),
      calismaSaati: calismaSaati ? Number(calismaSaati) : 0,
    })

    setAd('')
    setSoyad('')
    setSaatlikUcret('')
    setCalismaSaati('')
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-5">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Yeni Çalışan Ekle</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <input
          type="text"
          placeholder="Ad"
          value={ad}
          onChange={(e) => setAd(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2"
        />
        <input
          type="text"
          placeholder="Soyad"
          value={soyad}
          onChange={(e) => setSoyad(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2"
        />
        <input
          type="number"
          placeholder="Saatlik Ücret (₺)"
          value={saatlikUcret}
          onChange={(e) => setSaatlikUcret(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2"
          min="0"
        />
        <input
          type="number"
          placeholder="Çalışma Saati (opsiyonel)"
          value={calismaSaati}
          onChange={(e) => setCalismaSaati(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2"
          min="0"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded"
      >
        Çalışan Ekle
      </button>
    </form>
  )
}

export default CalisanEkleFormu
