---
layout: page
title: "SI modellari > Tasniflaş: sonli model"
date: 2024-02-05 11:42:00
type: userGuide
category: "블록"
order: 35
---

Jadvaldagi sonli ma’lumotlarni toifalarga tasniflaydigan modelni örgatadi. Oflayn Entry’da törtta algoritmdan foydalaniş mumkin: **k-eng yaqin qöşni (kNN)**, **logistik regressiya**, **tayanç vektorlar maşinasi (SVM)** va **qaror daraxti**.

# I. Tasniflaş: sonli modelni örgatiş

Törtta algoritmning hammasida örgatiş tartibi bir xil. Bu yerda kNN modeli misolida körib çiqamiz.

#### Örgatişdan oldin: jadval qöşiş

Sonli model loyihaga qöşilgan **jadval** asosida örgatiladi. Avval «Data tahlili» bloklari bölimida [Jadval çaqiriş] tugmasini, söng [Jadval qöşiş] tugmasini bosib, örgatiş uçun kerakli jadvalni qöşing.

![Data tahlili bölimida avval Jadval çaqiriş, söng Jadval qöşiş bosilişi rasmi](images/offline-model/concept-data-menu.png)

Jadvalni tayyor jadvallardan tanlaş, CSV yoki XLS(X) faylini yuklaş yoki özingiz yangisini yaratiş mumkin. Fayl yuklaganda quyidagi tartibga amal qiling.

![Yuklab qöyiş bölimida faylni tanlab, Qöşiş bosilişi rasmi](images/offline-model/concept-file-upload.png)

+ Loyihada birorta ham jadval bölmasa, maşq qiliş uçun röyxatda «Iris guli ma’lumotlar töplami (namuna)» jadvali körsatiladi.
+ Örgatiş oynasi oçiq turganda jadval qöşgan yoki özgartirgan bölsangiz, jadvallar röyxati yonidagi yangilaş (🔄) tugmasini bosing.

#### ① Ma’lumot kiritiş

Sonli tasniflaş modelini tanlasangiz, quyidagi örgatiş oynasi oçiladi. Avval modelga nom beramizmi? Çap yuqoridagi nom katagini bosib, model nomini kiriting.

![kNN modelini örgatiş oynasining boşlanğiç körinişi](images/offline-model/knn-empty.png)

Oçiladigan röyxatni bosib, örgatiş uçun jadvalni tanlasangiz, uning ostida jadval xususiyatlari körinadi.

![Asosiy xususiyatlar va natija xususiyati belgilangan oyna](images/offline-model/knn-data.png)

+ **Asosiy xususiyatlar**: tasniflaşga asos böladigan xususiyatlar. Yuqorida körsatilgan xususiyatni bossangiz, asosiy xususiyatlarga qöşiladi, [×] bosilsa, çiqarib taşlanadi. Sonlardan iborat xususiyatni tanlang. Kamida 1 ta asosiy xususiyat kerak. Asosiy xususiyat qiymatini bevosita kiritadigan bloklar **köpi bilan 6 ta** xususiyatni qöllab-quvvatlaydi, şuning uçun 6 tadan oşirmagan maqul.
+ **Natija xususiyati (maqsad)**: model topişi kerak bölgan toifalar yozilgan xususiyat. Masalan, harorat va suğoriş soniga qarab ekin tavsiya qilinsa, «tavsiya etilgan ekin» natija xususiyati böladi.

#### ② Örgatiş

Asosiy xususiyatlar va natija xususiyati belgilangaç, örgatiş tugmasini bosiş mumkin. Darhol örgatiş ham, avval uning ostidagi **örgatiş şartlarini** özgartiriş ham mumkin. Örgatiş şartlari har bir algoritmda har xil, quyidagi algoritmlar tavsifiga qarang.

#### ③ Natijani körib çiqiş

**Sinov** bölimida asosiy xususiyatlar qiymatini özingiz kiritib, [Natijani tekşiriş] tugmasini bossangiz, model ma’lumotni qaysi toifaga kiritişini körasiz.

![Sinov bölimida natija körsatilgan oyna](images/offline-model/knn-test.png)

**Baholaş** bölimida model sifatini sonlarda köriş mumkin. Baholaş uçun örgatişda işlatilmay, alohida olib qöyilgan ma’lumotlar qöllanadi.

![Baholaş bölimidagi sifat körsatkiçlari va xatolar matritsasi](images/offline-model/knn-eval.png)

