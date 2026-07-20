# Çalışan Kazanç Takip Programı

React + Tailwind CSS ile yapılmış basit bir çalışan takip uygulaması. Veriler localStorage'da saklanır.

## Özellikler

- Çalışan ekleme (ad, soyad, saatlik ücret, çalışma saati)
- Çalışan bilgilerini düzenleme ve silme
- Çalışana ekstra saat ekleme
- Kazancın anlık hesaplanması (saatlik ücret × çalışma saati)

![Uygulama Ekran Görüntüsü](src/screenshots/AppScreenshots.png)

## Kurulum

```bash
npm install
npm run dev
```

Ardından terminaldeki linki tarayıcıda aç.

## Proje Yapısı

```
src/
├── Components/   form, liste ve kart bileşenleri
├── Pages/        HomePage.jsx
└── App.jsx       state ve localStorage yönetimi
```
