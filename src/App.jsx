import { useEffect, useState } from 'react'
import HomePage from './Pages/HomePage.jsx'

const LOCAL_STORAGE_KEY = 'calisanlar'

function App() {
  const [calisanlar, setCalisanlar] = useState(() => {
    const kayitliVeri = localStorage.getItem(LOCAL_STORAGE_KEY)
    return kayitliVeri ? JSON.parse(kayitliVeri) : []
  })

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(calisanlar))
  }, [calisanlar])

  function calisanEkle(yeniCalisan) {
    const calisanNesnesi = {
      id: Date.now(),
      ad: yeniCalisan.ad,
      soyad: yeniCalisan.soyad,
      saatlikUcret: yeniCalisan.saatlikUcret,
      calismaSaati: yeniCalisan.calismaSaati || 0,
    }
    setCalisanlar([...calisanlar, calisanNesnesi])
  }

  function calisanSil(id) {
    setCalisanlar(calisanlar.filter((calisan) => calisan.id !== id))
  }

  function calisanGuncelle(id, guncelBilgiler) {
    setCalisanlar(
      calisanlar.map((calisan) =>
        calisan.id === id ? { ...calisan, ...guncelBilgiler } : calisan
      )
    )
  }

  function saatEkle(id, eklenecekSaat) {
    setCalisanlar(
      calisanlar.map((calisan) =>
        calisan.id === id
          ? { ...calisan, calismaSaati: calisan.calismaSaati + eklenecekSaat }
          : calisan
      )
    )
  }

  return (
    <HomePage
      calisanlar={calisanlar}
      calisanEkle={calisanEkle}
      calisanSil={calisanSil}
      calisanGuncelle={calisanGuncelle}
      saatEkle={saatEkle}
    />
  )
}

export default App