+ **Umumiy aniqlik**: barça ma’lumotlar içida töğri tasniflanganlari ulişi.
+ **Aniqlik**: biror toifaga kiritilganlar içida haqiqatan şu toifaga tegişlilari ulişi.
+ **Töliqlik**: aslida biror toifaga tegişli bölganlar içida model topa olganlari ulişi.
+ **F1-ball**: aniqlik va töliqlikni birga hisobga olgan qiymat.
+ **Xatolar matritsasi (Confusion Matrix)**: haqiqiy toifa va model belgilagan toifani jadvalda solişturadi. Diagonaldagi böyalgan kataklarda son qançalik katta bölsa, tasniflaş şunçalik yaxşi.

Ma’lumot kam bölsa, baholaşga ham atigi bir neçta ma’lumot tuşadi, şuning uçun bitta-ikkita xato ham qiymatni kuçli özgartiradi.

#### ④ Modelni qöllaş

Natija yoqsa, öng yuqoridagi tugmalar orqali modeldan foydalaniş yoki uni saqlab qöyiş mumkin.

+ **Tatbiq etiş**: örgatilgan modelni loyihaga qöllaydi. Model bloklari sun’iy intellekt bloklari bölimida paydo böladi, model esa şu kompyuterdagi «Mening modellarim»ga avtomatik saqlanadi.
+ **Modelni faylga eksport qiliş**: modelni entmo fayli sifatida saqlaydi. Modelni boşqa kompyuterdagi oflayn Entry’ga köçirişda kerak böladi.

Örgatgandan keyin ma’lumotlar yoki örgatiş şartlari özgartirilsa, ikkala tugma yana faolsiz böladi. Özgartirilgan holatda yana bir marta örgating.


-----


# II. Umumiy bloklar

## 1. Modelini qayta örgatiş

![block-model-clas](images/block-model-clas-01.png)

Modelni qaytadan örgatadi. 

Model sozlamalari yoki ma’lumot olinadigan jadval özgartirilgan bölsa, modelni yangi holat asosida qayta örgatadi.

+ Jadvaldan xususiyat (ustun) öçirilsa yoki nomi özgartirilsa, modelni qayta örgatib bölmaydi. Bunday holda modelni örgatiş oynasida yangidan örgating.


## 2. Model örgatilganmi?

![block-model-clas](images/block-model-clas-02.png)

Modelning örgatilganlik holatini tekşiradigan mantiqiy blok.

Model örgatilgan bölsa «rost», örgatilayotgan yoki örgatilmagan bölsa «yolğon» qiymat beradi.


## 3. Modelni `[körsatiş]`

![block-model-clas](images/block-model-clas-03.png)

Modelning örgatiş holati oynasini bajariliş ekranida körsatadi yoki yaşiradi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, körsatiş yoki yaşiriş holatini tanlaş mumkin.


## 4. asosiy xususiyat 1 `(10)` asosiy xususiyat 2 `(10)` ning tasnif natijasi

![block-model-clas](images/block-model-clas-04.png)

Asosiy xususiyatlar qiymatini bevosita kiritib, model aniqlagan toifani qaytaradigan qiymat bloki. 

Qiymat model toifasining nomi (matn) körinişida böladi. 

«asosiy xususiyat 1», «asosiy xususiyat 2» örnida modelni örgatişda tanlangan xususiyat nomlari körinadi. Asosiy xususiyatlar soniga qarab, qiymat kiritiladigan joylar soni ham köpayadi.


## 5. asosiy xususiyat 1 `(10)` asosiy xususiyat 2 `(10)` ning tasnif natijasi `[sinf 1]` mi?

![block-model-clas](images/block-model-clas-05.png)

Asosiy xususiyatlar qiymati bevosita kiritilganda tasnif natijasi tanlangan toifaga teng bölsa, «rost» qiymat beradigan mantiqiy blok.

«asosiy xususiyat 1», «asosiy xususiyat 2» örnida modelni örgatişda tanlangan xususiyat nomlari körinadi. Asosiy xususiyatlar soniga qarab, qiymat kiritiladigan joylar soni ham köpayadi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, toifani tanlaş mumkin.


-----


![model-knn](images/card/model-knn.png)

# III. Eng yaqin qöşni (kNN) algoritmi

Jadvaldagi sonli ma’lumotlarni eng yaqin qöşnilari (k ta) asosida toifalarga tasniflaydigan modelni örgatadi.

![Eng yaqin 3 qöşnining köpçiligiga qarab tasniflaş rasmi](images/offline-model/concept-knn.png)

