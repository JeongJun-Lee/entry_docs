---
layout: page
title: SI modelini örgatiş
date: 2025-01-16 13:00:00
type: userGuide
category: "팝업"
order: 45
---

## «SI modelini örgatiş» oynasi

<img src="images/offline-model/menu-train-model.png" alt="SI bloklari bölimidagi SI modelini örgatiş tugmasi" width="560" />

SI bloklari bölimida «SI modelini örgatiş» tugmasini bossangiz, «Örgatiladigan SI modelini tanlang» oynasi oçiladi.
Yangi model örgatsangiz yoki avval örgatilgan modelni qöllasangiz, şu modelning bloklari bloklar bölimida paydo böladi.

+ Oflayn Entry’da modelni **internetsiz va tizimga kirmasdan** örgatiş mumkin. Örgatiş özingizning kompyuteringizda bajariladi, kiritilgan ma’lumotlar va örgatilgan model serverga yuborilmaydi.
+ Bu imkoniyat oflayn Entry’ning 2.1.20 versiyasidan boşlab mavjud.
+ Oynadagi «Qöllanmani köriş» bosilsa, veb-sahifa oçiladi, şuning uçun internet kerak.


## 1. Örgatiladigan modelni tanlaş

### ① «Yangi yaratiş» bölimi

![«Yangi yaratiş» bölimi](images/offline-model/new.png)

«Yangi yaratiş» bölimida yangi model örgatiladi. Modelni tanlab, yuqori öng burçakdagi [Örgatiş] tugmasini bossangiz yoki model ustiga ikki marta bossangiz, örgatiş oynasi oçiladi.

Quyidagi model turlarini örgatiş mumkin.

+ **[Tasvirni tasniflaş](block_model_image.html)**
  Yuklangan yoki kamerada olingan tasvirlarni tasniflaydigan modelni örgatadi.
+ **[Matnni tasniflaş](block_model_text.html)**
  Özingiz yozgan yoki fayl sifatida yuklagan matnlarni tasniflaydigan modelni örgatadi.
+ **[Ovozni tasniflaş](block_model_sound.html)**
  Mikrofonda yozilgan yoki fayl sifatida yuklangan ovozlarni tasniflaydigan modelni örgatadi.
+ **Raqamli jadval ma’lumotlari**
  + **Başorat qiliş** : [çiziqli regressiya](block_model_prediction.html)
    Jadvalning asosiy xususiyatlari yordamida boşqa sonli xususiyat qiymatini başorat qiladigan modelni örgatadi.
  + **Tasniflaş** : [k-eng yaqin qöşni (kNN), tayanç vektorlar maşinasi (SVM), logistik regressiya, qaror daraxti](block_model_classification.html)
    Jadvaldagi sonli ma’lumotlarni toifalarga tasniflaydigan modelni örgatadi.
  + **Guruhlaş (klasterlaş)** : [k-örtaça](block_model_clustering.html)
    Jadvaldagi sonli ma’lumotlarni belgilangan sondagi (K ta) guruhga ajratadigan modelni örgatadi.


### ② «Fayl yuklaş» bölimi

![«Fayl yuklaş» bölimi](images/offline-model/upload.png)

«Fayl yuklaş» bölimida örgatiş oynasidagi [Modelni faylga eksport qiliş] orqali saqlangan model faylini yuklaş mumkin. Boşqa kompyuterda örgatilgan modelni köçirib kelişda foydalaning.

Bu yerga **entmo** formatidagi (kengaytmali) fayllar yuklanadi.

+ entmo — faqat oflayn Entry uçun model fayli. Onlayn Entry’ning model fayli (entm) oflayn Entry’da işlamaydi, entmo fayli ham onlayn Entry’da işlamaydi.

Fayl tanlangaç, modeldan qanday foydalaniş söraladi.

![Yuklangan modeldan qanday foydalanişni söraydigan oyna](images/offline-model/import.png)

+ **«Mening modellarim»ga import qiliş (qayta örgatiş mumkin)** : model «Mening modellarim»ga qöşiladi. Uni keyinroq loyihaga qöllaş yoki qayta örgatiş mumkin.
+ **Import qilmasdan darhol qöllaş** : model «Mening modellarim»ga qöşilmaydi, faqat hozirgi loyihaga qöllanadi.


### ③ «Mening modellarim» bölimi

![«Mening modellarim» bölimi](images/offline-model/my.png)

Bu bölimda şu kompyuterda saqlangan modellar körinadi. Örgatiş oynasida [Tatbiq etiş] bosilgan modellar bu yerga avtomatik saqlanadi.

+ **Loyihaga qöllaş** : röyxatdagi modelni bossangiz, u hozirgi loyihaga darhol qöllanadi.
+ **Nomini özgartiriş** : nom yonidagi qalamçani bosing, yangi nomni kiriting va Enter tugmasini bosing. ESC tugmasi özgarişni bekor qiladi.
+ **Qayta örgatiş** : örgatiş oynasi qayta oçiladi, ma’lumotlar yoki örgatiş şartlarini özgartirib, modelni yana örgatasiz. Tasvir va ovoz modellarini faqat örgatiş namunalari birga saqlangan bölsa, qayta örgatiş mumkin.
+ **Öçiriş** : model şu kompyuterdan öçiriladi. Öçirilgan modelni qaytarib bölmaydi.

Qayta örgatilgan modelni qöllaşda uni eski model örniga yoziş yoki yangi model sifatida saqlaşni tanlaysiz. Mavjud nom bilan yangi model saqlansa, nom oxiriga (2), (3) kabi raqam qöşiladi.

Hali örgatilgan model bölmasa, quyidagiça körinadi.

![Saqlangan model yöq «Mening modellarim» bölimi](images/offline-model/my-none.png)


## 2. Modelni saqlaş va köçiriş

Örgatilgan modelni uç joyda saqlaş mumkin. Qayerda saqlanişini bilsangiz, modelni yöqotib qöymaysiz.

| Saqlanadigan joy | Saqlaş usuli | Qaçon kerak |
| --- | --- | --- |
| «Mening modellarim» | Örgatiş oynasida [Tatbiq etiş] | Şu kompyuterda boşqa loyihalarda ham işlatiş uçun |
| Loyiha fayli (ent) | Model qöllangan loyihani saqlaş | Loyiha va modelni birga saqlaş uçun |
| Model fayli (entmo) | Örgatiş oynasida [Modelni faylga eksport qiliş] | Faqat modelni boşqa kompyuterdagi oflayn Entry’ga köçiriş uçun |

+ Model loyiha fayliga ham birga saqlanadi. «Mening modellarim»dan model öçirilsa ham, avval saqlangan loyiha faylidagi model qoladi.
+ «Mening modellarim» har bir kompyuterda alohida saqlanadi. Maktabdagi kabi köpçilik foydalanadigan kompyuterda modelni faylga eksport qilib, alohida saqlab qöygan maqul.
