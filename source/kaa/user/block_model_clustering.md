---
layout: page
title: "JI modelleri > Klasterlew: sanlı model"
date: 2023-11-29 18:25:00
type: userGuide
category: "블록"
order: 37
---

![model_cluster_number](images/window/model/model_cluster_number.png)

Kestedegi sanlı maǵlıwmatlardı **belgilengen sandaǵı (K dana) toparǵa klasterleytuǵın** modeldi úyretedi.

Klaster modeliniń ózine tánligi — **qadaǵalanbaytuǵın úyreniw** ekeninde. Bunday úyreniwde modelge durıs juwap (nátiyje) aytılmasa da boladı.

+ Klassifikaciya hám boljaw modellerinde «nátiyje belgisi»n belgilew kerek, klaster modelinde bolsa bunday nátiyje belgilenbeydi, tek tiykarǵı belgiler tańlanadı.

Entry’degi klasterlew algoritmi — **k-orta (k-Means)**. Tómendegi súwrettegidey, oray noqatları (jalawshalar) qoyıladı, jaqın maǵlıwmatlar jıynaladı, oray noqatı topardıń ortasına kóshiriledi. Bul ámel oray noqatları toqtaǵansha tákirarlanadı.

![Jalawsha qoyıw, jıynalıw hám kóshiriwdi tákirarlaytuǵın k-orta algoritmi](images/offline-model/concept-kmeans.png)

#### Úyretiwden aldın: keste qosıw

