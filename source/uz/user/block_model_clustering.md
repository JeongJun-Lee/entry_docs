---
layout: page
title: "SI modellari > Klasterlaş: sonli model"
date: 2023-11-29 18:25:00
type: userGuide
category: "블록"
order: 37
---

![model_cluster_number](images/window/model/model_cluster_number.png)

Jadvaldagi sonli ma’lumotlarni **belgilangan sondagi (K ta) guruhga klasterlaydigan** modelni örgatadi.

Klaster modelining öziga xosligi — **nazorat qilinmaydigan örganiş** ekanida. Bunday örganişda modelga töğri javob (natija) aytilmasa ham böladi.

+ Tasniflaş va başorat modellarida «natija xususiyati»ni belgilaş kerak, klaster modelida esa bunday natija belgilanmaydi, faqat asosiy xususiyatlar tanlanadi.

Entry’dagi klasterlaş algoritmi — **k-örtaça (k-Means)**. Quyidagi rasmdagidek, markaz nuqtalari (bayroqçalar) qöyiladi, yaqin ma’lumotlar yiğiladi, markaz nuqtasi guruhning örtasiga köçiriladi. Bu amal markaz nuqtalari töxtaguniça takrorlanadi.

![Bayroqça qöyiş, yiğiliş va köçirişni takrorlaydigan k-örtaça algoritmi](images/offline-model/concept-kmeans.png)

#### Örgatişdan oldin: jadval qöşiş

Sonli model loyihaga qöşilgan **jadval** asosida örgatiladi. Avval «Data tahlili» bloklari bölimida [Jadval çaqiriş] tugmasini, söng [Jadval qöşiş] tugmasini bosib, örgatiş uçun kerakli jadvalni qöşing.

![Data tahlili bölimida avval Jadval çaqiriş, söng Jadval qöşiş bosilişi rasmi](images/offline-model/concept-data-menu.png)

Jadvalni tayyor jadvallardan tanlaş, CSV yoki XLS(X) faylini yuklaş yoki özingiz yangisini yaratiş mumkin. Fayl yuklaganda quyidagi tartibga amal qiling.

![Yuklab qöyiş bölimida faylni tanlab, Qöşiş bosilişi rasmi](images/offline-model/concept-file-upload.png)

+ Loyihada birorta ham jadval bölmasa, maşq qiliş uçun röyxatda «Iris guli ma’lumotlar töplami (namuna)» jadvali körsatiladi.
+ Örgatiş oynasi oçiq turganda jadval qöşgan yoki özgartirgan bölsangiz, jadvallar röyxati yonidagi yangilaş (🔄) tugmasini bosing.

#### ① Ma’lumot kiritiş

Sonli klaster modelini tanlasangiz, quyidagi örgatiş oynasi oçiladi. Avval modelga nom beramizmi? Çap yuqoridagi nom katagini bosib, model nomini kiriting.

![k-örtaça modelini örgatiş oynasi](images/offline-model/cluster-empty.png)

Oçiladigan röyxatni bosib, örgatiş uçun jadvalni tanlasangiz, uning ostida jadval xususiyatlari körinadi.

![Asosiy xususiyatlar va örgatiş şartlari belgilangan oyna](images/offline-model/cluster-data.png)

+ **Asosiy xususiyatlar**: ma’lumotlarni guruhlaşga asos böladigan xususiyatlar. Yuqorida körsatilgan xususiyatni bossangiz, asosiy xususiyatlarga qöşiladi, [×] bosilsa, çiqarib taşlanadi. Sonlardan iborat xususiyatni tanlang, böş kataklar bölsa, avval ularni töldiring. Kamida 1 ta asosiy xususiyat kerak. Asosiy xususiyat qiymatini bevosita kiritadigan bloklar **köpi bilan 6 ta** xususiyatni qöllab-quvvatlaydi, şuning uçun 6 tadan oşirmagan maqul.

#### ② Örgatiş

Örgatiş şartlarini belgilab, [Örgatişni boşlaş] tugmasini bosing.

+ **Klaster**: ma’lumotlar neçta guruhga bölinişini belgilaydi. 1 tadan 6 tagaça belgilaş mumkin, odatiy qiymat — 4. Jadval qatorlari soni klasterlar sonidan kam bölmasligi kerak.
+ **Sentroid**: klasterlarning boşlanğiç markaz nuqtalari qayerga qöyilişini belgilaydi.
  + `K-örtaça++ algoritmi` : markaz nuqtalari bir-biridan uzoqroq joylaştiriladi.
  + `Tasodifiy` : ixtiyoriy joylarga qöyiladi. Boşlanğiç joyga qarab har safar örgatganda natija farq qilişi mumkin.

#### ③ Natijani körib çiqiş

**Sinov** bölimida asosiy xususiyatlar qiymatini özingiz kiritib, [Natijani tekşiriş] tugmasini bossangiz, ma’lumot qaysi klasterga tegişli ekanini körasiz.

![Sinov bölimida klaster körsatilgan oyna](images/offline-model/cluster-test.png)

