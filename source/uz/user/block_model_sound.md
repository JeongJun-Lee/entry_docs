---
layout: page
title: "SI modellari > Tasniflaş: ovoz modeli"
date: 2023-11-29 18:18:00
type: userGuide
category: "블록"
order: 34
---

![model_classification_voice](images/window/model/model_classification_voice.png)

Örgatiş uçun kiritilgan ovozlarni özingiz toifalarga ajratib örgatsangiz, yangi ovozlarni tasniflay oladigan model hosil böladi. Model ovozlarning tuzilişi bir-biriga qançalik öxşaşligiga qarab tasniflaydi.

![Qarsak, eşik taqillaşi, huştak va odatdagi sinfxona ovozining şaklini taqqoslaş](images/offline-model/concept-wave.png)

Örgatiş uçun ovozni özingiz yozib olişingiz yoki wav, mp3 faylidan yuklaşingiz mumkin.
+ Ovoz yozib oliş va modelni örgatiş uçun kompyuterga **mikrofon** ulangan bölişi kerak. Faqat fayl yuklasangiz ham mikrofon kerak, çunki örgatiş paytida atrofdagi fon şovqini yiğiladi.
+ Kompyuteringizga qarab, ovoz modelining yuklanişi uzoq davom etişi mumkin.
+ Ovoz modelida örgatiş şartlari alohida sozlanmaydi. Ma’lumotlarni kiritib, darhol örgatiş mumkin.

Ovoz modelini tanlasangiz, quyidagi örgatiş oynasi oçiladi.

![Ovoz modelini örgatiş oynasi](images/offline-model/speech-empty.png)

Avval modelga nom beramizmi? Çap yuqoridagi nom katagini bosib, model nomini kiriting. Kompyuterga bir neçta mikrofon ulangan bölsa, «Mikrofonni tanlaş» röyxatidan keraklisini tanlang.

#### ① Toifa yaratiş

Modelni örgatişning birinçi bosqiçi — ma’lumot kiritiş maydonini **toifalar** bilan töldiriş. Toifa — örganiladigan ma’lumotlar töplami va ularni tasniflaş mezoni. Kamida 2 ta toifa kerak, [Toifa qöşiş] tugmasini bosib, keragiça qöşiş mumkin.

Nom katagini bosib, toifaga nom bering. Model natija sifatida toifa nomini körsatadi, şuning uçun uni tuşunarli qilib nomlaş muhim.

Oçiladigan röyxatni bosib, ovozni qanday kiritişni tanlaş mumkin.
+ **Yozib oliş**: kompyuterga ulangan mikrofon bilan ovoz yozib olinadi. Yozuv uzunligini ma’lumot kiritiş maydonining yuqorisidagi «Uzunlik» orqali 1–3 soniya qilib belgilaş mumkin.
+ **Yuklaş**: ovoz fayllari yuklanadi. Fayl 10 MB dan oşmasligi kerak, wav va mp3 formatlari qöllab-quvvatlanadi. Bir neçta faylni birdan tanlaş ham mumkin.

Ovoz quyidagi tartibda yozib olinadi.

1. Mikrofon belgili tugmani bosib, ovozni yozib oling.
2. Ikki tomondagi qizil çiziqlarni surib, boşi va oxiridagi keraksiz qismlarni kesib taşlang.
3. [▶] tugmasini bosib, ovozni eşitib köring.
4. [Ma’lumotlarni yuboriş] tugmasini bossangiz, ovoz öng tomondagi röyxatga qöşiladi.

<img src="images/offline-model/speech-class.png" alt="Ovoz yozib olingan toifa qutisi" width="420" />

Har bir toifaga **kamida 5 ta ovoz** kiritiş kerak. Keraksiz ovoz ustiga siçqonça körsatkiçini olib borib, çiqqan [X] tugmasini bosib öçiriş mumkin.

![Ikki toifaga ovoz kiritilgan oyna](images/offline-model/speech-data.png)

#### ② Örgatiş

2 ta yoki undan köp toifaga kamida 5 tadan ovoz kiritilgandan keyin [Modelni örgatiş] tugmasini bosiş mumkin.

Örgatiş boşlanganda avval atrofdagi **fon şovqini** yiğiladi. Bu paytda örgatiladigan ovozlarni çiqarmay, odatdagidek jim kutib turing.

![Fon şovqini birga örgatilsa, odatdagi ovozlar xato tasniflanmasligini körsatuvçi rasm](images/offline-model/concept-noise.png)