Yangi ma’lumotga eng yaqin qöşnilar topiladi va ma’lumot ular orasida eng köp uçraydigan toifaga kiritiladi.

**Örgatiş şartlari**

![kNN modelini örgatiş oynasi](images/offline-model/knn-data.png)

+ **Qöşnilar soni**: neçta yaqin qöşni hisobga olinişini belgilaydi. Odatiy qiymat — 2. Qöşnilar juda kam bölsa, bitta ğayrioddiy ma’lumot ham natijani özgartirib yuborişi, juda köp bölsa, uzoqdagi ma’lumotlar ham natijaga ta’sir qilişi mumkin.


## 1. Model grafigi oynasini `[oçiş]`

![block-model-clas-knn](images/block-model-clas-knn-01.png)

Örgatişda kiritilgan ma’lumotlar va model aniqlagan toifalarni ikki ölçamli koordinata tekisligida körsatadigan diagramma oynasini oçadi yoki yopadi.

Bu blok faqat asosiy xususiyatlar 2 ta bölganda körinadi. Xususiyat 1 ta yoki 3 tadan köp bölsa, ikki ölçamli tekislikda diagramma çizib bölmaydi. 

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, oçiş yoki yopişni tanlaş mumkin.


## 2. Qöşnilar sonini `(10)` ga özgartiriş

![block-model-clas-knn](images/block-model-clas-knn-02.png)

Qöşnilar sonini kiritilgan qiymatga özgartiradi. 

Yangi qöşnilar soni «Modelini qayta örgatiş» bloki bilan model qayta örgatilgandan keyin amal qiladi.


## 3. asosiy xususiyat 1 `(10)` asosiy xususiyat 2 `(10)` ning `[sinf 1]` uçun `[Qöşnilar soni]`

![block-model-clas-knn](images/block-model-clas-knn-03.png)

Asosiy xususiyatlar qiymatini bevosita kiritib, tanlangan toifaga tegişli qöşnilar sonini qaytaradigan qiymat bloki. 

Qaytariladigan qiymat — son.

«asosiy xususiyat 1», «asosiy xususiyat 2» örnida modelni örgatişda tanlangan xususiyat nomlari körinadi. Asosiy xususiyatlar soniga qarab, qiymat kiritiladigan joylar soni ham köpayadi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) bosib, toifani tanlaş mumkin.

+ **Toifa**
  
  + `toifa xususiyatidagi barça elementlar`


-----


![model-lr](images/card/model-lr.png)

# IV. Logistik regressiya algoritmi

Jadvaldagi sonli ma’lumotlarni logistik regressiya algoritmi yordamida toifalarga tasniflaydigan modelni örgatadi.

![0 dan 1 gaça bölgan ehtimollikni 0,5 çegarasi böyiça ajratiş rasmi](images/offline-model/concept-logistic.png)

Har bir toifaga tegişli böliş ehtimoli 0 dan 1 gaça bölgan son sifatida hisoblanadi va ma’lumot ehtimoli eng katta toifaga kiritiladi.

**Örgatiş şartlari**

![Logistik regressiya modelini örgatiş oynasi](images/offline-model/logistic-data.png)

+ **Epoxalar (Epochs)**
  Kiritilgan barça ma’lumotlar neça marta takror örganilişini belgilaydi. Barça ma’lumotlarni bir marta örganib çiqiş 1 epoxa deyiladi.

  Bu bitta maşqlar kitobini neça marta işlab çiqişga öxşaydi. Bir marta işlaş kamlik qilişi, bir xil kitobni juda köp takrorlaş esa yangi masalalarni yeçiş qobiliyatini pasaytirişi mumkin.

+ **Paket hajmi (Batch Size)**
  Kiritilgan ma’lumotlar qançalik kiçik qismlarga bölib örganilişini belgilaydi.

  Bu maşqlar kitobidan bir martada beriladigan uy vazifasi hajmini belgilaşga öxşaydi. Hajm katta bölsa, kitob kam martada tugaydi, kiçik bölsa, köp martaga bölib işlanadi.

+ **Örganiş tezligi (Learning Rate)**
  Model har bir qadamda qançalik özgarişini belgilaydi.

  Bu eng yaxşi natija tomon qöyiladigan qadam kengligiga öxşaydi. Qadam juda kiçik bölsa, manzilga yetmasdan örgatiş tugab qolişi, juda katta bölsa, eng yaxşi natijadan ötib ketaveriş mumkin.

