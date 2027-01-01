---
layout: page
title: "JI modelleri > Boljaw: sanlı model"
date: 2023-11-29 18:21:00
type: userGuide
category: "블록"
order: 36
---

![model_prediction_number](images/window/model/model_prediction_number.png)

Kestedegi sanlı maǵlıwmatlar tiykarında **bir neshe qásiyetke qarap basqa bir qásiyetti boljaytuǵın** sızıqlı regressiya modelin úyretedi.

![Túrin tańlaytuǵın klassifikaciya hám sandı tabatuǵın boljawdı salıstırıw](images/offline-model/concept-kind.png)

Klassifikaciya modeli tayar juwaplardan birin tańlasa, boljaw modeli sandı tabadı. Ol aldın maǵlıwmatlardı eń jaqsı súwretleytuǵın tuwrı sızıqtı tabadı, soń usı sızıq járdeminde jańa mánisti boljaydı.

![Noqatlar ortasınan ótken tuwrı sızıq penen satıw kólemin boljaw súwreti](images/offline-model/concept-line.png)

#### Úyretiwden aldın: keste qosıw

Sanlı model joybarǵa qosılǵan **keste** tiykarında úyretiledi. Aldın «Data tahlili» blokları bóliminde [Вызовать таблицу] (keste shaqırıw) túymesin, soń [Jadval qo'shish] (keste qosıw) túymesin basıp, úyretiw ushın kerekli kesteni qosıń.

![Maǵlıwmatlardı analizlew bóliminde aldın keste shaqırıw, soń keste qosıw túymesi basılıwı súwreti](images/offline-model/concept-data-menu.png)

Kesteni tayar kestelerden tańlaw, CSV yamasa XLS(X) faylın júklew yamasa ózińiz jańasın jaratıw múmkin. Fayl júklegende tómendegi tártipke ámel etiń.

![Fayl júklew bóliminde fayldı tańlap, qosıw túymesi basılıwı súwreti](images/offline-model/concept-file-upload.png)

+ Joybarda birde-bir keste bolmasa, shınıǵıw ushın dizimde «Iris gúl maǵlıwmatlar toplamı (úlgi)» kestesi kórsetiledi.
+ Úyretiw aynası ashıq turǵanda keste qosqan yamasa ózgertken bolsańız, kesteler dizimi janındaǵı jańalaw (🔄) túymesin basıń.

#### ① Maǵlıwmat kirgiziw

Sanlı boljaw modelin tańlasańız, tómendegi úyretiw aynası ashıladı. Aldın modelge at beremiz be? Shep joqarıdaǵı at ketekshesin basıp, model atın kirgiziń.

![Sızıqlı regressiya modelin úyretiw aynası](images/offline-model/reg-empty.png)

Ashılatuǵın dizimdi basıp, úyretiw ushın kesteni tańlasańız, onıń astında keste qásiyetleri kórinedi.

![Tiykarǵı belgiler hám nátiyje belgisi belgilengen ayna](images/offline-model/reg-data.png)

+ **Tiykarǵı belgiler (qásiyetler)**: qásiyetler ishinde «sebep»ke sáykes keletuǵınları. Ilimiyirek aytqanda, bular «erkli ózgeriwshi» yamasa «túsindiriwshi ózgeriwshi». Joqarıda kórsetilgen qásiyetti bassańız, tiykarǵı belgilerge qosıladı, [×] basılsa, shıǵarıp taslanadı. Sanlardan ibarat qásiyetti tańlań. Keminde 1 tiykarǵı belgi kerek. Tiykarǵı belgi mánisin tikkeley kirgizetuǵın bloklar **kóbi menen 6** belgini qollap-quwatlaydı, sonlıqtan 6 dan asırmaǵan maqul.
  + Mısalı, bir aymaqtaǵı úylerdiń «qurılǵan jılı», «stanciyaǵa shekemgi aralıq» hám «maydanı» tiykarǵı belgiler dep alınsın.
+ **Nátiyje belgisi (maqset)**: «nátiyje»ge sáykes keletuǵın qásiyet, basqasha aytqanda, «erksiz ózgeriwshi». Nátiyje belgisi de sanlardan ibarat bolıwı kerek.
  + Úydiń «aylıq ijara haqısı» nátiyje belgisi etip alınsa, úyretilgen model «qurılǵan jılı», «stanciyaǵa shekemgi aralıq» hám «maydanı»na qarap ijara haqısın boljay aladı.

#### ② Úyretiw

Tiykarǵı belgiler hám nátiyje belgisi belgilengennen keyin [Modeldi úyretiw] túymesin basıw múmkin. Dárhal úyretiw de, aldın «Giperparametrler» bóliminde **úyretiw shártlerin** ózgertiw de múmkin.

+ **Epoxalar (Epochs)**
  Kirgizilgen barlıq maǵlıwmatlar neshe ret tákirar úyreniletuǵının belgileydi. Barlıq maǵlıwmatlardı bir ret úyrenip shıǵıw 1 epoxa dep ataladı.

  Bul bir shınıǵıwlar kitabın neshe ret islep shıǵıwǵa uqsaydı. Bir ret islew azlıq etiwi, birdey kitaptı júdá kóp tákirarlaw bolsa jańa máselelerdi sheshiw qábiletin páseytiwi múmkin.

+ **Paket kólemi (Batch Size)**
  Kirgizilgen maǵlıwmatlar qanshelli kishi bóleklerge bólip úyreniletuǵının belgileydi.

  Bul shınıǵıwlar kitabınan bir ret beriletuǵın úy tapsırması kólemin belgilewge uqsaydı. Kólem úlken bolsa, kitap az retten tamamlanadı, kishi bolsa, kóp retke bólip islenedi.

+ **Úyreniw tezligi (Learning Rate)**
  Model hár bir qádemde qanshelli ózgeretuǵının belgileydi.

  Bul eń jaqsı nátiyjege qaray qoyılatuǵın qádem keńligine uqsaydı. Qádem júdá kishi bolsa, mánzilge jetpesten úyretiw tamamlanıp qalıwı, júdá úlken bolsa, eń jaqsı nátiyjeden ótip kete beriwi múmkin.

+ **Tekseriw nisbatı (Validation Data Rate)**
  Kirgizilgen maǵlıwmatlardıń qansha bólegi modeldi tekseriwge ajıratılatuǵının belgileydi. 0,1 den 0,9 ǵa shekem belgilew múmkin.

  Tekseriw nisbatı 0,3 bolsa, hár 10 maǵlıwmattan 7 si úyretiwge, 3 i tekseriwge paydalanıladı.

Úyretiw waqtında «Úyretiw barısı» bóliminde processti grafikte baqlaw múmkin. Boljaw modeliniń grafigi anıqlıqtı emes, **qátelikti** kórsetedi. Gorizontal kósherde epoxalar sanı, vertikal kósherde **loss** — úyretiw qáteligi, **val_loss** — tekseriw qáteligi kórsetiledi. Qátelik 0 ge qanshelli jaqın bolsa, model sonshelli anıq.

#### ③ Nátiyjeni kórip shıǵıw

**Sınaw** bóliminde tiykarǵı belgiler mánisin ózińiz kirgizip, [Nátiyjeni tekseriw] túymesin bassańız, boljaw mánisin kóresiz.

![Sınaw bóliminde boljaw mánisi kórsetilgen ayna](images/offline-model/reg-test.png)

**Baha** bóliminde model sapasın hám model dúzgen regressiya teńlemesin kóriw múmkin.

![Baha bólimindegi sapa kórsetkishleri, regressiya sızıǵı hám teńlemesi](images/offline-model/reg-eval.png)

+ **R² (Anıqlaw koeffitsienti)**: model maǵlıwmatlardı qanshelli jaqsı túsindiretuǵının kórsetedi. 1 ge qanshelli jaqın bolsa, sonsha jaqsı.
+ **MSE (Ortasha kvadrat qáte)**: haqıyqıy hám boljaw mánisleri ayırması kvadratlarınıń ortashası. Qanshelli kishi bolsa, sonsha jaqsı.
+ **MAE (Ortasha absolyut qáte)**: haqıyqıy hám boljaw mánisleri ortasha qanshaǵa ayırılatuǵının kórsetedi. Qanshelli kishi bolsa, sonsha jaqsı.
+ **RMSE**: MSE niń kvadrat tamırı. Qanshelli kishi bolsa, sonsha jaqsı.
+ **Regressiya teńlemesi**: tiykarǵı belgiler mánisin qoyıp, boljaw mánisin tabıwǵa bolatuǵın teńleme. Tiykarǵı belgiler sanına qaray X lar sanı da kóbeyedi.

Tiykarǵı belgi 1 bolsa, noqatlı diagramma hám regressiya sızıǵın (teńleme boyınsha sızılǵan tuwrı sızıqtı) da kóriw múmkin. Regressiya sızıǵı maǵlıwmatlarǵa sáykes keletuǵının tekserip kóriń! Tiykarǵı belgiler 2 yamasa onnan kóp bolsa, onı eki ólshemde sızıwǵa bolmaydı, sonlıqtan diagramma kórinbeydi.

#### ④ Modeldi qollanıw

Nátiyje unasa, oń joqarıdaǵı túymeler arqalı modeldi paydalanıw yamasa saqlap qoyıw múmkin.

+ **Qollanıw**: úyretilgen modeldi joybarǵa qollanadı. Model blokları jasalma intellekt blokları bóliminde payda boladı, model bolsa usı kompyuterdegi «Meniń modellerim»ge avtomat túrde saqlanadı.
+ **Modeldi faylǵa eksport qılıw**: modeldi entmo faylı retinde saqlaydı. Modeldi basqa kompyuterdegi offlayn Entry’ge kóshiriwde kerek boladı.

Úyretkennen keyin maǵlıwmatlar yamasa úyretiw shártleri ózgertilse, eki túyme de qayta islemeytuǵın halatqa ótedi. Ózgertilgen halatta jáne bir ret úyretiń.

## 1. Modeldi qayta úyretiw

![block-ai-model-prdc-01](images/block-ai-model-prdc-01.png)

Modeldi qaytadan úyretedi. 

Model sazlawları yamasa maǵlıwmat alınatuǵın keste ózgertilgen bolsa, modeldi jańa halat tiykarında qayta úyretedi.

+ Kesteden qásiyet (baǵana) óshirilse yamasa atı ózgertilse, modeldi qayta úyretiwge bolmaydı. Bunday jaǵdayda modeldi úyretiw aynasında jańadan úyretiń.


## 2. Model úyretilgen be?

![block-ai-model-prdc-02](images/block-ai-model-prdc-02.png)

Modeldiń úyretilgenlik halatın tekseretuǵın logikalıq blok.

Model úyretilgen bolsa «ras», úyretilip atırǵan yamasa úyretilmegen bolsa «jalǵan» mánisin beredi.


## 3. Modeldi `[Kórsetiw]`

![block-ai-model-prdc-03](images/block-ai-model-prdc-03.png)

Modeldiń úyretiliw halatı aynasın orınlanıw ekranında kórsetedi yamasa jasıradı.

Ashılatuǵın dizimdi (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) basıp, kórsetiw yamasa jasırıw halatın tańlaw múmkin.


## 4. Model diagramması aynasın `[Ashıw]`

![block-ai-model-prdc-04](images/block-ai-model-prdc-04.png)

Úyretiwde kirgizilgen maǵlıwmatlardı hám model tapqan regressiya sızıǵın eki ólshemli koordinata tegisliginde kórsetetuǵın diagramma aynasın ashadı yamasa jabadı.

Tiykarǵı qásiyetler 2 yamasa onnan kóp bolsa, model diagrammasın eki ólshemli tegislikte sızıwǵa bolmaydı, sonlıqtan bul blok kórinbeydi. 

Ashılatuǵın dizimdi (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) basıp, ashıw yamasa jabıwdı tańlaw múmkin.


## 5. `[Úyreniw tezligi]` úyretiw shártin `(10)` ge ózgertiw

![block-ai-model-prdc-05](images/block-ai-model-prdc-05.png)

Tańlanǵan úyretiw shártin kirgizilgen mániske ózgertedi.

Jańa úyretiw shárti «Modeldi qayta úyretiw» blogı menen model qayta úyretilgennen keyin kúshke kiredi.

Epoxa 1 den kishi yamasa pútin emes san bolsa, úyreniw tezligi 0 den úlken bolmasa yamasa tekseriw nisbatı 0,1–0,9 aralıǵınan shıqsa, shárt nadurıs esaplanadı hám joybar iske túskende qátelik júz beredi.

+ **Úyretiw shárti**
  + `Úyreniw tezligi`, `Epoxa`, `Tekseriw nisbatı`


## 6. Boljaǵan mánis: tiykarǵı qásiyet 1 `(10)`

![block-ai-model-prdc-06](images/block-ai-model-prdc-06.png)

Tiykarǵı qásiyet mánisin kirgizip, model boljaǵan mánisti qaytaratuǵın mánis blogı. 

Mánis san kórinisinde boladı.

«tiykarǵı qásiyet 1» ornında modeldi úyretiwde tańlanǵan qásiyet atı kórinedi. Tiykarǵı qásiyetler sanına qaray, mánis kirgiziletuǵın orınlar sanı da kóbeyedi.


## 7. Anıqlaw koeffitsienti

![block-ai-model-prdc-07](images/block-ai-model-prdc-07.png)

Modeldiń anıqlaw koeffitsientin qaytaratuǵın mánis blogı. 

Bul mánis model qanshelli jaqsı boljaytuǵının, yaǵnıy modeldiń túsindiriw kúshin ańlatadı. Biraq ol modeldiń anıqlıǵı menen dál birdey emes, paydalanǵanda usını esapqa alıń.
