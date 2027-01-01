---
layout: page
title: Loyiha
date: 2023-11-28 13:50:00
type: userGuide
category: "작품"
order: 2
description: "Entry loyihasi nima ekanini bilib olamiz."
---

## Loyiha nima?

Entry’da **loyiha** — sahnadagi obyektlar (biz istagandek) turliça harakat qilişi uçun har bir harakatga mos bloklarni ma’lum tartibda yiğiş natijasidir.  

Loyiha bir neçta sahnadan, har bir sahna esa bir neçta obyektdan iborat böladi. (Albatta, bitta sahna va bitta obyekt bilan ham loyiha yaratiş mumkin!)

![project](images/project.png)

#### ① Sahna
Bu yerda sahna **serial yoki filmdagi sahna** bilan bir xil ma’noni bildiradi. Uni **obyektlar joylaşgan makon** deyiş ham mumkin. 

Entry loyihasida barça obyektlar birdaniga paydo bölişi şart emas. Bir neçta sahnadan foydalanib, kerakli obyektni kerakli paytda körsatiş yoki loyiha voqealarini ma’lum şart va tartib asosida rivojlantiriş mumkin.

![header-scenes](images/window/header-scenes.png)

Filmda bir sahnadan keyingisiga ötilganda qahramonlar va fon özgarganidek, Entry loyihasida ham yangi sahnaga yangi obyektlar va kod kerak böladi.  
Oldingi sahnaning obyektlari va kodi keyingi sahnaga endi ta’sir qilmaydi.  

+ Yangi sahna qöşiş uçun öngdagi [+] tugmasini bosing.
+ Sahna nomini özgartiriş uçun nomning ustiga bosing.
+ Sahnani tanlaş uçun uning ustiga bosing. Şu sahnaning bajariliş ekrani va obyektlar röyxati oçiladi.
+ Tanlangan sahnani öçiriş uçun uning öng tomonidagi X tugmasini bosing.



#### ② Obyekt

Obyekt **sahnadagi qahramonga** öxşaydi. U nafaqat qahramon, balki fon yoki közga körinmasa ham, öşa yerda (sahnada) mavjud bölgan biror narsa bölişi mumkin. 

**Obyekt blokli dasturlaşning eng asosiy birligidir**: **barça bloklar obyekt içida yiğiladi**. 

Har bir obyekt tört turdagi ma’lumotni öz içiga oladi: bloklar, körinişlar, tovuşlar va xususiyatlar.

+ **Bloklar**

  Obyekt qanday harakat qilişini belgilaydi.
  Entry’da matnli kod örniga işlatiladigan blok kodlar aynan şu yerda joylaşgan.
  Bloklarni yiğişni albatta «Boşlaş» blokidan boşlaş kerak (aks holda bloklar bajarilmaydi). 
  Bloklar haqida batafsil ma’lumotni «[Bloklar yorliği](/user/tab_block.html)» sahifasidan öqing.

+ **Körinişlar**
  Obyekt qanday körinişini belgilaydi.
  Bitta yoki bir neçta rasmdan iborat bölib, ularning tartibini belgilaş mumkin.
  Rasmni Entry taqdim etadigan töplamdan tanlaş, 
  fayldan yuklaş yoki grafik muharrirda özingiz çiziş mumkin. 
  Körinişlar haqida batafsil ma’lumotni «[Körinişlar yorliği](/user/tab_shape.html)» sahifasidan öqing.

+ **Tovuşlar**
  Obyekt qanday tovuş çiqarişini belgilaydi.
  Körinişlar kabi bitta yoki bir neçta audiodan iborat bölib, ularning tartibini belgilaş mumkin.
  Tovuşni Entry taqdim etadigan töplamdan tanlaş yoki audiofayldan yuklaş mumkin. 
  Tovuşlar haqida batafsil ma’lumotni «[Tovuşlar yorliği](/user/tab_sound.html)» sahifasidan öqing.

+ **Xususiyatlar**
  Obyekt qanday qiymatlardan foydalanişini belgilaydi.
  Xususiyatlarga özgaruvçilar, röyxatlar, signallar va funksiyalar kiradi. Ularning hammasi obyekt işlaşi uçun zarur qiymatlar haqidagi ma’lumotlardir.
  Ularning har biri haqida batafsil ma’lumotni «[Xususiyatlar yorliği](/user/tab_attribute.html)» sahifasidan öqing. 



Loyiha yaratiş biz dastur yoki ilova deb ataydigan narsalarni yaratiş jarayoniga juda öxşaydi.

Entry’da öyin, animatsiya, media-art kabi istalgan narsani loyiha qilib yaratişingiz mumkin. Bu loyiha özingiz yaratgan, faqat sizga tegişli dastur va ilovaga aylanadi.

Entry’da tezroq loyiha yaratib körgingiz kelmayaptimi?



## Loyihani işga tuşiriş

<img src="images/window/screen-start.png" alt="screen-start" style="zoom: 50%;" />

Loyihaning bajariliş natijasi loyiha yaratiş ekranining yuqori çap qismidagi bajariliş ekranida körinadi.

«Boşlaş» (시작하기) tugmasini bossangiz, loyiha işga tuşadi. «Töxtatiş» (정지하기) tugmasini bossangiz, loyiha töxtab, boşlanğiç holatiga qaytadi.
Bajariliş ekranining yuqori qismida tezlikni boşqariş, törni körsatiş va ekranni kattalaştiriş funksiyalaridan foydalaniş mumkin.

Bajariliş ekrani haqida batafsil ma’lumotni «[Bajariliş ekrani](/user/screen.html)» sahifasidan öqing.



## Loyihani saqlaş

![header-save-offline](images/window/header-save-offline.png)

Loyiha kompyuteringizga ent formatidagi fayl sifatida saqlanadi. Buning uçun tizimga kiriş şart emas.

+ **Saqlaş** (저장하기): birinçi marta saqlaganda fayl joyi va nomini tanlaysiz. Keyingi safar loyiha şu faylning öziga saqlanadi.
+ **Nusxa sifatida saqlaş** (복사본으로 저장하기): asl fayl özgarmaydi, hozirgi loyiha esa yangi faylga saqlanadi.

Loyiha nomini özgartiriş uçun loyiha yaratiş ekranining yuqori çap qismidagi nom maydonini bosing.



## Loyihani oçiş va tahrirlaş

![header-open-offline](images/window/header-new-import-logout.png)

Saqlangan loyihani tahrirlaş uçun «Saqlangan faylni oçiş» (오프라인 작품 불러오기) bandini bosing va kompyuteringizdagi ent faylni tanlang.
Loyiha yaratiş ekranida oçilgaç, obyekt va bloklarni darhol özgartiriş mumkin.

Boşqa loyihani oçsangiz yoki «Yangidan yaratiş» (새로 만들기) bandini bossangiz, hozir oçiq turgan loyiha yopiladi. Şuning uçun uni avval albatta saqlab qöying.