+ **Optimizator**
  Eng yaxşi natijani qidiriş usulini belgilaydi. `Adam` yoki `SGD` ni tanlaş mumkin.

+ **Tekşiriş nisbati (Validation Data Rate)**
  Kiritilgan ma’lumotlarning qança qismi modelni tekşirişga ajratilişini belgilaydi.

  Tekşiriş nisbati 0,3 bölsa, har 10 ta ma’lumotdan 7 tasi örgatişga, 3 tasi tekşirişga işlatiladi.

Epoxalar soni va örganiş tezligini birgalikda sozlagan yaxşi. Odatiy qiymatlarda (30 epoxa, örganiş tezligi 0,001) model yetarliça örganmasa, ikkalasini ham asta-sekin oşirib köring.

![Qadam juda kiçik, mos va juda katta bölgan holatlar taqqoslanişi](images/offline-model/concept-steps.png)

**Örgatiş jarayonini kuzatiş**

Örgatiş paytida «Örgatiş jarayoni» bölimida jarayonni grafikda kuzatiş mumkin. Gorizontal öqda epoxalar soni, vertikal öqda **acc** — örgatiş aniqligi, **val_acc** — tekşiriş aniqligi körsatiladi. Qiymat 1 ga qançalik yaqin bölsa, model şunçalik yaxşi tasniflaydi.

![Logistik regressiya modelining örgatiş jarayoni va bahosi](images/offline-model/logistic-eval.png)

+ Logistik regressiyada har safar örgatganda natija biroz farq qilişi mumkin. Aniqlik oşmasa, örgatiş şartlarini özgartiring yoki yana bir marta örgating.
+ Örgatiş uçun jadvalda kamida 5 ta qator bölişi kerak.


## 1. `[Örganiş tezligi]` örgatiş şartini `(10)` ga özgartiriş

![block-model-clas-lr](images/block-model-clas-lr-01.png)

Modelning örgatiş şartini özgartiradi.  

Yangi örgatiş şarti «Modelini qayta örgatiş» bloki bilan model qayta örgatilgandan keyin amal qiladi.

+ **Örgatiş şarti**
  
  + `Örganiş tezligi`, `Epoxa`, `Tekşiriş nisbati`


## 2. Optimallaştiriş algoritmini `[Adam]` ga özgartiriş

![block-model-clas-lr](images/block-model-clas-lr-02.png)

Modelning optimallaştiriş algoritmini özgartiradi.  

Yangi algoritm «Modelini qayta örgatiş» bloki bilan model qayta örgatilgandan keyin amal qiladi.


## 3. asosiy xususiyat 1 `(10)` asosiy xususiyat 2 `(10)` ning `[sinf 1]` ga bölgan ehtimoli

![block-model-clas-lr](images/block-model-clas-lr-03.png)

Kiritilgan ma’lumot tanlangan toifaga tegişli böliş ehtimolini qaytaradigan qiymat bloki.  

Qaytariladigan qiymat — son.


## 4. Modelning `[Umumiy aniqlik]` körsatkiçi

![block-model-clas-lr](images/block-model-clas-lr-04.png)

Modelning sifat körsatkiçini qaytaradigan qiymat bloki.

+ **Sifat körsatkiçlari**
  
  + `Umumiy aniqlik`, `F1-ball`, `Aniqlik`, `Töliqlik`


-----


![model-svm](images/card/model-svm.png)

# V. Tayanç vektorlar maşinasi (SVM) algoritmi

Jadvaldagi sonli ma’lumotlarni tayanç vektorlar maşinasi algoritmi yordamida toifalarga tasniflaydigan modelni örgatadi.

![Ikki qişloq orasidan eng keng yöl oçiş rasmi](images/offline-model/concept-svm.png)

Toifalar orasidan eng keng «yöl» oçiladi va şu yölning örtasi böyiça tasniflanadi.

**Örgatiş şartlari**

![SVM modelini örgatiş oynasi](images/offline-model/svm-data.png)

+ **C (Xarajat)**: xato tasniflangan ma’lumotlarga qançalik qattiq munosabatda bölişni belgilaydi. Odatiy qiymat — 1,0. Qiymat katta bölsa, örgatiş ma’lumotlarini iloji boriça töğri ajratişga intiladi, kiçik bölsa, ozroq xato qilsa ham kengroq yöl qidiradi.
+ **Yadro (Kernel)**: toifalarni ajratadigan çegaraning şaklini belgilaydi.
  + `Çiziqli` : töğri çegara bilan ajratadi.
  + `Polinom` : egri çegara bilan ajratadi. **Daraja** ham birga belgilanadi.
  + `RBF` : yanada erkin şakldagi çegara bilan ajratadi. **Gamma** qiymati ham birga belgilanadi.


