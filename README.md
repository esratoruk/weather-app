#  Hava Durumu Uygulaması

Modern, responsive ve kullanıcı dostu bir hava durumu uygulaması. React + TypeScript + Vite + Tailwind CSS ile geliştirilmiştir.

##  Özellikler

-  **Gerçek Zamanlı Hava Durumu**: OpenWeatherMap API ile güncel hava durumu bilgisi
-  **Dark Mode**: Karanlık ve aydınlık tema desteği
-  **Responsive Tasarım**: Mobil, tablet ve masaüstü uyumlu
-  **Dinamik Renkler**: Hava durumuna göre otomatik arka plan renkleri
-  **Otomatik Tamamlama**: Şehir arama önerileri
-  **Son Aramalar**: Hızlı erişim için arama geçmişi
-  **Hızlı ve Optimize**: Vite ile süper hızlı performans
-  **Modern Animasyonlar**: Smooth fade-in ve fade-up efektleri

##  Hızlı Başlangıç

### Gereksinimler

- Node.js 20.19+ veya 22.12+
- npm veya yarn

### Kurulum

1. Projeyi klonlayın:
```bash
git clone https://github.com/kullaniciadi/weather-app.git
cd weather-app
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. `.env` dosyası oluşturun:
```bash
cp .env.example .env
```

4. `.env` dosyasına OpenWeatherMap API key'inizi ekleyin:
```env
VITE_WEATHER_API_BASE=https://api.openweathermap.org/data/2.5
VITE_WEATHER_API_KEY=your_api_key_here
```

5. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

6. Tarayıcınızda http://localhost:5173 adresine gidin.

### API Key Alma

1. [OpenWeatherMap](https://openweathermap.org/api) adresine gidin
2. Ücretsiz hesap oluşturun
3. API Keys bölümünden key'inizi kopyalayın
4. `.env` dosyasına ekleyin

##  Build

```bash
npm run build
```

Build dosyaları `dist` klasörüne oluşturulacaktır.

##  Teknolojiler

- **React 19**: UI kütüphanesi
- **TypeScript**: Tip güvenliği
- **Vite**: Build tool ve dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client
- **OpenWeatherMap API**: Hava durumu verisi

##  Ekran Görüntüleri

![Light Mode](screenshots/light.png)
![Dark Mode](screenshots/dark.png)

##  Kullanım

1. Şehir adı girin veya otomatik önerilerden seçin
2. "Ara" butonuna tıklayın veya Enter'a basın
3. Hava durumu bilgileri otomatik olarak gösterilir
4. Sağ üstteki ☀️/🌙 butonuna tıklayarak dark mode'u açıp kapatın

## 🔧 Geliştirme

```bash
# Dev server
npm run dev

# Build
npm run build

# Preview
npm run preview

# Lint
npm run lint
```

## Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## Katkıda Bulunma

Pull request'ler hoşgeldiniz! Büyük değişiklikler için lütfen önce hangi konuyu değiştirmek istediğinizi tartışmak için bir issue açın.

## İletişim

Sorularınız için issue açabilirsiniz.

---

Made with using React + Vite
