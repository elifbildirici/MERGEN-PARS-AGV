# MERGEN PARS – AGV Control Panel

## Proje Hakkında

MERGEN PARS, otonom taşıma robotlarının (AGV) durumlarını takip etmek ve manuel kontrol işlemlerini gerçekleştirmek amacıyla geliştirilmiş web tabanlı bir kontrol panelidir.

Uygulama, robotun çalışma durumunu, görev bilgilerini ve QR kodunu kullanıcıya gösterir. Ayrıca manuel kontrol modu üzerinden yön komutlarının gönderilmesini sağlar.

## Özellikler

- Robotun 8 farklı çalışma durumunun görüntülenmesi:
  - Bekleme (Idle)
  - Görev İşleniyor
  - Yüksüz Hareket
  - Yüklü Hareket
  - PLC Komutu Bekleniyor
  - Dönüş
  - Hata
  - Acil Stop
- Robot durumuna göre renk değiştiren durum paneli
- Görev alma ve bırakma noktalarının görüntülenmesi
- QR kod bilgisinin gösterilmesi
- Zaman bilgili mesaj geçmişi
- Manuel kontrol modu
- İleri, geri, sağ, sol ve dur komutları

## Kullanılan Teknolojiler

- HTML: Arayüzün yapısı
- CSS: Arayüz tasarımı ve görsel düzen
- JavaScript: Arayüz etkileşimleri ve WebSocket istemcisi
- Python: WebSocket sunucusu
- WebSocket: İki yönlü gerçek zamanlı veri iletişimi

## WebSocket İletişimi

Proje kapsamında Python sunucusu ile web arayüzü arasında WebSocket bağlantısı kurulmuştur.

Python sunucusu robotun durum bilgilerini belirli aralıklarla arayüze gönderir. Kullanıcı manuel kontrol butonlarına bastığında ise ilgili komut Python sunucusuna iletilir.

Bu sayede çift yönlü veri iletişimi gerçekleştirilmiştir.

## Kurulum ve Çalıştırma

### 1. Gerekli kütüphaneyi yükleyin

Terminalde proje klasörüne giderek şu komutu çalıştırın:

```bash
python -m pip install websockets
```

### 2. Python sunucusunu başlatın

```bash
python server.py
```

Sunucu `ws://localhost:8765` adresinde çalışır.

### 3. Web arayüzünü açın

VS Code üzerinden `index.html` dosyasını Live Server ile açın.

Tarayıcıda bağlantı durumu aktif olarak göründüğünde sistem hazırdır.

**Not:** Python sunucusu ve web arayüzü aynı anda çalışır durumda olmalıdır.

## Proje Yapısı

```text
MERGEN-PARS-AGV/
│
├── index.html
├── style.css
├── script.js
├── server.py
└── README.md
```

## Önemli Not

Bu proje eğitim ve simülasyon amacıyla geliştirilmiştir. Robot durumları örnek verilerle oluşturulmakta, manuel kontrol komutları Python sunucusuna iletilerek terminalde görüntülenmektedir. Gerçek bir AGV donanımına bağlantı bulunmamaktadır.