## 1. `[C]` örgatiş şartini `(0.00001)` ga özgartiriş

![block-model-clas-svm](images/block-model-clas-svm-01.png)

Modelning örgatiş şartini özgartiradi.  

Yangi örgatiş şarti «Modelini qayta örgatiş» bloki bilan model qayta örgatilgandan keyin amal qiladi.

+ **Örgatiş şarti**
  
  + `C`


## 2. Yadroni çiziqli qilib özgartiriş

![block-model-clas-svm](images/block-model-clas-svm-02.png)

Örgatiş şartlaridan yadroni çiziqliga özgartiradi.  

Yangi örgatiş şarti «Modelini qayta örgatiş» bloki bilan model qayta örgatilgandan keyin amal qiladi.


## 3. Yadroni `[Polinom]` ga özgartiriş va `[Daraja]` ni `(3)` ga belgilaş

![block-model-clas-svm](images/block-model-clas-svm-03.png)

Örgatiş şartlaridan yadroni polinom yoki RBF ga özgartiradi.  

Polinom tanlansa, darajani, RBF tanlansa, gamma qiymatini belgilaş mumkin.  

Yangi örgatiş şarti «Modelini qayta örgatiş» bloki bilan model qayta örgatilgandan keyin amal qiladi.


## 4. Modelning `[Umumiy aniqlik]` körsatkiçi

![block-model-clas-svm](images/block-model-clas-svm-04.png)

Modelning sifat körsatkiçini qaytaradigan qiymat bloki.

+ **Sifat körsatkiçlari**
  
  + `Umumiy aniqlik`, `F1-ball`, `Aniqlik`, `Töliqlik`

-----


![model-tree](images/card/model-tree.png)

# VI. Qaror daraxti algoritmi

Jadvaldagi sonli ma’lumotlarni qaror daraxti algoritmi yordamida toifalarga tasniflaydigan modelni örgatadi.

![Savollarga ha yoki yöq deb javob berib, yöl tanlaş rasmi](images/offline-model/concept-tree.png)

«Harorat 22 darajadan yuqorimi?» kabi savollarga ha yoki yöq deb javob berib, toifani topib boradi.

**Örgatiş şartlari**

![Qaror daraxti modelini örgatiş oynasi](images/offline-model/tree-data.png)

+ **Maksimal daraxt çuqurligi**: savollar köpi bilan neça bosqiç davom etişini belgilaydi. Odatiy qiymat — 3. Juda çuqur bölsa, model faqat örgatiş ma’lumotlariga moslaşib qolişi mumkin.
+ **Har bir tugun uçun minimal namunalar**: tugunda qolgan ma’lumotlar soni şu qiymatdan oşmasa, tugun boşqa bölinmaydi. Odatiy qiymat — 5.
+ Örgatiş uçun jadvalda kamida 5 ta qator bölişi kerak.

**Daraxtni köriş**

Örgatiş tugagaç, [Daraxtni vizuallaştiriş] tugmasini bossangiz, model tuzgan savollarni rasmda körasiz.

![Örgatilgan daraxt körsatilgan oyna](images/offline-model/tree-modal.png)


## 1. `[Maksimal daraxt çuqurligi]` örganiş şartini `(10)` ga almaştiriş

![block-model-clas-tree](images/block-model-clas-tree-01.png)

Modelning örgatiş şartini özgartiradi.  

Yangi örgatiş şarti «Modelini qayta örgatiş» bloki bilan model qayta örgatilgandan keyin amal qiladi. Ikkala şart uçun ham 2 yoki undan katta qiymat kiriting.

+ **Örgatiş şarti**
  
  + `Maksimal daraxt çuqurligi`, `Ajratiş uçun minimal namunalar`


## 2. Örganilgan daraxtni `[oçiş]`

![block-model-clas-tree](images/block-model-clas-tree-02.png)

Örgatilgan daraxt körsatilgan oynani oçadi yoki yopadi.


## 3. Modelning `[Umumiy aniqlik]` körsatkiçi

![block-model-clas-tree](images/block-model-clas-tree-03.png)

Modelning sifat körsatkiçini qaytaradigan qiymat bloki.

+ **Sifat körsatkiçlari**
  
  + `Umumiy aniqlik`, `F1-ball`, `Aniqlik`, `Töliqlik`
