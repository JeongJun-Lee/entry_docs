---
layout: page
title: "SI modellari > Başorat: sonli model"
date: 2023-11-29 18:21:00
type: userGuide
category: "블록"
order: 36
---

![model_prediction_number](images/window/model/model_prediction_number.png)

Jadvaldagi sonli ma’lumotlar asosida **bir neçta xususiyatga qarab boşqa bir xususiyatni başorat qiladigan** çiziqli regressiya modelini örgatadi.

![Turini tanlaydigan tasniflaş va sonni topadigan başorat taqqoslanişi](images/offline-model/concept-kind.png)

Tasniflaş modeli tayyor javoblardan birini tanlasa, başorat modeli sonni topadi. U avval ma’lumotlarni eng yaxşi ifodalaydigan töğri çiziqni topadi, söng şu çiziq yordamida yangi qiymatni başorat qiladi.

![Nuqtalar örtasidan ötgan töğri çiziq bilan savdo hajmini başorat qiliş rasmi](images/offline-model/concept-line.png)

#### Örgatişdan oldin: jadval qöşiş

Sonli model loyihaga qöşilgan **jadval** asosida örgatiladi. Avval «Data tahlili» bloklari bölimida [Jadval çaqiriş] tugmasini, söng [Jadval qöşiş] tugmasini bosib, örgatiş uçun kerakli jadvalni qöşing.

![Data tahlili bölimida avval Jadval çaqiriş, söng Jadval qöşiş bosilişi rasmi](images/offline-model/concept-data-menu.png)

Jadvalni tayyor jadvallardan tanlaş, CSV yoki XLS(X) faylini yuklaş yoki özingiz yangisini yaratiş mumkin. Fayl yuklaganda quyidagi tartibga amal qiling.

![Yuklab qöyiş bölimida faylni tanlab, Qöşiş bosilişi rasmi](images/offline-model/concept-file-upload.png)

+ Loyihada birorta ham jadval bölmasa, maşq qiliş uçun röyxatda «Iris guli ma’lumotlar töplami (namuna)» jadvali körsatiladi.
+ Örgatiş oynasi oçiq turganda jadval qöşgan yoki özgartirgan bölsangiz, jadvallar röyxati yonidagi yangilaş (🔄) tugmasini bosing.

#### ① Ma’lumot kiritiş

Sonli başorat modelini tanlasangiz, quyidagi örgatiş oynasi oçiladi. Avval modelga nom beramizmi? Çap yuqoridagi nom katagini bosib, model nomini kiriting.

![Çiziqli regressiya modelini örgatiş oynasi](images/offline-model/reg-empty.png)

Oçiladigan röyxatni bosib, örgatiş uçun jadvalni tanlasangiz, uning ostida jadval xususiyatlari körinadi.

![Asosiy xususiyatlar va natija xususiyati belgilangan oyna](images/offline-model/reg-data.png)

+ **Asosiy xususiyatlar**: xususiyatlar içida «sabab»ga mos keladiganlari. Ilmiyroq aytganda, bular «erkli özgaruvçi» yoki «tuşuntiruvçi özgaruvçi». Yuqorida körsatilgan xususiyatni bossangiz, asosiy xususiyatlarga qöşiladi, [×] bosilsa, çiqarib taşlanadi. Sonlardan iborat xususiyatni tanlang. Kamida 1 ta asosiy xususiyat kerak. Asosiy xususiyat qiymatini bevosita kiritadigan bloklar **köpi bilan 6 ta** xususiyatni qöllab-quvvatlaydi, şuning uçun 6 tadan oşirmagan maqul.
  + Masalan, biror hududdagi uylarning «qurilgan yili», «bekatgaça masofa» va «maydoni» asosiy xususiyatlar deb olinsin.
+ **Natija xususiyati (maqsad)**: «natija»ga mos keladigan xususiyat, boşqaça aytganda, «erksiz özgaruvçi». Natija xususiyati ham sonlardan iborat bölişi kerak.
  + Uyning «oylik ijara haqi» natija xususiyati qilib olinsa, örgatilgan model «qurilgan yili», «bekatgaça masofa» va «maydoni»ga qarab ijara haqini başorat qila oladi.

#### ② Örgatiş