Fon şovqinini Entry avtomatik ravişda birga örgatadi, uning uçun alohida toifa yaratiş şart emas.

#### ③ Natijani tekşiriş

Örgatiş tugagaç, natija maydonida ovoz yozib yoki yuklab, model yaxşi örganganini tekşiriş mumkin. «Yozib oliş»ni tanlab, öçirib-yoqgiçni yoqsangiz, mikrofonga kirayotgan ovoz real vaqtda tasniflanadi.

![Ovoz modelini örgatiş natijasi](images/offline-model/speech-result.png)

Har bir toifaga qançalik yaqinligini ustunli diagrammada solişturing!

#### ④ Modelni qöllaş

Natija yoqsa, öng yuqoridagi tugmalar orqali modeldan foydalaniş yoki uni saqlab qöyiş mumkin.

+ **Tatbiq etiş**: örgatilgan modelni loyihaga qöllaydi. Model bloklari sun’iy intellekt bloklari bölimida paydo böladi, model esa şu kompyuterdagi «Mening modellarim»ga avtomatik saqlanadi.
+ **Modelni faylga eksport qiliş**: modelni entmo fayli sifatida saqlaydi. Modelni boşqa kompyuterdagi oflayn Entry’ga köçirişda kerak böladi. «Öqitiş namunalarini kiritiş» belgilansa, boşqa kompyuterda ham qayta örgatiş mumkin, lekin fayl kattalaşadi. Namunalarga siz kiritgan ovozlar özgarişsiz tuşadi, şuning uçun faylni boşqalarga berişdan oldin unda şaxsiy ma’lumot yöqligini, albatta, tekşiring.

Örgatgandan keyin ma’lumotlar özgartirilsa, ikkala tugma yana faolsiz böladi. Özgartirilgan ma’lumotlar bilan yana bir marta örgating.

## 1. Örgatilgan model orqali tasniflaş

![block-ai-model-01](images/block-ai-model-01.png)

Ma’lumot kiritiş oynasini oçib, kiritilgan ma’lumotni örgatilgan model yordamida tasniflaydi.

<img src="images/offline-model/speech-popup.png" alt="Ovoz modelining ma’lumot kiritiş oynasi" width="420" />

Oynada ovoz mikrofon orqali **yozib olinadi**. Kerak bölsa, qizil çiziqlarni surib, ovozning boşi va oxirini kesing, [▶] tugmasi bilan eşitib köring, söng [Tatbiq etiş] tugmasini bosing — tasniflaş boşlanadi. Röyxatda «Yuklaş» körinsa ham, bu oynada hozirça fayl yuklab bölmaydi.

Oyna oçiq turganda bloklarning bajarilişi vaqtinça töxtaydi. Oynaning pastidagi tugmalar bilan loyihani töxtatiş yoki pauza qiliş ham mumkin.

Öng yuqoridagi [X] tugmasini bosib, ma’lumot kiritmasdan oynani yopiş ham mumkin.

## 2. Tasnif natijasi

![block-ai-model-03](images/block-ai-model-03.png)

Kiritilgan ma’lumotni örgatilgan model tasniflagan natijani qaytaradigan qiymat bloki.

Kiritilgan ma’lumotga eng öxşaş toifa nomini qaytaradi. Agar ma’lumot kiritilmagan bölsa, heç narsa qaytmaydi.

## 3. `[toifa]` ning işonçliligi

![block-ai-model-04](images/block-ai-model-04.png)

Kiritilgan ma’lumot tanlangan toifaga qançalik yaqinligini, ya’ni işonçlilik darajasini qaytaradigan qiymat bloki. Işonçlilik 0 dan 1 gaça bölgan son bölib, 1 ga yaqinlaşgani sari model natijaga şunça işonçi komil ekanini bildiradi.

Ma’lumot kiritilmagan bölsa, 0 qaytariladi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, işonçliligi olinadigan toifani tanlaş mumkin.

## 4. Tasnif natijasi `[toifa]` mi?

![block-ai-model-05](images/block-ai-model-05.png)

Kiritilgan ma’lumot tanlangan toifaga eng öxşaş bölsa rost, aks holda yolğon qiymat beradigan blok.

Ma’lumot kiritilmagan bölsa, har doim yolğon qiymat beradi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, natijasi tekşiriladigan toifani tanlaş mumkin.
