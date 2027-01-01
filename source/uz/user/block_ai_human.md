---
layout: page
title: SI bloklari > Odamni taniş
date: 2023-11-29 18:15:00
type: userGuide
category: "블록"
order: 27
---

![human](images/card/human.png)

Kameradan olingan tasvir (video) orqali odam tanasini taniydigan bloklar.  
Sun’iy intellekt tana qismlarining joylaşuvini qanday tanişini oson sinab köriş mumkin!
+ Bu bloklar uçun albatta kamera kerak. Kompyuterda kamera bölmasa, alohida veb-kamera ulang.  
※ Kameradan olingan video <span style="color:red">**heç qaçon serverda saqlanmaydi va taşqariga uzatilmaydi.**</span>
+ Taniş sizning kompyuteringizda bajariladi, şuning uçun internetga ulanmasdan ham işlatiş mumkin. Taniş birinçi marta boşlanganda biroz vaqt ketişi mumkin.
+ Kamera ulangan bölsa-yu, blok işlamasa yoki video körinmasa, kompyuterning maxfiylik sozlamalarida kameradan foydalanişga ruxsat berilganini hamda kamera boşqa dasturda band emasligini tekşiring.

Odamni taniş bloklari taniydigan tana qismlari quyidagiça.
+ `burun`, `çap köz içki uçi`, `çap közi`, `çap köz taşqi uçi`, `öng köz içki uçi`, `öng közi`, `öng köz taşqi uçi`, `çap quloği`, `öng quloği`, `oğiz çap uçi`, `oğiz öng uçi`, `çap yelkasi`, `öng yelkasi`, `çap tirsagi`, `öng tirsagi`, `çap bilagi`, `öng bilagi`, `çap jimildoği`, `öng jimildoği`, `çap körsatgiç barmoği`, `öng körsatgiç barmoği`, `çap boş barmoği`, `öng boş barmoği`, `çap dumbasi`, `öng dumbasi`, `çap tizzasi`, `öng tizzasi`, `çap töpiği`, `öng töpiği`, `çap tovoni`, `öng tovoni`, `çap oyoq uçi`, `öng oyoq uçi`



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



## 7. Odam tanilganda

![block-ai-human](images/block-ai-human-01.png)

Odam tanilganda quyidagi bloklar işlaydi.

Taniş boşlangandan keyin odam uzluksiz tanilib tursa, bloklar qayta işlamaydi. Lekin yangi odam tanilgan zahoti bloklar yana işlaydi.

Odamni taniş boşlanmagan bölsa, bloklar işlamaydi.



## 8. Odamni tanib olişni `[boşlaş]`

![block-ai-human](images/block-ai-human-02.png)

Odamni tanişni boşlaydi yoki töxtatadi.

Odamni taniş uçun, albatta, şu blok yordamida tanişni boşlaş kerak.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, tanişni boşlaş yoki töxtatişni tanlaş mumkin.



## 9. Tanilgan odamni `[körsatiş]`

![block-ai-human](images/block-ai-human-03.png)

Tanilgan odamni bajariliş ekranida körsatadi yoki yaşiradi.

«Körsatiş» tanlansa, tanilgan odamning tana qismlari nuqta va çiziqlar bilan körsatiladi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, tanilgan şaklni körsatiş yoki yaşirişni tanlaş mumkin.



## 10. Odam tanildimi?

![block-ai-human](images/block-ai-human-04.png)

Odam tanilgan bölsa rost, aks holda yolğon qiymat beradigan blok.

Odamni taniş boşlanmagan bölsa, har doim yolğon qiymat beradi.



## 11. Tanilgan odamning soni

![block-ai-human](images/block-ai-human-05.png)

Neçta odam tanilganini qaytaradigan qiymat bloki.

Köpi bilan 4 ta odamni taniş mumkin.



## 12. `[1]`-odamning `[burun]` ga joylaştiriş

![block-ai-human](images/block-ai-human-06.png)

Şu obyektni odamning tanlangan qismiga köçiradi.

Oçiladigan röyxatlarni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, taniş tartibi böyiça odamni va uning qismini tanlaş mumkin.



## 13. `(2)` soniya davomida `[1]`-odamning `[burun]` ga joylaştiriş

![block-ai-human](images/block-ai-human-07.png)

Kiritilgan vaqt (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) davomida şu obyektni odamning tanlangan qismiga köçiradi.

Oçiladigan röyxatlarni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, taniş tartibi böyiça odamni va uning qismini tanlaş mumkin.



## 14. `[1]`-odamning `[burun]` ni `[x]` qiymati

![block-ai-human](images/block-ai-human-08.png)

Tana qismining x yoki y koordinatasini qaytaradigan qiymat bloki.

Odam tanilmayotganda 0 qaytariladi.

Oçiladigan röyxatlarni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, taniş tartibi böyiça odam va tana qismini tanlaş mumkin.