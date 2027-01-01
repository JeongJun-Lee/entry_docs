---
layout: page
title: "SI modellari > Tasniflaş: matn modeli"
date: 2023-11-29 18:20:00
type: userGuide
category: "블록"
order: 33
---

![model_classification_text](images/window/model/model_classification_text.png)

Örgatiş uçun kiritilgan matnlarni özingiz toifalarga ajratib örgatsangiz, yangi matnlarni tasniflay oladigan model hosil böladi. Bu model **matn ma’nosiga emas, har bir toifada qaysi sözlar köp uçraganiga** qarab tasniflaydi. Sözlar orasidagi boş joyga qarab ajratiladi, şuning uçun «rahmat» va «rahmatlar» ikki xil söz hisoblanadi.

![Yangi gapni sözlarga ajratib, har bir toifada neça marta uçraganini taqqoslaş rasmi](images/offline-model/concept-words.png)

Örgatiş uçun matnni özingiz yozişingiz yoki txt, csv faylidan yuklaşingiz mumkin.
+ Matn modelida örgatiş şartlari alohida sozlanmaydi. Ma’lumotlarni kiritib, darhol örgatiş mumkin.

Matn modelini tanlasangiz, quyidagi örgatiş oynasi oçiladi.

![Matn modelini örgatiş oynasi](images/offline-model/text-empty.png)

Avval modelga nom beramizmi? Çap yuqoridagi nom katagini bosib, model nomini kiriting.

#### ① Toifa yaratiş

Modelni örgatişning birinçi bosqiçi — ma’lumot kiritiş maydonini **toifalar** bilan töldiriş. Toifa — örganiladigan ma’lumotlar töplami va ularni tasniflaş mezoni. Kamida 2 ta toifa kerak, [Toifa qöşiş] tugmasini bosib, keragiça qöşiş mumkin.

Nom katagini bosib, toifaga nom bering. Model natija sifatida toifa nomini körsatadi, şuning uçun uni tuşunarli qilib nomlaş muhim.

![Ikki toifaga matn kiritilgan oyna](images/offline-model/text-data.png)

Matnli ma’lumotlar **vergul (,) bilan ajratib** kiritiladi. Model yetarliça örganişi uçun har bir toifaga kamida 5 ta ma’lumot kiriting. Gap içida vergul bölsa, u ikkita ma’lumotga bölinib ketadi — e’tiborli böling.

Yuklaş tugmasini bosib, matnli ma’lumotlarni fayldan yuklaş ham mumkin. Fayl 10 MB dan oşmasligi kerak, txt va csv formatlari qöllab-quvvatlanadi. Yuklangan matn avval kiritilgan matnning oxiriga qöşiladi.

#### ② Örgatiş

2 ta yoki undan köp toifaga matn kiritilgandan keyin [Modelni örgatiş] tugmasini bosiş mumkin.

#### ③ Natijani tekşiriş

Örgatiş tugagaç, natija maydoniga yangi matn yozib, [Natijani tekşiriş] tugmasini bosing va model yaxşi örganganini tekşiring.

![Matn modelini örgatiş natijasi](images/offline-model/text-result.png)

Har bir toifaga qançalik yaqinligini ustunli diagrammada solişturing! Örgatiş ma’lumotlarida bir marta ham uçramagan sözlardan tuzilgan gapni töğri tasniflaş qiyin.

#### ④ Modelni qöllaş

Natija yoqsa, öng yuqoridagi tugmalar orqali modeldan foydalaniş yoki uni saqlab qöyiş mumkin.

+ **Tatbiq etiş**: örgatilgan modelni loyihaga qöllaydi. Model bloklari sun’iy intellekt bloklari bölimida paydo böladi, model esa şu kompyuterdagi «Mening modellarim»ga avtomatik saqlanadi.
+ **Modelni faylga eksport qiliş**: modelni entmo fayli sifatida saqlaydi. Modelni boşqa kompyuterdagi oflayn Entry’ga köçirişda kerak böladi.

Örgatgandan keyin ma’lumotlar özgartirilsa, ikkala tugma yana faolsiz böladi. Özgartirilgan ma’lumotlar bilan yana bir marta örgating.

## 1. Örgatilgan model orqali tasniflaş

![block-ai-model-01](images/block-ai-model-01.png)

Ma’lumot kiritiş oynasini oçib, kiritilgan ma’lumotni örgatilgan model yordamida tasniflaydi.

Oynada matn yozib, [Natijani tekşiriş] tugmasini bossangiz, tasniflaş boşlanadi.

Oyna oçiq turganda bloklarning bajarilişi vaqtinça töxtaydi. Oynaning pastidagi tugmalar bilan loyihani töxtatiş yoki pauza qiliş ham mumkin.

Öng yuqoridagi [X] tugmasini bosib, ma’lumot kiritmasdan oynani yopiş ham mumkin.

## 2. `(Entry)` ni örgatilgan model orqali tasniflaş

![block-ai-model-txt-02](images/block-ai-model-txt-02.png)

Qiymat blokiga (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) kiritilgan matnni örgatilgan model yordamida tasniflaydi.

Ma’lumot kiritiş oynasini oçiş şart emas!

## 3. Tasnif natijasi

![block-ai-model-03](images/block-ai-model-03.png)

Kiritilgan ma’lumotni örgatilgan model tasniflagan natijani qaytaradigan qiymat bloki.

Kiritilgan ma’lumotga eng öxşaş toifa nomini qaytaradi. Agar ma’lumot kiritilmagan bölsa, heç narsa qaytmaydi.

## 4. `[toifa]` ning işonçliligi

![block-ai-model-04](images/block-ai-model-04.png)

Kiritilgan ma’lumot tanlangan toifaga qançalik yaqinligini, ya’ni işonçlilik darajasini qaytaradigan qiymat bloki. Işonçlilik 0 dan 1 gaça bölgan son bölib, 1 ga yaqinlaşgani sari model natijaga şunça işonçi komil ekanini bildiradi.

Ma’lumot kiritilmagan bölsa, 0 qaytariladi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, işonçliligi olinadigan toifani tanlaş mumkin.

## 5. Tasnif natijasi `[toifa]` mi?

![block-ai-model-05](images/block-ai-model-05.png)

Kiritilgan ma’lumot tanlangan toifaga eng öxşaş bölsa rost, aks holda yolğon qiymat beradigan blok.

Ma’lumot kiritilmagan bölsa, har doim yolğon qiymat beradi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, natijasi tekşiriladigan toifani tanlaş mumkin.