Asosiy xususiyatlar va natija xususiyati belgilangaç, [Modelni örgatiş] tugmasini bosiş mumkin. Darhol örgatiş ham, avval «Giperparametrlar» bölimida **örgatiş şartlarini** özgartiriş ham mumkin.

+ **Epoxalar (Epochs)**
  Kiritilgan barça ma’lumotlar neça marta takror örganilişini belgilaydi. Barça ma’lumotlarni bir marta örganib çiqiş 1 epoxa deyiladi.

  Bu bitta maşqlar kitobini neça marta işlab çiqişga öxşaydi. Bir marta işlaş kamlik qilişi, bir xil kitobni juda köp takrorlaş esa yangi masalalarni yeçiş qobiliyatini pasaytirişi mumkin.

+ **Paket hajmi (Batch Size)**
  Kiritilgan ma’lumotlar qançalik kiçik qismlarga bölib örganilişini belgilaydi.

  Bu maşqlar kitobidan bir martada beriladigan uy vazifasi hajmini belgilaşga öxşaydi. Hajm katta bölsa, kitob kam martada tugaydi, kiçik bölsa, köp martaga bölib işlanadi.

+ **Örganiş tezligi (Learning Rate)**
  Model har bir qadamda qançalik özgarişini belgilaydi.

  Bu eng yaxşi natija tomon qöyiladigan qadam kengligiga öxşaydi. Qadam juda kiçik bölsa, manzilga yetmasdan örgatiş tugab qolişi, juda katta bölsa, eng yaxşi natijadan ötib ketaveriş mumkin.

+ **Tekşiriş nisbati (Validation Data Rate)**
  Kiritilgan ma’lumotlarning qança qismi modelni tekşirişga ajratilişini belgilaydi. 0,1 dan 0,9 gaça belgilaş mumkin.

  Tekşiriş nisbati 0,3 bölsa, har 10 ta ma’lumotdan 7 tasi örgatişga, 3 tasi tekşirişga işlatiladi.

Örgatiş paytida «Örgatiş jarayoni» bölimida jarayonni grafikda kuzatiş mumkin. Başorat modelining grafigi aniqlikni emas, **xatolikni** körsatadi. Gorizontal öqda epoxalar soni, vertikal öqda **loss** — örgatiş xatoligi, **val_loss** — tekşiriş xatoligi körsatiladi. Xatolik 0 ga qançalik yaqin bölsa, model şunçalik aniq.

#### ③ Natijani körib çiqiş

**Sinov** bölimida asosiy xususiyatlar qiymatini özingiz kiritib, [Natijani tekşiriş] tugmasini bossangiz, başorat qiymatini körasiz.

![Sinov bölimida başorat qiymati körsatilgan oyna](images/offline-model/reg-test.png)

**Baholaş** bölimida model sifati va model tuzgan regressiya tenglamasini köriş mumkin.

![Baholaş bölimidagi sifat körsatkiçlari, regressiya çiziği va tenglamasi](images/offline-model/reg-eval.png)

+ **R² (Determinatsiya koeffitsienti)**: model ma’lumotlarni qançalik yaxşi tuşuntirişini körsatadi. 1 ga qançalik yaqin bölsa, şunça yaxşi.
+ **MSE (Örtaça kvadratik xato)**: haqiqiy va başorat qiymatlari farqi kvadratlarining örtaçasi. Qançalik kiçik bölsa, şunça yaxşi.
+ **MAE (Örtaça mutlaq xato)**: haqiqiy va başorat qiymatlari örtaça qançaga farq qilişini körsatadi. Qançalik kiçik bölsa, şunça yaxşi.
+ **RMSE**: MSE ning kvadrat ildizi. Qançalik kiçik bölsa, şunça yaxşi.
+ **Regressiya tenglamasi**: asosiy xususiyatlar qiymatini qöyib, başorat qiymatini topiş mumkin bölgan tenglama. Asosiy xususiyatlar soniga qarab X lar soni ham köpayadi.

Asosiy xususiyat 1 ta bölsa, nuqtali diagramma va regressiya çiziğini (tenglama böyiça çizilgan töğri çiziqni) ham köriş mumkin. Regressiya çiziği ma’lumotlarga mos kelişini tekşirib köring! Asosiy xususiyatlar 2 ta yoki undan köp bölsa, uni ikki ölçamda çizib bölmaydi, şuning uçun diagramma körinmaydi.

#### ④ Modelni qöllaş

