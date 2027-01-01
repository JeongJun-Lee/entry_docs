---
layout: page
title: "JI modelleri > Klassifikaciya: sanlı model"
date: 2024-02-05 11:42:00
type: userGuide
category: "블록"
order: 35
---

Kestedegi sanlı maǵlıwmatlardı klasslarǵa klassifikaciyalaytuǵın modeldi úyretedi. Offlayn Entry’de tórt algoritmdi paydalanıw múmkin: **k-eń jaqın qońsılar (kNN)**, **logistikalıq regressiya**, **tayanısh vektorlar mashinası (SVM)** hám **qarar teregi**.

# I. Klassifikaciya: sanlı modeldi úyretiw

Tórt algoritmniń barlıǵında úyretiw tártibi birdey. Bul jerde kNN modeli mısalında kórip shıǵamız.

#### Úyretiwden aldın: keste qosıw

Sanlı model joybarǵa qosılǵan **keste** tiykarında úyretiledi. Aldın «Data tahlili» blokları bóliminde [Вызовать таблицу] (keste shaqırıw) túymesin, soń [Jadval qo'shish] (keste qosıw) túymesin basıp, úyretiw ushın kerekli kesteni qosıń.

![Maǵlıwmatlardı analizlew bóliminde aldın keste shaqırıw, soń keste qosıw túymesi basılıwı súwreti](images/offline-model/concept-data-menu.png)

Kesteni tayar kestelerden tańlaw, CSV yamasa XLS(X) faylın júklew yamasa ózińiz jańasın jaratıw múmkin. Fayl júklegende tómendegi tártipke ámel etiń.

![Fayl júklew bóliminde fayldı tańlap, qosıw túymesi basılıwı súwreti](images/offline-model/concept-file-upload.png)

+ Joybarda birde-bir keste bolmasa, shınıǵıw ushın dizimde «Iris gúl maǵlıwmatlar toplamı (úlgi)» kestesi kórsetiledi.
+ Úyretiw aynası ashıq turǵanda keste qosqan yamasa ózgertken bolsańız, kesteler dizimi janındaǵı jańalaw (🔄) túymesin basıń.

#### ① Maǵlıwmat kirgiziw

Sanlı klassifikaciya modelin tańlasańız, tómendegi úyretiw aynası ashıladı. Aldın modelge at beremiz be? Shep joqarıdaǵı at ketekshesin basıp, model atın kirgiziń.

![kNN modelin úyretiw aynasınıń baslanǵısh kórinisi](images/offline-model/knn-empty.png)

Ashılatuǵın dizimdi basıp, úyretiw ushın kesteni tańlasańız, onıń astında keste qásiyetleri kórinedi.

![Tiykarǵı belgiler hám nátiyje belgisi belgilengen ayna](images/offline-model/knn-data.png)

+ **Tiykarǵı belgiler (qásiyetler)**: klassifikaciyaǵa tiykar bolatuǵın qásiyetler. Joqarıda kórsetilgen qásiyetti bassańız, tiykarǵı belgilerge qosıladı, [×] basılsa, shıǵarıp taslanadı. Sanlardan ibarat qásiyetti tańlań. Keminde 1 tiykarǵı belgi kerek. Tiykarǵı belgi mánisin tikkeley kirgizetuǵın bloklar **kóbi menen 6** belgini qollap-quwatlaydı, sonlıqtan 6 dan asırmaǵan maqul.
+ **Nátiyje belgisi (maqset)**: model tabıwı kerek bolǵan klasslar jazılǵan qásiyet. Mısalı, temperatura hám suwǵarıw sanına qarap egin usınılsa, «usınılǵan egin» nátiyje belgisi boladı.

#### ② Úyretiw

Tiykarǵı belgiler hám nátiyje belgisi belgilengennen keyin úyretiw túymesin basıw múmkin. Dárhal úyretiw de, aldın onıń astındaǵı **úyretiw shártlerin** ózgertiw de múmkin. Úyretiw shártleri hár bir algoritmde hár túrli, tómendegi algoritmler sıpatlamasına qarań.

#### ③ Nátiyjeni kórip shıǵıw

**Sınaw** bóliminde tiykarǵı belgiler mánisin ózińiz kirgizip, [Nátiyjeni tekseriw] túymesin bassańız, model maǵlıwmattı qaysı klassqa kirgiziwin kóresiz.

![Sınaw bóliminde nátiyje kórsetilgen ayna](images/offline-model/knn-test.png)

**Baha** bóliminde model sapasın sanlarda kóriw múmkin. Bahalaw ushın úyretiwde paydalanılmay, bólek alıp qoyılǵan maǵlıwmatlar qollanıladı.

![Baha bólimindegi sapa kórsetkishleri hám qáteler matricası](images/offline-model/knn-eval.png)

+ **Ulıwma tuwrılıq**: barlıq maǵlıwmatlar ishinde durıs klassifikaciyalanǵanlardıń úlesi.
+ **Anıqlıq**: qanday da bir klassqa kirgizilgenler ishinde haqıyqattan usı klassqa tiyislileriniń úlesi.
+ **Tolıqlıq**: aslında qanday da bir klassqa tiyisli bolǵanlar ishinde model taba alǵanlarınıń úlesi.
+ **F1-ball**: anıqlıq hám tolıqlıqtı birge esapqa alǵan mánis.
+ **Qáteler matricası (Confusion Matrix)**: haqıyqıy klass penen model belgilegen klasstı kestede salıstıradı. Diagonaldaǵı boyalǵan keteklerde san qanshelli úlken bolsa, klassifikaciya sonshelli jaqsı.

Maǵlıwmat az bolsa, bahalawǵa da bir neshe ǵana maǵlıwmat túsedi, sonlıqtan bir-eki qáte de mánisti kúshli ózgertedi.

#### ④ Modeldi qollanıw

Nátiyje unasa, oń joqarıdaǵı túymeler arqalı modeldi paydalanıw yamasa saqlap qoyıw múmkin.

+ **Qollanıw**: úyretilgen modeldi joybarǵa qollanadı. Model blokları jasalma intellekt blokları bóliminde payda boladı, model bolsa usı kompyuterdegi «Meniń modellerim»ge avtomat túrde saqlanadı.
+ **Modeldi faylǵa eksport qılıw**: modeldi entmo faylı retinde saqlaydı. Modeldi basqa kompyuterdegi offlayn Entry’ge kóshiriwde kerek boladı.

Úyretkennen keyin maǵlıwmatlar yamasa úyretiw shártleri ózgertilse, eki túyme de qayta islemeytuǵın halatqa ótedi. Ózgertilgen halatta jáne bir ret úyretiń.


-----


# II. Ulıwma bloklar

## 1. Modeldi qayta úyretiw

![block-model-clas](images/block-model-clas-01.png)

Modeldi qaytadan úyretedi. 

Model sazlawları yamasa maǵlıwmat alınatuǵın keste ózgertilgen bolsa, modeldi jańa halat tiykarında qayta úyretedi.

+ Kesteden qásiyet (baǵana) óshirilse yamasa atı ózgertilse, modeldi qayta úyretiwge bolmaydı. Bunday jaǵdayda modeldi úyretiw aynasında jańadan úyretiń.


## 2. Model úyretilgen be?

![block-model-clas](images/block-model-clas-02.png)

Modeldiń úyretilgenlik halatın tekseretuǵın logikalıq blok.

Model úyretilgen bolsa «ras», úyretilip atırǵan yamasa úyretilmegen bolsa «jalǵan» mánisin beredi.


## 3. Modeldi `[Kórsetiw]`

![block-model-clas](images/block-model-clas-03.png)

Modeldiń úyretiliw halatı aynasın orınlanıw ekranında kórsetedi yamasa jasıradı.

Ashılatuǵın dizimdi (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) basıp, kórsetiw yamasa jasırıw halatın tańlaw múmkin.


## 4. tiykarǵı qásiyet 1 `(10)` tiykarǵı qásiyet 2 `(10)` nıń klassifikaciya nátiyjesi

![block-model-clas](images/block-model-clas-04.png)

Tiykarǵı qásiyetler mánisin tikkeley kirgizip, model anıqlaǵan klasstı qaytaratuǵın mánis blogı. 

Mánis model klassınıń atı (tekst) kórinisinde boladı. 

«tiykarǵı qásiyet 1», «tiykarǵı qásiyet 2» ornında modeldi úyretiwde tańlanǵan qásiyet atları kórinedi. Tiykarǵı qásiyetler sanına qaray, mánis kirgiziletuǵın orınlar sanı da kóbeyedi.


## 5. tiykarǵı qásiyet 1 `(10)` tiykarǵı qásiyet 2 `(10)` nıń klassifikaciya nátiyjesi `[klass 1]` me?

![block-model-clas](images/block-model-clas-05.png)

Tiykarǵı qásiyetler mánisi tikkeley kirgizilgende klassifikaciya nátiyjesi tańlanǵan klassqa teń bolsa, «ras» mánisin beretuǵın logikalıq blok.

«tiykarǵı qásiyet 1», «tiykarǵı qásiyet 2» ornında modeldi úyretiwde tańlanǵan qásiyet atları kórinedi. Tiykarǵı qásiyetler sanına qaray, mánis kirgiziletuǵın orınlar sanı da kóbeyedi.

Ashılatuǵın dizimdi (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) basıp, klasstı tańlaw múmkin.


-----


![model-knn](images/card/model-knn.png)

# III. Eń jaqın qońsılar (kNN) algoritmi

Kestedegi sanlı maǵlıwmatlardı eń jaqın qońsıları (k dana) tiykarında klasslarǵa klassifikaciyalaytuǵın modeldi úyretedi.

![Eń jaqın 3 qońsınıń kópshiligine qarap klassifikaciyalaw súwreti](images/offline-model/concept-knn.png)

Jańa maǵlıwmatqa eń jaqın qońsılar tabıladı hám maǵlıwmat olardıń arasında eń kóp ushırasatuǵın klassqa kirgiziledi.

**Úyretiw shártleri**

![kNN modelin úyretiw aynası](images/offline-model/knn-data.png)

+ **Qońsılar sanı**: neshe jaqın qońsı esapqa alınatuǵının belgileydi. Ádettegi mánis — 2. Qońsılar júdá az bolsa, bir ádettegiden tıs maǵlıwmat ta nátiyjeni ózgertip jiberiwi, júdá kóp bolsa, uzaqtaǵı maǵlıwmatlar da nátiyjege tásir etiwi múmkin.


## 1. Model diagramması aynasın `[Ashıw]`

![block-model-clas-knn](images/block-model-clas-knn-01.png)

Úyretiwde kirgizilgen maǵlıwmatlardı hám model anıqlaǵan klasslardı eki ólshemli koordinata tegisliginde kórsetetuǵın diagramma aynasın ashadı yamasa jabadı.

Bul blok tek tiykarǵı qásiyetler 2 bolǵanda kórinedi. Qásiyet 1 yamasa 3 ten kóp bolsa, eki ólshemli tegislikte diagramma sızıwǵa bolmaydı. 

Ashılatuǵın dizimdi (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) basıp, ashıw yamasa jabıwdı tańlaw múmkin.


## 2. Qońsılar sanın `(10)` ge ózgertiw

![block-model-clas-knn](images/block-model-clas-knn-02.png)

Qońsılar sanın kirgizilgen mániske ózgertedi. 

Jańa qońsılar sanı «Modeldi qayta úyretiw» blogı menen model qayta úyretilgennen keyin kúshke kiredi.


## 3. tiykarǵı qásiyet 1 `(10)` tiykarǵı qásiyet 2 `(10)` nıń `[klass 1]` ushın `[Qońsılar sanı]`

![block-model-clas-knn](images/block-model-clas-knn-03.png)

Tiykarǵı qásiyetler mánisin tikkeley kirgizip, tańlanǵan klassqa tiyisli qońsılar sanın qaytaratuǵın mánis blogı. 

Qaytarılatuǵın mánis — san.

«tiykarǵı qásiyet 1», «tiykarǵı qásiyet 2» ornında modeldi úyretiwde tańlanǵan qásiyet atları kórinedi. Tiykarǵı qásiyetler sanına qaray, mánis kirgiziletuǵın orınlar sanı da kóbeyedi.

Ashılatuǵın dizimdi (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) basıp, klasstı tańlaw múmkin.

+ **Klass**
  
  + `klass qásiyetindegi barlıq elementler`


-----


![model-lr](images/card/model-lr.png)

# IV. Logistikalıq regressiya algoritmi

Kestedegi sanlı maǵlıwmatlardı logistikalıq regressiya algoritmi járdeminde klasslarǵa klassifikaciyalaytuǵın modeldi úyretedi.

![0 den 1 ge shekemgi itimallıqtı 0,5 shegarası boyınsha ajıratıw súwreti](images/offline-model/concept-logistic.png)

Hár bir klassqa tiyisli bolıw itimallıǵı 0 den 1 ge shekemgi san retinde esaplanadı hám maǵlıwmat itimallıǵı eń úlken klassqa kirgiziledi.

**Úyretiw shártleri**

![Logistikalıq regressiya modelin úyretiw aynası](images/offline-model/logistic-data.png)

+ **Epoxalar (Epochs)**
  Kirgizilgen barlıq maǵlıwmatlar neshe ret tákirar úyreniletuǵının belgileydi. Barlıq maǵlıwmatlardı bir ret úyrenip shıǵıw 1 epoxa dep ataladı.

  Bul bir shınıǵıwlar kitabın neshe ret islep shıǵıwǵa uqsaydı. Bir ret islew azlıq etiwi, birdey kitaptı júdá kóp tákirarlaw bolsa jańa máselelerdi sheshiw qábiletin páseytiwi múmkin.

+ **Paket kólemi (Batch Size)**
  Kirgizilgen maǵlıwmatlar qanshelli kishi bóleklerge bólip úyreniletuǵının belgileydi.

  Bul shınıǵıwlar kitabınan bir ret beriletuǵın úy tapsırması kólemin belgilewge uqsaydı. Kólem úlken bolsa, kitap az retten tamamlanadı, kishi bolsa, kóp retke bólip islenedi.

+ **Úyreniw tezligi (Learning Rate)**
  Model hár bir qádemde qanshelli ózgeretuǵının belgileydi.

  Bul eń jaqsı nátiyjege qaray qoyılatuǵın qádem keńligine uqsaydı. Qádem júdá kishi bolsa, mánzilge jetpesten úyretiw tamamlanıp qalıwı, júdá úlken bolsa, eń jaqsı nátiyjeden ótip kete beriwi múmkin.

+ **Optimizator**
  Eń jaqsı nátiyjeni izlew usılın belgileydi. `Adam` yamasa `SGD` ni tańlaw múmkin.

+ **Tekseriw nisbatı (Validation Data Rate)**
  Kirgizilgen maǵlıwmatlardıń qansha bólegi modeldi tekseriwge ajıratılatuǵının belgileydi.

  Tekseriw nisbatı 0,3 bolsa, hár 10 maǵlıwmattan 7 si úyretiwge, 3 i tekseriwge paydalanıladı.

Epoxalar sanı menen úyreniw tezligin birgelikte sazlaǵan jaqsı. Ádettegi mánislerde (30 epoxa, úyreniw tezligi 0,001) model jeterli úyrenbese, ekewin de áste-aqırın asırıp kóriń.

![Qádem júdá kishi, sáykes hám júdá úlken bolǵan jaǵdaylardı salıstırıw](images/offline-model/concept-steps.png)

**Úyretiw barısın baqlaw**

Úyretiw waqtında «Úyretiw barısı» bóliminde processti grafikte baqlaw múmkin. Gorizontal kósherde epoxalar sanı, vertikal kósherde **acc** — úyretiw anıqlıǵı, **val_acc** — tekseriw anıqlıǵı kórsetiledi. Mánis 1 ge qanshelli jaqın bolsa, model sonshelli jaqsı klassifikaciyalaydı.

![Logistikalıq regressiya modeliniń úyretiw barısı hám bahası](images/offline-model/logistic-eval.png)

+ Logistikalıq regressiyada hár sapar úyretkende nátiyje biraz ayırılıwı múmkin. Anıqlıq aspasa, úyretiw shártlerin ózgertiń yamasa jáne bir ret úyretiń.
+ Úyretiw ushın kestede keminde 5 qatar bolıwı kerek.


## 1. `[Úyreniw tezligi]` úyretiw shártin `(10)` ge ózgertiw

![block-model-clas-lr](images/block-model-clas-lr-01.png)

Modeldiń úyretiw shártin ózgertedi.  

Jańa úyretiw shárti «Modeldi qayta úyretiw» blogı menen model qayta úyretilgennen keyin kúshke kiredi.

+ **Úyretiw shárti**
  
  + `Úyreniw tezligi`, `Epoxa`, `Tekseriw nisbatı`


## 2. Optimizatordı `[Adam]` ge ózgertiw

![block-model-clas-lr](images/block-model-clas-lr-02.png)

Modeldiń optimizatorın ózgertedi.  

Jańa optimizator «Modeldi qayta úyretiw» blogı menen model qayta úyretilgennen keyin kúshke kiredi.


## 3. tiykarǵı qásiyet 1 `(10)` tiykarǵı qásiyet 2 `(10)` ushın `[klass 1]` itimallıǵı

![block-model-clas-lr](images/block-model-clas-lr-03.png)

Kirgizilgen maǵlıwmat tańlanǵan klassqa tiyisli bolıw itimallıǵın qaytaratuǵın mánis blogı.  

Qaytarılatuǵın mánis — san.


## 4. Modeldiń `[Ulıwma tuwrılıq]` kórsetkishi

![block-model-clas-lr](images/block-model-clas-lr-04.png)

Modeldiń sapa kórsetkishin qaytaratuǵın mánis blogı.

+ **Sapa kórsetkishleri**
  
  + `Ulıwma tuwrılıq`, `F1-ball`, `Anıqlıq`, `Tolıqlıq`


-----


![model-svm](images/card/model-svm.png)

# V. Tayanısh vektorlar mashinası (SVM) algoritmi

Kestedegi sanlı maǵlıwmatlardı tayanısh vektorlar mashinası algoritmi járdeminde klasslarǵa klassifikaciyalaytuǵın modeldi úyretedi.

![Eki awıl arasınan eń keń jol ashıw súwreti](images/offline-model/concept-svm.png)

Klasslar arasınan eń keń «jol» ashıladı hám usı joldıń ortası boyınsha klassifikaciyalanadı.

**Úyretiw shártleri**

![SVM modelin úyretiw aynası](images/offline-model/svm-data.png)

+ **C (Qunı)**: qáte klassifikaciyalanǵan maǵlıwmatlarǵa qanshelli qattı qatnasta bolıwdı belgileydi. Ádettegi mánis — 1,0. Mánis úlken bolsa, úyretiw maǵlıwmatların múmkin bolǵanınsha durıs ajıratıwǵa umtıladı, kishi bolsa, azıraq qátelesse de keńirek jol izleydi.
+ **Yadro (Kernel)**: klasslardı ajıratatuǵın shegaranıń formasın belgileydi.
  + `Sızıqlı` : tuwrı shegara menen ajıratadı.
  + `Polinomial` : iymek shegara menen ajıratadı. **Dáreje** de birge belgilenedi.
  + `RBF` : jáne de erkin formadaǵı shegara menen ajıratadı. **Gamma** mánisi de birge belgilenedi.


## 1. `[C]` úyretiw shártin `(0.00001)` ge ózgertiw

![block-model-clas-svm](images/block-model-clas-svm-01.png)

Modeldiń úyretiw shártin ózgertedi.  

Jańa úyretiw shárti «Modeldi qayta úyretiw» blogı menen model qayta úyretilgennen keyin kúshke kiredi.

+ **Úyretiw shárti**
  
  + `C`


## 2. Yadronı sızıqlı etip ózgertiw

![block-model-clas-svm](images/block-model-clas-svm-02.png)

Úyretiw shártlerinen yadronı sızıqlıǵa ózgertedi.  

Jańa úyretiw shárti «Modeldi qayta úyretiw» blogı menen model qayta úyretilgennen keyin kúshke kiredi.


## 3. Yadronı `[Polinomial]` ǵa ózgertiw hám `[Dáreje]` ni `(3)` etip belgilew

![block-model-clas-svm](images/block-model-clas-svm-03.png)

Úyretiw shártlerinen yadronı polinomial yamasa RBF ke ózgertedi.  

Polinomial tańlansa, dárejeni, RBF tańlansa, gamma mánisin belgilew múmkin.  

Jańa úyretiw shárti «Modeldi qayta úyretiw» blogı menen model qayta úyretilgennen keyin kúshke kiredi.


## 4. Modeldiń `[Ulıwma tuwrılıq]` kórsetkishi

![block-model-clas-svm](images/block-model-clas-svm-04.png)

Modeldiń sapa kórsetkishin qaytaratuǵın mánis blogı.

+ **Sapa kórsetkishleri**
  
  + `Ulıwma tuwrılıq`, `F1-ball`, `Anıqlıq`, `Tolıqlıq`

-----


![model-tree](images/card/model-tree.png)

# VI. Qarar teregi algoritmi

Kestedegi sanlı maǵlıwmatlardı qarar teregi algoritmi járdeminde klasslarǵa klassifikaciyalaytuǵın modeldi úyretedi.

![Sorawlarǵa awa yamasa yaq dep juwap berip, jol tańlaw súwreti](images/offline-model/concept-tree.png)

«Temperatura 22 gradustan joqarı ma?» sıyaqlı sorawlarǵa awa yamasa yaq dep juwap berip, klasstı tawıp baradı.

**Úyretiw shártleri**

![Qarar teregi modelin úyretiw aynası](images/offline-model/tree-data.png)

+ **Terektiń maksimal tereńligi**: sorawlar kóbi menen neshe basqısh dawam etetuǵının belgileydi. Ádettegi mánis — 3. Júdá tereń bolsa, model tek úyretiw maǵlıwmatlarına iykemlesip qalıwı múmkin.
+ **Hár bir túyin ushın minimal úlgiler**: túyinde qalǵan maǵlıwmatlar sanı usı mánisten aspasa, túyin basqa bólinbeydi. Ádettegi mánis — 5.
+ Úyretiw ushın kestede keminde 5 qatar bolıwı kerek.

**Terekti kóriw**

Úyretiw tamamlanǵannan keyin [Dárekti vizuallastırıw] túymesin bassańız, model dúzgen sorawlardı súwrette kóresiz.

![Úyretilgen terek kórsetilgen ayna](images/offline-model/tree-modal.png)


## 1. `[Dárekdiń maksimal tereńligi]` úyretiw shártin `(10)` ge ózgertiw

![block-model-clas-tree](images/block-model-clas-tree-01.png)

Modeldiń úyretiw shártin ózgertedi.  

Jańa úyretiw shárti «Modeldi qayta úyretiw» blogı menen model qayta úyretilgennen keyin kúshke kiredi. Eki shárt ushın da 2 yamasa onnan úlken mánis kirgiziń.

+ **Úyretiw shárti**
  
  + `Dárekdiń maksimal tereńligi`, `Bólıw ushın minimal úlgiler sanı`


## 2. Úyretilgen terekti `[Ashıw]`

![block-model-clas-tree](images/block-model-clas-tree-02.png)

Úyretilgen terek kórsetilgen aynanı ashadı yamasa jabadı.


## 3. Modeldiń `[Ulıwma tuwrılıq]` kórsetkishi

![block-model-clas-tree](images/block-model-clas-tree-03.png)

Modeldiń sapa kórsetkishin qaytaratuǵın mánis blogı.

+ **Sapa kórsetkishleri**
  
  + `Ulıwma tuwrılıq`, `F1-ball`, `Anıqlıq`, `Tolıqlıq`