Sanlı model joybarǵa qosılǵan **keste** tiykarında úyretiledi. Aldın «Data tahlili» blokları bóliminde [Вызовать таблицу] (keste shaqırıw) túymesin, soń [Jadval qo'shish] (keste qosıw) túymesin basıp, úyretiw ushın kerekli kesteni qosıń.

![Maǵlıwmatlardı analizlew bóliminde aldın keste shaqırıw, soń keste qosıw túymesi basılıwı súwreti](images/offline-model/concept-data-menu.png)

Kesteni tayar kestelerden tańlaw, CSV yamasa XLS(X) faylın júklew yamasa ózińiz jańasın jaratıw múmkin. Fayl júklegende tómendegi tártipke ámel etiń.

![Fayl júklew bóliminde fayldı tańlap, qosıw túymesi basılıwı súwreti](images/offline-model/concept-file-upload.png)

+ Joybarda birde-bir keste bolmasa, shınıǵıw ushın dizimde «Iris gúl maǵlıwmatlar toplamı (úlgi)» kestesi kórsetiledi.
+ Úyretiw aynası ashıq turǵanda keste qosqan yamasa ózgertken bolsańız, kesteler dizimi janındaǵı jańalaw (🔄) túymesin basıń.

#### ① Maǵlıwmat kirgiziw

Sanlı klaster modelin tańlasańız, tómendegi úyretiw aynası ashıladı. Aldın modelge at beremiz be? Shep joqarıdaǵı at ketekshesin basıp, model atın kirgiziń.

![k-orta modelin úyretiw aynası](images/offline-model/cluster-empty.png)

Ashılatuǵın dizimdi basıp, úyretiw ushın kesteni tańlasańız, onıń astında keste qásiyetleri kórinedi.

![Tiykarǵı belgiler hám úyretiw shártleri belgilengen ayna](images/offline-model/cluster-data.png)

+ **Tiykarǵı belgiler (qásiyetler)**: maǵlıwmatlardı toparlawǵa tiykar bolatuǵın qásiyetler. Joqarıda kórsetilgen qásiyetti bassańız, tiykarǵı belgilerge qosıladı, [×] basılsa, shıǵarıp taslanadı. Sanlardan ibarat qásiyetti tańlań, bos ketekler bolsa, aldın olardı toltırıń. Keminde 1 tiykarǵı belgi kerek. Tiykarǵı belgi mánisin tikkeley kirgizetuǵın bloklar **kóbi menen 6** belgini qollap-quwatlaydı, sonlıqtan 6 dan asırmaǵan maqul.

#### ② Úyretiw

Úyretiw shártlerin belgilep, [Úyretiwdi baslaw] túymesin basıń.

+ **Klaster**: maǵlıwmatlar neshe toparǵa bólinetuǵının belgileydi. 1 den 6 ǵa shekem belgilew múmkin, ádettegi mánis — 4. Keste qatarları sanı klasterler sanınan kem bolmawı kerek.
+ **Sentroid**: klasterlerdiń baslanǵısh oray noqatları qayerge qoyılatuǵının belgileydi.
  + `K-means++` : oray noqatları bir-birinen uzaǵıraq jaylastırıladı.
  + `Tosattan` : qálegen orınlarǵa qoyıladı. Baslanǵısh orınǵa qaray hár sapar úyretkende nátiyje ayırılıwı múmkin.

#### ③ Nátiyjeni kórip shıǵıw

**Sınaw** bóliminde tiykarǵı belgiler mánisin ózińiz kirgizip, [Nátiyjeni tekseriw] túymesin bassańız, maǵlıwmat qaysı klasterge tiyisli ekenin kóresiz.

![Sınaw bóliminde klaster kórsetilgen ayna](images/offline-model/cluster-test.png)

**Baha** bóliminde hár bir klasterdiń oray noqatın kóriw múmkin. Jańa maǵlıwmat eń jaqın oray noqatınıń klasterine tiyisli boladı.

![Baha bólimindegi diagramma hám klasterler oray noqatları](images/offline-model/cluster-eval.png)

Tiykarǵı belgiler 2 bolsa, klasterler reńler menen ajıratılǵan noqatlı diagrammanı da kóriw múmkin. Belgi 1 yamasa 3 ten kóp bolsa, diagramma kórinbeydi.

Model klasterlerge tek nomer beredi. Hár bir klaster qanday ózgeshelikke iye ekenin oray noqatı mánislerine qarap bilip alıń hám ózińiz at beriń!

#### ④ Modeldi qollanıw

Nátiyje unasa, oń joqarıdaǵı túymeler arqalı modeldi paydalanıw yamasa saqlap qoyıw múmkin.

+ **Qollanıw**: úyretilgen modeldi joybarǵa qollanadı. Model blokları jasalma intellekt blokları bóliminde payda boladı, model bolsa usı kompyuterdegi «Meniń modellerim»ge avtomat túrde saqlanadı.
+ **Modeldi faylǵa eksport qılıw**: modeldi entmo faylı retinde saqlaydı. Modeldi basqa kompyuterdegi offlayn Entry’ge kóshiriwde kerek boladı.

Úyretkennen keyin maǵlıwmatlar yamasa úyretiw shártleri ózgertilse, eki túyme de qayta islemeytuǵın halatqa ótedi. Ózgertilgen halatta jáne bir ret úyretiń.

## 1. Modeldi qayta úyretiw

![block-ai-model-clst-01](images/block-ai-model-clst-01.png)

Modeldi qaytadan úyretedi. 

Model sazlawları yamasa maǵlıwmat alınatuǵın keste ózgertilgen bolsa, modeldi jańa halat tiykarında qayta úyretedi.

+ Kesteden qásiyet (baǵana) óshirilse yamasa atı ózgertilse, modeldi qayta úyretiwge bolmaydı. Bunday jaǵdayda modeldi úyretiw aynasında jańadan úyretiń.


## 2. Model úyretilgen be?

![block-ai-model-clst-02](images/block-ai-model-clst-02.png)

Modeldiń úyretilgenlik halatın tekseretuǵın logikalıq blok.

Model úyretilgen bolsa «ras», úyretilip atırǵan yamasa úyretilmegen bolsa «jalǵan» mánisin beredi.


## 3. Modeldi `[Kórsetiw]`

![block-ai-model-clst-03](images/block-ai-model-clst-03.png)

Modeldiń úyretiliw halatı aynasın orınlanıw ekranında kórsetedi yamasa jasıradı.

Ashılatuǵın dizimdi (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) basıp, kórsetiw yamasa jasırıw halatın tańlaw múmkin.


## 4. Model diagramması aynasın `[Ashıw]`

![block-ai-model-clst-04](images/block-ai-model-clst-04.png)

Úyretiwde kirgizilgen maǵlıwmatlardı hám model toparlaǵan klasterlerdi eki ólshemli koordinata tegisliginde kórsetetuǵın diagramma aynasın ashadı yamasa jabadı.

Bul blok tek tiykarǵı qásiyetler 2 bolǵanda kórinedi. Qásiyet 1 yamasa 3 ten kóp bolsa, eki ólshemli tegislikte diagramma sızıwǵa bolmaydı. 

Ashılatuǵın dizimdi (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) basıp, ashıw yamasa jabıwdı tańlaw múmkin.


## 5. Klasterler sanın `(10)` ge ózgertiw

![block-ai-model-clst-05](images/block-ai-model-clst-05.png)

Klasterler sanın kirgizilgen mániske ózgertedi. 

Jańa klasterler sanı «Modeldi qayta úyretiw» blogı menen model qayta úyretilgennen keyin kúshke kiredi.


## 6. Centroid kriteriyasın `[K-means++]` ge ózgertiw

![block-ai-model-clst-06](images/block-ai-model-clst-06.png)

Klasterlerdiń baslanǵısh oray noqatı kriteriyasın tańlanǵan kriteriyaǵa ózgertedi. 

Jańa kriteriya «Modeldi qayta úyretiw» blogı menen model qayta úyretilgennen keyin kúshke kiredi.

Ashılatuǵın dizimdi (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) basıp, «K-means++» yamasa «Tosattan»dı tańlaw múmkin.


## 7. Klasterler sanı

![block-ai-model-clst-07](images/block-ai-model-clst-07.png)

Modeldegi klasterler sanın qaytaratuǵın mánis blogı.


## 8. `(1)`-klaster centroidiniń `[tiykarǵı qásiyet 1]` mánisi

![block-ai-model-clst-08](images/block-ai-model-clst-08.png)

Kirgizilgen klaster oray noqatınıń tiykarǵı qásiyet mánisin qaytaratuǵın mánis blogı. 

Ashılatuǵın dizimdi (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) basıp, modeldi úyretiwde belgilengen qásiyetlerden birin tańlaw múmkin.


## 9. tiykarǵı qásiyet 1 `(10)` tiykarǵı qásiyet 2 `(10)` nıń klasteri

![block-ai-model-clst-09](images/block-ai-model-clst-09.png)

Tiykarǵı qásiyetler mánisin kirgizip, maǵlıwmat qaysı klasterge tiyisli ekenin qaytaratuǵın mánis blogı.

Mánis san (klaster atı) kórinisinde boladı.