**Baholaş** bölimida har bir klasterning markaz nuqtasini köriş mumkin. Yangi ma’lumot eng yaqin markaz nuqtasining klasteriga tegişli böladi.

![Baholaş bölimidagi diagramma va klasterlar markaz nuqtalari](images/offline-model/cluster-eval.png)

Asosiy xususiyatlar 2 ta bölsa, klasterlar ranglar bilan ajratilgan nuqtali diagrammani ham köriş mumkin. Xususiyat 1 ta yoki 3 tadan köp bölsa, diagramma körinmaydi.

Model klasterlarga faqat raqam beradi. Har bir klaster qanday xususiyatga ega ekanini markaz nuqtasi qiymatlariga qarab bilib oling va özingiz nom bering!

#### ④ Modelni qöllaş

Natija yoqsa, öng yuqoridagi tugmalar orqali modeldan foydalaniş yoki uni saqlab qöyiş mumkin.

+ **Tatbiq etiş**: örgatilgan modelni loyihaga qöllaydi. Model bloklari sun’iy intellekt bloklari bölimida paydo böladi, model esa şu kompyuterdagi «Mening modellarim»ga avtomatik saqlanadi.
+ **Modelni faylga eksport qiliş**: modelni entmo fayli sifatida saqlaydi. Modelni boşqa kompyuterdagi oflayn Entry’ga köçirişda kerak böladi.

Örgatgandan keyin ma’lumotlar yoki örgatiş şartlari özgartirilsa, ikkala tugma yana faolsiz böladi. Özgartirilgan holatda yana bir marta örgating.

## 1. Modelini qayta örgatiş

![block-ai-model-clst-01](images/block-ai-model-clst-01.png)

Modelni qaytadan örgatadi. 

Model sozlamalari yoki ma’lumot olinadigan jadval özgartirilgan bölsa, modelni yangi holat asosida qayta örgatadi.

+ Jadvaldan xususiyat (ustun) öçirilsa yoki nomi özgartirilsa, modelni qayta örgatib bölmaydi. Bunday holda modelni örgatiş oynasida yangidan örgating.


## 2. Model örgatilganmi?

![block-ai-model-clst-02](images/block-ai-model-clst-02.png)

Modelning örgatilganlik holatini tekşiradigan mantiqiy blok.

Model örgatilgan bölsa «rost», örgatilayotgan yoki örgatilmagan bölsa «yolğon» qiymat beradi.


## 3. Modelni `[körsatiş]`

![block-ai-model-clst-03](images/block-ai-model-clst-03.png)

Modelning örgatiş holati oynasini bajariliş ekranida körsatadi yoki yaşiradi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, körsatiş yoki yaşiriş holatini tanlaş mumkin.


## 4. Model grafigi oynasini `[oçiş]`

![block-ai-model-clst-04](images/block-ai-model-clst-04.png)

Örgatişda kiritilgan ma’lumotlar va model guruhlagan klasterlarni ikki ölçamli koordinata tekisligida körsatadigan diagramma oynasini oçadi yoki yopadi.

Bu blok faqat asosiy xususiyatlar 2 ta bölganda körinadi. Xususiyat 1 ta yoki 3 tadan köp bölsa, ikki ölçamli tekislikda diagramma çizib bölmaydi. 

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, oçiş yoki yopişni tanlaş mumkin.


## 5. Klasterlar sonini `(10)` ta qilib özgartiriş

![block-ai-model-clst-05](images/block-ai-model-clst-05.png)

Klasterlar sonini kiritilgan qiymatga özgartiradi. 

Yangi klasterlar soni «Modelini qayta örgatiş» bloki bilan model qayta örgatilgandan keyin amal qiladi.


## 6. Markaz nuqtasi mezonini `[K-örtaça++ algoritmi]` ga özgartiriş

![block-ai-model-clst-06](images/block-ai-model-clst-06.png)

Klasterlarning boşlanğiç markaz nuqtasi mezonini tanlangan mezonga özgartiradi. 

Yangi mezon «Modelini qayta örgatiş» bloki bilan model qayta örgatilgandan keyin amal qiladi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, «K-örtaça++ algoritmi» yoki «Tasodifiy»ni tanlaş mumkin.


## 7. Klasterlar soni

![block-ai-model-clst-07](images/block-ai-model-clst-07.png)

Modeldagi klasterlar sonini qaytaradigan qiymat bloki.


## 8. `(1)`-klaster markaz nuqtasining `[asosiy xususiyat 1]` qiymati

![block-ai-model-clst-08](images/block-ai-model-clst-08.png)

Kiritilgan klaster markaz nuqtasining asosiy xususiyat qiymatini qaytaradigan qiymat bloki. 

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, modelni örgatişda belgilangan xususiyatlardan birini tanlaş mumkin.


## 9. asosiy xususiyat 1 `(10)` asosiy xususiyat 2 `(10)` klasteri

![block-ai-model-clst-09](images/block-ai-model-clst-09.png)

Asosiy xususiyatlar qiymatini kiritib, ma’lumot qaysi klasterga tegişli ekanini qaytaradigan qiymat bloki.

Qiymat son (klaster nomi) körinişida böladi.
