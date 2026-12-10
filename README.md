# DolapAI

Akıllı kiler, AI fotoğraf tarama ve kalori asistanı. Fotoğraftan kiler malzemelerini tanıyın, Türk mutfağı tariflerini keşfedin ve günlük kalori/su takibini yapın.

Fotoğraf taraması Vercel `/api/scan-fridge` fonksiyonundan Google Gemini Vision'a gönderilir. Vercel proje ayarlarında `GEMINI_API_KEY` ortam değişkenini tanımlayın; anahtar tarayıcıya gönderilmez.

## Geliştirme

```sh
npm install
npm run dev
```

Üretim derlemesini doğrulamak için `npm run build` komutunu çalıştırın. PWA manifesti ve çevrimdışı servis çalışanı `public/` altında; simge ayarları `public/icons/` altındadır.