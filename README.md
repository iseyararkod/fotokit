# Fotokit

Fotoğrafını istenen boyuta getiren, tarayıcıda çalışan küçük bir site.

**Kullan:** https://iseyararkod.github.io/fotokit/

e-Devlet'e fotoğraf yüklerken "dosya boyutu çok büyük" hatasıyla uğraşmaktan bıktım, onun için yaptım. Sonra vesikalık kırpma, kimlikteki TC'yi kapatma derken büyüdü.

Fotoğrafın hiçbir sunucuya gitmez, her şey kendi telefonunda ya da bilgisayarında olur.

<p align="center">
  <img src="docs/ekran-ana.png" width="230" alt="Ana ekran">
  <img src="docs/ekran-kirp.png" width="230" alt="Vesikalık kırpma">
  <img src="docs/ekran-tc.png" width="230" alt="TC no kapatma">
</p>

## Nasıl kullanılır

**47 saniyelik anlatım videosu** (izlemek için resme dokun):

<a href="https://iseyararkod.github.io/fotokit/docs/tutorial.mp4"><img src="docs/video-kapak.jpg" width="220" alt="Anlatım videosunu izle"></a>

Adım adım, resimli anlatım: **[NASIL_KULLANILIR.md](NASIL_KULLANILIR.md)**

Kısaca:

1. Siteyi aç, **"Ne için hazırlıyoruz?"** kısmından birini seç (ör. e-Devlet).
2. Fotoğrafı seç ya da sürükle. Düzenleme ekranı kendiliğinden açılır.
3. İstersen kırp, döndür, bir yerini kapat. **Uygula**'ya bas.
4. **İndir**. Birden fazla fotoğraf varsa **ZIP** ya da **PDF** olarak tek seferde al.

## Neler var

- **Boyut sınırına göre küçültme:** "En fazla 200 KB" de, gerisini o halleder.
- **Hazır ayarlar:** e-Devlet / başvuru, e-posta, WhatsApp, Instagram, web sitesi.
- **Vesikalık kırpma:** 4,5×6, biyometrik 5×6, kare, 4:5 ya da serbest.
- **Döndürme** ve **2, 3, 4 kat büyütme** (kırpmadan).
- **Kapatma:** Bir yeri siyahla kapat ya da bulanıklaştır. Kutuya dokunup silebilir, taşıyabilirsin.
- **Otomatik bulma:** Yüzler (arkası dönük insanların kafası da), araç plakaları, TC kimlik no.
- **Filigran:** Fotoğrafın üstüne "Sadece X başvurusu içindir" gibi yazı bas.
- **PDF yapma:** Kimliğin ön ve arka yüzü tek sayfada.
- **Toplu işlem:** Hepsini ZIP olarak indir.
- **Gizlilik:** Konum, telefon modeli gibi gizli bilgiler (EXIF) çıktıdan silinir.
- **Koyu tema.**
- **Telefona uygulama olarak kurulur**, internetsiz de çalışır.

## Telefona kurmak

- **Android (Chrome):** Siteyi aç, sağ üstteki **Uygulamayı yükle**'ye bas.
- **iPhone (Safari):** Siteyi aç, alttaki **Paylaş** düğmesine dokun, **Ana Ekrana Ekle**'yi seç.

Kurduktan sonra ana ekranda simgesi olur, uygulama gibi açılır.

## Kendi bilgisayarında çalıştırmak

Tek dosyalık bir site. Kurulacak bir şey yok.

```
git clone https://github.com/iseyararkod/fotokit.git
cd fotokit
python -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` aç. (`index.html`'ye çift tıklamak da olur ama o zaman uygulama olarak kurma ve otomatik yüz bulma çalışmaz.)

## Nasıl çalışıyor

- Küçültme: Fotoğraf tarayıcının kendi `canvas`'ında yeniden çiziliyor, istenen KB'a inene kadar kalite ikili aramayla ayarlanıyor. Yetmezse boyut adım adım küçültülüyor.
- Yüz ve insan bulma: Google MediaPipe (BlazeFace + EfficientDet-Lite0). Küçük yüzler için fotoğraf parça parça taranıyor.
- Plaka ve TC: Tesseract.js ile yazı okunuyor. Plaka için önce araç bulunup altı büyütülerek okunuyor.
- PDF ve ZIP dosyaları hiçbir kütüphane olmadan, sayfanın içinde oluşturuluyor.

Modeller ilk kullanımda indirilir. Fotoğrafın yine cihazından çıkmaz.

## Yasal

> **Kâr amacı gütmeyen, kişisel bir hobi projesi. e-Devlet, Türkiye Cumhuriyeti kurumları veya başka bir şirketle hiçbir bağlantısı yoktur.**

- Fotoğrafların hiçbir sunucuya gönderilmez, hiçbir kişisel veri toplanmaz (KVKK). Çerez, analiz, reklam yok.
- Belgede sahtecilik suçtur; araç bilgileri gizlemek içindir, değiştirmek için değil.
- Otomatik kapatma bir yardımcıdır, **her zaman doğru çalışmaz.** Göndermeden önce sonucu kendin kontrol et. Kaçan bir bilgiden geliştirici sorumlu tutulamaz.
- Başvurunun kurallarını (boyut, vesikalık ölçüsü vb.) ilgili kurumdan kontrol et.
- Sadece hakkına sahip olduğun fotoğrafları kullan.
- Yazılım "olduğu gibi" sunulur, hiçbir garanti verilmez.

Ayrıntılar: [YASAL_UYARI.md](YASAL_UYARI.md) · Lisans: [MIT](LICENSE)

Bir hata görürsen ya da fikrin varsa issue aç.
