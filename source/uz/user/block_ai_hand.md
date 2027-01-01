---
layout: page
title: SI bloklari > Qölni taniş
date: 2023-11-29 18:12:00
type: userGuide
category: "블록"
order: 30
---

![hand](images/card/hand.png)

Kameradan olingan tasvir (video) orqali odam qölini taniydigan bloklar.  
Sun’iy intellekt qöl qismlarining joylaşuvi va imo-işoralarni qanday tanişini oson sinab köriş mumkin!
+ Bu bloklar uçun albatta kamera kerak. Kompyuterda kamera bölmasa, alohida veb-kamera ulang.  
※ Kameradan olingan video <span style="color:red">**heç qaçon serverda saqlanmaydi va taşqariga uzatilmaydi.**</span>
+ Taniş sizning kompyuteringizda bajariladi, şuning uçun internetga ulanmasdan ham işlatiş mumkin. Taniş birinçi marta boşlanganda biroz vaqt ketişi mumkin.
+ Kamera ulangan bölsa-yu, blok işlamasa yoki video körinmasa, kompyuterning maxfiylik sozlamalarida kameradan foydalanişga ruxsat berilganini hamda kamera boşqa dasturda band emasligini tekşiring.

Qölni taniş bloklari taniydigan qöl qismlari quyidagiça.
  + `boş barmoği`, 
    + `uçi`, `birinçi böğini`
  + `körsatkiç barmoği`, 
    + `uçi`, `birinçi böğini`, `ikkinçi böğini`
  + `örta barmoği`, 
    + `uçi`, `birinçi böğini`, `ikkinçi böğini`
  + `nomsiz barmoği`, 
    + `uçi`, `birinçi böğini`, `ikkinçi böğini`
  + `jimjildoq barmoği`, 
    + `uçi`, `birinçi böğini`, `ikkinçi böğini`
  + `bilak`



## 1. Video ekranni `[körsatiş]`

![block-ai-video](images/block-ai-video-01.png)

Kamera olayotgan tasvirni (bundan keyin «video ekran» deb ataymiz) bajariliş ekranida körsatadi yoki yaşiradi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, körsatiş yoki yaşirişni tanlaş mumkin.


## 2. `[1]` kamerani tanlaş

![block-ai-video](images/block-ai-video-02.png)

Video ekran uçun tasvir oladigan kamerani tanlangan kameraga almaştiradi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bossangiz, qurilmaga ulangan kameralar röyxati çiqadi, ulardan birini tanlaş mumkin.



## 3. Kameraga ulanganmi?

![block-ai-video](images/block-ai-video-03.png)

Qurilmaga kamera ulangan bölsa rost, aks holda yolğon qiymat beradigan blok.



## 4. Video ekranni `[gorizontal]` ga ögiriş

![block-ai-video](images/block-ai-video-04.png)

Video ekranni bajariliş ekranida gorizontal (çapdan öngga) yoki vertikal (tepadan pastga) ağdaradi.

Odatda tasvir közgudagidek gorizontal ağdarilgan holda körinadi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, ağdariş yönalişini tanlaş mumkin.



## 5. Videoning tiniqligini `(0)` ga sozlaş

![block-ai-video](images/block-ai-video-05.png)

Video ekranning şaffoflik darajasini kiritilgan songa sozlaydi. 0% dan 100% gaça belgilaş mumkin.

Bu blok işlatilmasa, şaffoflik darajasi odatda 50% böladi.



## 6. `[Özi]` da tanigan `[harakat]` ning qiymati

![block-ai-video](images/block-ai-video-06.png)

Video ekranda obyekt yoki bajariliş ekrani sezgan harakat darajasini qaytaradigan qiymat bloki.

Oçiladigan röyxatlarni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, harakat qayerda sezilişini va qaysi qiymat olinişini tanlaş mumkin.
+ **Harakat seziladigan joy (birinçi röyxat)**
  + `Özi` : harakatni şu obyekt ustida sezadi.  
  + `Video ekran` : harakatni kamera olayotgan butun ekranda sezadi.
+ **Olinadigan qiymat (ikkinçi röyxat)**
  + `harakat` : harakat kiçik va sekin bölsa 0 ga yaqin, katta va köp bölsa katta son qaytadi.
  + `x yönaliş` : öngga harakat qilganda musbat tomonga, çapga harakat qilganda manfiy tomonga ortib boradigan son qaytadi.
  + `y yönaliş` : yuqoriga harakat qilganda musbat tomonga, pastga harakat qilganda manfiy tomonga ortib boradigan son qaytadi.



