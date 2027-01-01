---
layout: page
title: SI bloklari > Yuzni taniş
date: 2023-11-29 18:11:00
type: userGuide
category: "블록"
order: 28
---

![face](images/card/face.png)

Kameradan olingan tasvir (video) orqali odam yuzini taniydigan bloklar.  
Sun’iy intellekt yuz qismlarining joylaşuvini hamda yuz ifodasi va boşqa belgilardan taxmin qilingan yoş, jins va kayfiyatni qanday tanişini oson sinab köriş mumkin!
+ Bu bloklar uçun albatta kamera kerak. Kompyuterda kamera bölmasa, alohida veb-kamera ulang.  
※ Kameradan olingan video <span style="color:red">**heç qaçon serverda saqlanmaydi va taşqariga uzatilmaydi.**</span>
+ Taniş sizning kompyuteringizda bajariladi, şuning uçun internetga ulanmasdan ham işlatiş mumkin. Taniş birinçi marta boşlanganda biroz vaqt ketişi mumkin.
+ Kamera ulangan bölsa-yu, blok işlamasa yoki video körinmasa, kompyuterning maxfiylik sozlamalarida kameradan foydalanişga ruxsat berilganini hamda kamera boşqa dasturda band emasligini tekşiring.

Yuzni taniş bloklari taniydigan yuz qismlari quyidagiça.
  + `çap közi`, `öng közi`, `burni`, `oğiz çap uçi`, `oğiz öng uçi`, `tepa labi`, `past labi`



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



## 4. Video ekranni `[gorizontal]` böyiça ögiriş

![block-ai-video](images/block-ai-video-04.png)

Video ekranni bajariliş ekranida gorizontal (çapdan öngga) yoki vertikal (tepadan pastga) ağdaradi.

Odatda tasvir közgudagidek gorizontal ağdarilgan holda körinadi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, ağdariş yönalişini tanlaş mumkin.



## 5. Video şaffofligini `(0)` ga sozlaş

![block-ai-video](images/block-ai-video-05.png)

Video ekranning şaffoflik darajasini kiritilgan songa sozlaydi. 0% dan 100% gaça belgilaş mumkin.

Bu blok işlatilmasa, şaffoflik darajasi odatda 50% böladi.



## 6. `[Özi]` da tanilgan `[harakat]` ning qiymati

![block-ai-video](images/block-ai-video-06.png)

Video ekranda obyekt yoki bajariliş ekrani sezgan harakat darajasini qaytaradigan qiymat bloki.

Oçiladigan röyxatlarni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, harakat qayerda sezilişini va qaysi qiymat olinişini tanlaş mumkin.
+ **Harakat seziladigan joy (birinçi röyxat)**
  + `Özi` : harakatni şu obyekt ustida sezadi.  
  + `Ekran` : harakatni kamera olayotgan butun ekranda sezadi.
+ **Olinadigan qiymat (ikkinçi röyxat)**
  + `harakat` : harakat kiçik va sekin bölsa 0 ga yaqin, katta va köp bölsa katta son qaytadi.
  + `x yönaliş` : öngga harakat qilganda musbat tomonga, çapga harakat qilganda manfiy tomonga ortib boradigan son qaytadi.
  + `y yönaliş` : yuqoriga harakat qilganda musbat tomonga, pastga harakat qilganda manfiy tomonga ortib boradigan son qaytadi.



## 7. Yuz tanilganda

![block-ai-face](images/block-ai-face-01.png)

Yuz tanilganda quyidagi bloklar işlaydi.

Taniş boşlangandan keyin yuz uzluksiz tanilib tursa, bloklar qayta işlamaydi. Lekin yangi yuz tanilgan zahoti bloklar yana işlaydi.

Yuzni taniş boşlanmagan bölsa, bloklar işlamaydi.



## 8. Yuzni tanib olişni `[boşlaş]`

![block-ai-face](images/block-ai-face-02.png)

Yuzni tanişni boşlaydi yoki töxtatadi.

Yuzni taniş uçun, albatta, şu blok yordamida tanişni boşlaş kerak.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, tanişni boşlaş yoki töxtatişni tanlaş mumkin.



## 9. Tanilgan yuzni `[körsatiş]`

![block-ai-face](images/block-ai-face-03.png)

Tanilgan yuzni bajariliş ekranida körsatadi yoki yaşiradi.

«Körsatiş» tanlansa, tanilgan yuz qismlari kontur çiziqlari bilan körsatiladi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, tanilgan şaklni körsatiş yoki yaşirişni tanlaş mumkin.



## 10. Yuz tanildimi?

![block-ai-face](images/block-ai-face-04.png)

Yuz tanilgan bölsa rost, aks holda yolğon qiymat beradigan blok.

Yuzni taniş boşlanmagan bölsa, har doim yolğon qiymat beradi.


## 11. Tanilgan yuzlar soni

![block-ai-face](images/block-ai-face-05.png)

Neçta yuz tanilganini qaytaradigan qiymat bloki.

Köpi bilan 4 ta yuzni taniş mumkin.



## 12. `[1]`-yuzning `[çap közi]` ga joylaştiriş

![block-ai-face](images/block-ai-face-06.png)

Şu obyektni yuzning tanlangan qismiga köçiradi.

Oçiladigan röyxatlarni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, taniş tartibi böyiça yuzni va uning qismini tanlaş mumkin.


## 13. `(2)` soniya davomida `[1]`-yuzning `[çap közi]` ga joylaştiriş

![block-ai-face](images/block-ai-face-07.png)

Kiritilgan vaqt (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) davomida şu obyektni yuzning tanlangan qismiga köçiradi.

Oçiladigan röyxatlarni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, taniş tartibi böyiça yuzni va uning qismini tanlaş mumkin.



## 14. `[1]`-yuzning jinsi `[Ayol]` mi?

![block-ai-face](images/block-ai-face-08.png)

Yuzning jinsi tanlangan jins bilan bir xil bölsa rost, aks holda yolğon qiymat beradigan blok.



## 15. `[1]`-yuzning yoşi `[=]` `(10)` mi?

![block-ai-face](images/block-ai-face-09.png)

Yuzning yoşini kiritilgan yoş bilan solişturiş natijasi töğri bölsa rost, aks holda yolğon qiymat beradigan blok.



## 16. `[1]`-yuzning kayfiyati `[Ğazablangan]` mi?

![block-ai-face](images/block-ai-face-10.png)

Yuzning kayfiyati tanlangan kayfiyat bilan bir xil bölsa rost, aks holda yolğon qiymat beradigan blok.

+ **Tanlaş mumkin bölgan kayfiyatlar**

  + `Ğazablangan`, `Jirkangan`, `Qörqqan`, `Baxtli`, `Oddiy`, `Xafa`, `Hayron`


## 17. `[1]`-odamning yuz içidagi `[çap közi]` ning `[x]` qiymati

![block-ai-face](images/block-ai-face-11.png)

Yuz qismining x yoki y koordinatasini qaytaradigan qiymat bloki.

Yuz tanilmayotganda 0 qaytariladi.

Oçiladigan röyxatlarni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, taniş tartibi böyiça yuzni va uning qismini tanlaş mumkin.



## 18. `[1]`-odamning `[jinsi]`

![block-ai-face](images/block-ai-face-12.png)

Yuzning xususiyatini qaytaradigan qiymat bloki.

Yuz xususiyatini oliş uçun yuzni taniş boşlangan bölişi şart. Yuz tanilmayotganda 0 qaytariladi.

Oçiladigan röyxatlarni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, yuzning jinsi, yoşi yoki kayfiyatini tanlaş mumkin.