Natija yoqsa, öng yuqoridagi tugmalar orqali modeldan foydalaniş yoki uni saqlab qöyiş mumkin.

+ **Tatbiq etiş**: örgatilgan modelni loyihaga qöllaydi. Model bloklari sun’iy intellekt bloklari bölimida paydo böladi, model esa şu kompyuterdagi «Mening modellarim»ga avtomatik saqlanadi.
+ **Modelni faylga eksport qiliş**: modelni entmo fayli sifatida saqlaydi. Modelni boşqa kompyuterdagi oflayn Entry’ga köçirişda kerak böladi.

Örgatgandan keyin ma’lumotlar yoki örgatiş şartlari özgartirilsa, ikkala tugma yana faolsiz böladi. Özgartirilgan holatda yana bir marta örgating.

## 1. Modelini qayta örgatiş

![block-ai-model-prdc-01](images/block-ai-model-prdc-01.png)

Modelni qaytadan örgatadi. 

Model sozlamalari yoki ma’lumot olinadigan jadval özgartirilgan bölsa, modelni yangi holat asosida qayta örgatadi.

+ Jadvaldan xususiyat (ustun) öçirilsa yoki nomi özgartirilsa, modelni qayta örgatib bölmaydi. Bunday holda modelni örgatiş oynasida yangidan örgating.


## 2. Model örgatilganmi?

![block-ai-model-prdc-02](images/block-ai-model-prdc-02.png)

Modelning örgatilganlik holatini tekşiradigan mantiqiy blok.

Model örgatilgan bölsa «rost», örgatilayotgan yoki örgatilmagan bölsa «yolğon» qiymat beradi.


## 3. Modelni `[körsatiş]`

![block-ai-model-prdc-03](images/block-ai-model-prdc-03.png)

Modelning örgatiş holati oynasini bajariliş ekranida körsatadi yoki yaşiradi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, körsatiş yoki yaşiriş holatini tanlaş mumkin.


## 4. Model grafigi oynasini `[oçiş]`

![block-ai-model-prdc-04](images/block-ai-model-prdc-04.png)

Örgatişda kiritilgan ma’lumotlar va model topgan regressiya çiziğini ikki ölçamli koordinata tekisligida körsatadigan diagramma oynasini oçadi yoki yopadi.

Asosiy xususiyatlar 2 ta yoki undan köp bölsa, model diagrammasini ikki ölçamli tekislikda çizib bölmaydi, şuning uçun bu blok körinmaydi. 

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, oçiş yoki yopişni tanlaş mumkin.


## 5. `[Örganiş tezligi]` örgatiş şartini `(10)` ga özgartiriş

![block-ai-model-prdc-05](images/block-ai-model-prdc-05.png)

Tanlangan örgatiş şartini kiritilgan qiymatga özgartiradi.

Yangi örgatiş şarti «Modelini qayta örgatiş» bloki bilan model qayta örgatilgandan keyin amal qiladi.

Epoxa 1 dan kiçik yoki butun bölmagan son bölsa, örganiş tezligi 0 dan katta bölmasa yoki tekşiriş nisbati 0,1–0,9 oraliğidan çiqsa, şart notöğri hisoblanadi va loyiha işga tuşganda xatolik yuz beradi.

+ **Örgatiş şarti**
  + `Örganiş tezligi`, `Epoxa`, `Tekşiriş nisbati`


## 6. asosiy xususiyat 1 `(10)` ning başorat qiymati

![block-ai-model-prdc-06](images/block-ai-model-prdc-06.png)

Asosiy xususiyat qiymatini kiritib, model başorat qilgan qiymatni qaytaradigan qiymat bloki. 

Qiymat son körinişida böladi.

«asosiy xususiyat 1» örnida modelni örgatişda tanlangan xususiyat nomi körinadi. Asosiy xususiyatlar soniga qarab, qiymat kiritiladigan joylar soni ham köpayadi.


## 7. Determinatsiya koeffitsienti

![block-ai-model-prdc-07](images/block-ai-model-prdc-07.png)

Modelning determinatsiya koeffitsientini qaytaradigan qiymat bloki. 

Bu qiymat model qançalik yaxşi başorat qilişini, ya’ni modelning tuşuntiriş kuçini ifodalaydi. Lekin u modelning aniqligi bilan aynan bir xil emas, foydalanganda şuni hisobga oling.
