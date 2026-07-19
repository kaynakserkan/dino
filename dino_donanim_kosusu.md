# Dino: Donanım Peşinde - Chrome Dinozor Tarzı Oyun Tasarım Belgesi

Bu doküman, Bilişim Teknolojileri ve Yazılım dersi donanım birimleri kazanımlarına yönelik hazırlanmış "Dino: Donanım Peşinde" oyununun, popüler **Chrome Dinozor (T-Rex Runner) oyunu** mekaniklerine uyarlanmış tasarım ana hatlarını içerir. 

Claude Code ile "vibe coding" yaparken sistem mimarisi bu retro, hızlı ve minimalist mantık çerçevesinde kurulmalıdır.

## 1. Proje Özeti ve Chrome Dinozor Teması
Oyun, Google Chrome'un internetsiz kalındığında ortaya çıkan efsanevi dinozor oyununun akıcı, tek eksenli ve minimalist yapısını taşır. Temel fark, sadece engellerden kaçma refleksine **"eğitsel kelime avı"** mekaniğinin şık bir şekilde entegre edilmiş olmasıdır.

* **Karakter:** Dino (Piksel art / 8-bit görünümlü, koşan klasik bir T-Rex dinozor).
* **Atmosfer:** Tıpkı orijinal Dino oyunundaki gibi sade bir Canvas. Detaylı çizimler yerine silüetler ve tek renk tonlamaları hakimdir. Oyun uzadıkça gece-gündüz (arka plan renklerinin tersine dönmesi) geçişleri yaşanır.
* **Hız ve Kaydırma (Scrolling):** Kamera sabit, zemin ve nesneler sağdan sola akar. Zaman geçtikçe oyunun hızı parabolik olarak artar.

## 2. Oynanış ve Kontroller (Retro Stil)
Ortaokul öğrencilerinin kolayca adapte olabileceği, tamamen zamanlama ve reflekse dayalı iki tuşlu bir kontrol mekanizması vardır:

* **Zıplama (Boşluk / Yukarı Ok):** Yerdeki engellerin üstünden atlamak veya havada asılı olan **doğru harfleri** toplamak için kullanılır. Tuşa ne kadar uzun basılırsa, Dino o kadar yükseğe sıçrar (Değişken zıplama yüksekliği).
* **Eğilme (Aşağı Ok):** Karakter koşarken kafasını eğer ve hitbox'ı (çarpışma alanı) yere yaklaşarak küçülür. Tepeden gelen engellerin altından geçmek veya havada asılı duran **yanlış/tuzak harflere çarpmamak** için kullanılır.

## 3. Eğitsel Mekanikler: Kelime ve Engel Entegrasyonu
Klasik Dino oyununda sadece skor artarken, burada temel hedef üstte yazan donanım tanımının cevabını harf harf tamamlamaktır.

* **Soru Paneli:** Ekranın üst kısmında donanım sorusu ve harf sayısı kadar `_ _ _ _ _ _` boşlukları yer alır.
* **Engeller (Kaktüs ve Uçan Pterodaktil Yerine):** 
    * *Yerde:* Bozuk RAM'ler, dolanmış kablolar, ısınmış işlemciler. (Zıplayarak aşılır).
    * *Havada:* Kanatlı bilgisayar virüsleri (Trojan vb.). (Eğilerek altından geçilir).
* **Harf Sistemi (Toplanabilir Nesneler):**
    * Harfler, engellerin hemen üzerinde, arasında veya zıplanması gereken bir yörüngede havada süzülür.
    * **Doğru Harfler:** Sorunun cevabında olan eksik harflerdir. Toplandığında olumlu bir retro ses ("ding") duyulur, üstteki boşluk dolar ve 100 bonus puan kazanılır.
    * **Yanlış Harfler:** Kelimede olmayan veya önceden alınmış harflerdir. Oyuncu bu harfleri tıpkı bir virüs engeliymiş gibi **görmezden gelmeli veya altından/üstünden geçerek kaçmalıdır.**
* **Tolerans ve Can Sistemi:** Klasik Chrome Dino oyunu tek hatada bitse de, eğitim psikolojisi gereği öğrencilerin motivasyonunu korumak adına Dino **3 Can** ile başlar. Bir engele veya yanlış harfe çarptığında retro bir "bızzt" hata sesi çıkar, Dino 1 saniyeliğine yanıp söner (hayalet moda girer) ve 1 canı eksilerek oyun durmadan akmaya devam eder.
* **Kelime Tamamlama Anı:** Tüm harfler toplandığında, Chrome Dino'nun yüzlük barajı geçmesindeki klasik bildirim sesi çalar, oyun anlık duraklayıp donanımın bilgi kartını gösterir.

## 4. Görsel ve İşitsel Tasarım (Vibe Coding Notları)
* **Grafikler:** Harici resim kullanmaktan kaçınılmalıdır. HTML5 Canvas üzerinde `fillRect` ile oluşturulmuş pikselli yapılar veya basit vektörel hatlar (`lineTo`) tercih edilmelidir. Harfler 8-bit tarzı, kalın ve okunaklı fontlarla (örn. "Courier New" veya "Press Start 2P" web fontu) çizilmelidir.
* **Sesler:** Web Audio API ile üretilmiş saf sentetik sesler. (Zıplama için kısa osilatör kayması, puan alma için tiz bir frekans çanı).
* **Skor:** Sağ üst köşede "00000" formatında sürekli dönen bir sayaç. Hızlandıkça puan artışı da hızlanır.

## 5. Rastgele Nesne Üretim Algoritması (Spawner)
Claude Code'a verilecek temel yönerge şu algoritmayı kapsamalıdır:
1. Sağdan sola doğru belirli aralıklarla (frame veya zaman bazlı) nesne grubu üret.
2. Üretilen grubun %50'si engel (yer/hava), %50'si harf (doğru/yanlış) olsun.
3. Harf üretilecekse; oyuncunun ihtiyacı olan doğru harfi %60 ağırlıkla, yanlış (tuzak) harfi %40 ağırlıkla oluştur.
4. Nesnelerin üst üste binmesini önlemek için, bir engel ve harf aynı x koordinatında çıkıyorsa harfi tam engelin üstünden zıplarken alınabilecek bir yörüngeye (y koordinatına) konumlandır.
