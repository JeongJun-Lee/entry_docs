---
layout: page
title: "SI modellari > Tasniflaş: tasvir modeli"
date: 2023-11-29 18:23:00
type: userGuide
category: "블록"
order: 32
---

![model_classification_image](images/window/model/model_classification_image.png)

Tasvirlarni yuklab yoki kamerada suratga olib kiriting, ularni özingiz toifalarga ajratib örgating — şunda özingizning sun’iy intellekt modelingiz tayyor böladi.
+ «Veb-kamera» rejimidan foydalaniş uçun kompyuterga kamera ulangan bölişi kerak.
+ Tasvir modelida örgatiş şartlari alohida sozlanmaydi. Ma’lumotlarni kiritib, darhol örgatiş mumkin.

Tasvir modelini tanlasangiz, quyidagi örgatiş oynasi oçiladi.

![Tasvir modelini örgatiş oynasi](images/offline-model/image-empty.png)

Avval modelga nom beramizmi? Çap yuqoridagi nom katagini bosib, model nomini kiriting.

#### ① Toifa yaratiş

Modelni örgatişning birinçi bosqiçi — ma’lumot kiritiş maydonini **toifalar** bilan töldiriş. Toifa — örganiladigan ma’lumotlar töplami va ularni tasniflaş mezoni. Kamida 2 ta toifa kerak, [Toifa qöşiş] tugmasini bosib, keragiça qöşiş mumkin.

Nom katagini bosib, toifaga nom bering. Model natija sifatida toifa nomini körsatadi, şuning uçun uni tuşunarli qilib nomlaş muhim.

Keyin oçiladigan röyxatni bosib, tasvirlarni qanday kiritişni tanlaş mumkin.
+ **Yuklaş**: tasvir fayllari yuklanadi. Fayl 10 MB dan oşmasligi kerak, jpg, png va bmp formatlari qöllab-quvvatlanadi. Bir neçta faylni birdan tanlaş ham mumkin.

<img src="images/offline-model/image-class.png" alt="Yuklaş rejimidagi toifa qutisi" width="420" />

+ **Veb-kamera**: kompyuterga ulangan kamera bilan suratga olinadi. Qutidagi kamera tasvirini körib turib, kamera belgili tugmani bosing.

<img src="images/offline-model/image-class-cam.png" alt="Veb-kamera rejimidagi toifa qutisi" width="420" />

Har bir toifaga **kamida 5 ta tasvir** kiritiş kerak. Keraksiz tasvir ustiga siçqonça körsatkiçini olib borib, çiqqan [X] tugmasini bosib öçiriş mumkin.

![Ikki toifaga tasvir kiritilgan oyna](images/offline-model/image-data.png)

Faqat bir tomondan yoki bir xil fonda olingan suratlar kiritilsa, ozgina farq bölsa ham model tanimay qolişi mumkin. Yönalişi, ölçami va foni turliça bölgan tasvirlarni kiriting, toifalardagi tasvirlar sonini ham taxminan teng qiling.

![Bir tomonlama örgangan va har tomonlama örgangan model taqqoslanişi](images/offline-model/concept-bias.png)

#### ② Örgatiş

2 ta yoki undan köp toifaga kamida 5 tadan tasvir kiritilgandan keyin örgatiş tugmasini bosiş mumkin. Örgatiş tugaguniça oynani yopmay kutib turing.

#### ③ Natijani tekşiriş

Örgatiş tugagaç, natija maydonida tasvir yuklab yoki suratga olib, model yaxşi örganganini tekşiriş mumkin. Örgatişda işlatilmagan yangi tasvir bilan tekşirgan maqul.

![Tasvir modelini örgatiş natijasi](images/offline-model/image-result.png)

Har bir toifaga qançalik yaqinligini ustunli diagrammada solişturing! Natija qoniqtirmasa, köproq tasvir kiritib, qayta örgating.

#### ④ Modelni qöllaş

Natija yoqsa, öng yuqoridagi tugmalar orqali modeldan foydalaniş yoki uni saqlab qöyiş mumkin.