## 7. Qöl tanilganda

![block-ai-hand](images/block-ai-hand-01.png)

Qöl tanilganda quyidagi bloklar işlaydi.

Taniş boşlangandan keyin qöl uzluksiz tanilib tursa, bloklar qayta işlamaydi. Lekin yangi qöl tanilgan zahoti bloklar yana işlaydi.

Qölni taniş boşlanmagan bölsa, bloklar işlamaydi.



## 8. Qölni tanib olişni `[boşlaş]`

![block-ai-hand](images/block-ai-hand-02.png)

Qölni tanişni boşlaydi yoki töxtatadi.

Qölni taniş uçun, albatta, şu blok yordamida tanişni boşlaş kerak.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, tanişni boşlaş yoki töxtatişni tanlaş mumkin.



## 9. Tanilgan qölni `[körsatiş]`

![block-ai-hand](images/block-ai-hand-03.png)

Tanilgan qölni bajariliş ekranida körsatadi yoki yaşiradi.

«Körsatiş» tanlansa, tanilgan qöl nuqtalar va ularni birlaştiruvçi çiziqlar bilan körsatiladi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, tanilgan şaklni körsatiş yoki yaşirişni tanlaş mumkin.



## 10. Qöl tanildimi?

![block-ai-hand](images/block-ai-hand-04.png)

Qöl tanilgan bölsa rost, aks holda yolğon qiymat beradigan blok.

Qölni taniş boşlanmagan bölsa, har doim yolğon qiymat beradi.



## 11. Tanilgan qölning soni

![block-ai-hand](images/block-ai-hand-05.png)

Neçta qöl tanilganini qaytaradigan qiymat bloki.

Köpi bilan 2 ta qölni taniş mumkin.


## 12. `[1]`-qölning `[boş barmoği]` ni `[uçi]` ga joylaştiriş

![block-ai-hand](images/block-ai-hand-06.png)

Şu obyektni qölning tanlangan qismiga köçiradi.

Oçiladigan röyxatlarni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, taniş tartibi böyiça qölni va uning qismini tanlaş mumkin.



## 13. `(2)` soniya davomida `[1]`-qölning `[boş barmoği]` ni `[uçi]` ga joylaştiriş

![block-ai-hand](images/block-ai-hand-07.png)

Kiritilgan vaqt (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) davomida şu obyektni qölning tanlangan qismiga köçiradi.

Oçiladigan röyxatlarni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, taniş tartibi böyiça qölni va uning qismini tanlaş mumkin.



## 14. `[1]`-qölning `[boş barmoği]` ni `[uçi]` ni `[x]` qiymati

![block-ai-hand](images/block-ai-hand-08.png)

Qöl qismining x yoki y koordinatasini qaytaradigan qiymat bloki.

Qöl tanilmayotganda 0 qaytariladi.

Oçiladigan röyxatlarni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, taniş tartibi böyiça qölni va uning qismini tanlaş mumkin.



## 15. `[1]`-qöli `[öng qöl]` mi?

![block-ai-hand](images/block-ai-hand-09.png)

Tanilgan qöl tanlangan öng yoki çap qölga mos kelsa rost, aks holda yolğon qiymat beradigan blok.



## 16. `[1]`-qöl

![block-ai-hand](images/block-ai-hand-10.png)

Tanilgan qöl öng yoki çap qöl ekanini qaytaradigan qiymat bloki.


## 17. `[1]`-qölning imo-işorasi `[Yopiq muşt]` mi?

![block-ai-hand](images/block-ai-hand-11.png)

Tanilgan qölning imo-işorasi tanlangan işora bilan bir xil bölsa rost, aks holda yolğon qiymat beradigan blok.

+ **Tanlaş mumkin bölgan imo-işoralar**

  + `Yopiq muşt`, `Oçiq qöl`, `Tepaga körsatiş`, `Boş barmoq pastda`, `Boş barmoq tepada`, `Ğalaba`, `Sevaman`


## 18. `[1]`-qölning imo-işorasi

![block-ai-hand](images/block-ai-hand-12.png)

Tanilgan qölning imo-işorasini qaytaradigan qiymat bloki.

Qölni taniş bloklari taniy olmaydigan işora bölsa, «Noma’lum» qaytariladi.