+ **Tatbiq etiş**: örgatilgan modelni loyihaga qöllaydi. Model bloklari sun’iy intellekt bloklari bölimida paydo böladi, model esa şu kompyuterdagi «Mening modellarim»ga avtomatik saqlanadi.
+ **Modelni faylga eksport qiliş**: modelni entmo fayli sifatida saqlaydi. Modelni boşqa kompyuterdagi oflayn Entry’ga köçirişda kerak böladi. «Öqitiş namunalarini kiritiş» belgilansa, boşqa kompyuterda ham qayta örgatiş mumkin, lekin fayl kattalaşadi. Namunalarga siz kiritgan tasvirlar özgarişsiz tuşadi, şuning uçun faylni boşqalarga berişdan oldin unda şaxsiy ma’lumot yöqligini, albatta, tekşiring.

Örgatgandan keyin ma’lumotlar özgartirilsa, ikkala tugma yana faolsiz böladi. Özgartirilgan ma’lumotlar bilan yana bir marta örgating.

## 1. Örgatilgan model orqali tasniflaş

![block-ai-model-01](images/block-ai-model-01.png)

Ma’lumot kiritiş oynasini oçib, kiritilgan tasvirni örgatilgan model yordamida tasniflaydi.

Oynada tasvirni **veb-kamera** bilan suratga oliş yoki tasvir faylini **yuklaş** mumkin. Tasvir kiritilişi bilan tasniflaş natijasi oynada körinadi, [Tatbiq etiş] tugmasini bossangiz, oyna yopiladi.

Oyna oçiq turganda bloklarning bajarilişi vaqtinça töxtaydi.

Öng yuqoridagi [X] tugmasini bosib, ma’lumot kiritmasdan oynani yopiş ham mumkin.

## 2. Video ekranni örgatilgan model orqali tasniflaş `[boşlaş]`

![block-ai-model-img-02](images/block-ai-model-img-02.png)

Bajariliş ekranidagi video ekranni örgatilgan model yordamida real vaqtda tasniflaydi.

Bu blokdan foydalaniş uçun avval <img src="images/block-ai-video-01.png" alt="block-ai-video-01" style="zoom:50%;"> blokini qöyib, bajariliş ekranida video ekranni körsatiş kerak. Tasvir modeli qöllanganda video ekranga kerakli bloklar ham birga qöşiladi, ularni alohida çaqiriş şart emas.

Real vaqtdagi tasniflaş natijasini <img src="images/block-ai-model-03.png" alt="block-ai-model-03" style="zoom:75%;"> bloki orqali köriş mumkin.

## 3. Tasnif natijasi

![block-ai-model-03](images/block-ai-model-03.png)

Kiritilgan ma’lumotni örgatilgan model tasniflagan natijani qaytaradigan qiymat bloki.

Kiritilgan ma’lumotga eng öxşaş toifa nomini qaytaradi. Ma’lumot kiritilmagan bölsa, heç narsa qaytmaydi.

## 4. `[toifa]` ning işonçliligi

![block-ai-model-04](images/block-ai-model-04.png)

Kiritilgan ma’lumot tanlangan toifaga qançalik yaqinligini, ya’ni işonçlilik darajasini qaytaradigan qiymat bloki. Işonçlilik 0 dan 1 gaça bölgan son bölib, 1 ga yaqinlaşgani sari model natijaga şunça işonçi komil ekanini bildiradi.

Eng yaqin toifaning ham işonçliligi past bölişi mumkin. Quyidagi rasmdagidek, işonçlilik belgilangan qiymatdan katta bölgandagina işlaydigan qilib yiğsangiz, xato tasniflaş kamayadi.

![Işonçlilik 0,8 dan katta bölgandagina javob beriş misoli](images/offline-model/concept-threshold.png)

Ma’lumot kiritilmagan bölsa, 0 qaytariladi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, işonçliligi olinadigan toifani tanlaş mumkin.

## 5. Tasnif natijasi `[toifa]` mi?

![block-ai-model-05](images/block-ai-model-05.png)

Kiritilgan ma’lumot tanlangan toifaga eng öxşaş bölsa rost, aks holda yolğon qiymat beradigan blok.

Ma’lumot kiritilmagan bölsa, har doim yolğon qiymat beradi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, natijasi tekşiriladigan toifani tanlaş mumkin.
