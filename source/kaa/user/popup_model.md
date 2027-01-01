---
layout: page
title: JI modelin úyretiw
date: 2025-01-16 13:00:00
type: userGuide
category: "팝업"
order: 45
---

## JI modelin úyretiw aynası

<img src="images/offline-model/menu-train-model.png" alt="JI blokları bólimindegi JI modelin úyretiw túymesi" width="560" />

JI blokları bóliminde «SI modelini o'qitish» (JI modelin úyretiw) túymesin bassańız, «SI úyreniw modelin tańlań» aynası ashıladı.
Jańa model úyretseńiz yamasa aldın úyretilgen modeldi qollansańız, usı modeldiń blokları bloklar bóliminde payda boladı.

+ Offlayn Entry’de modeldi **internetsiz hám sistemaǵa kirmesten** úyretiw múmkin. Úyretiw ózińizdiń kompyuterińizde orınlanadı, kirgizilgen maǵlıwmatlar hám úyretilgen model serverge jiberilmeydi.
+ Bul imkaniyat offlayn Entry’diń 2.1.20 versiyasınan baslap bar.
+ Aynadaǵı «Qollanbanı kóriw» basılsa, veb-bet ashıladı, sonlıqtan internet kerek.


## 1. Úyretiletuǵın modeldi tańlaw

### ① «Jańa jaratıw» bólimi

![«Jańa jaratıw» bólimi](images/offline-model/new.png)

«Jańa jaratıw» bóliminde jańa model úyretiledi. Modeldi tańlap, joqarı oń múyeshtegi [Úyretiw] túymesin bassańız yamasa model ústine eki ret bassańız, úyretiw aynası ashıladı.

Tómendegi model túrlerin úyretiw múmkin.

+ **[Súwretti klassifikaciyalaw](block_model_image.html)**
  Júklengen yamasa kamerada túsirilgen súwretlerdi klassifikaciyalaytuǵın modeldi úyretedi.
+ **[Tekstti klassifikaciyalaw](block_model_text.html)**
  Ózińiz jazǵan yamasa fayl retinde júklegen tekstlerdi klassifikaciyalaytuǵın modeldi úyretedi.
+ **[Seslerdi klassifikaciyalaw](block_model_sound.html)**
  Mikrofonda jazılǵan yamasa fayl retinde júklengen seslerdi klassifikaciyalaytuǵın modeldi úyretedi.
+ **Sanlı keste maǵlıwmatları**
  + **Boljaw** : [sızıqlı regressiya](block_model_prediction.html)
    Kesteniń tiykarǵı belgileri járdeminde basqa sanlı qásiyet mánisin boljaytuǵın modeldi úyretedi.
  + **Klassifikaciya** : [k-eń jaqın qońsılar (kNN), tayanısh vektorlar mashinası (SVM), logistikalıq regressiya, qarar teregi](block_model_classification.html)
    Kestedegi sanlı maǵlıwmatlardı klasslarǵa klassifikaciyalaytuǵın modeldi úyretedi.
  + **Toparlaw (klasterlew)** : [k-orta](block_model_clustering.html)
    Kestedegi sanlı maǵlıwmatlardı belgilengen sandaǵı (K dana) toparǵa ajıratatuǵın modeldi úyretedi.


### ② «Загрузить файлы» (fayl júklew) bólimi

![«Fayl júklew» bólimi](images/offline-model/upload.png)

«Fayl júklew» bóliminde úyretiw aynasındaǵı [Modeldi faylǵa eksport qılıw] arqalı saqlanǵan model faylın júklew múmkin. Basqa kompyuterde úyretilgen modeldi kóshirip keliwde paydalanıń.

Bul jerge **entmo** formatındaǵı (keńeytpeli) fayllar júklenedi.

+ entmo — tek offlayn Entry ushın model faylı. Onlayn Entry’diń model faylı (entm) offlayn Entry’de islemeydi, entmo faylı da onlayn Entry’de islemeydi.

Fayl tańlanǵannan keyin modelden qalay paydalanıw soraladı.

![Júklengen modelden qalay paydalanıwdı soraytuǵın ayna](images/offline-model/import.png)

+ **«Meniń modellerim»ge import qılıw (qayta úyretiw múmkin)** : model «Meniń modellerim»ge qosıladı. Onı keyinirek joybarǵa qollanıw yamasa qayta úyretiw múmkin.
+ **Import qılmastan birden qollanıw** : model «Meniń modellerim»ge qosılmaydı, tek házirgi joybarǵa qollanıladı.


### ③ «Meniń modellerim» bólimi

![«Meniń modellerim» bólimi](images/offline-model/my.png)

Bul bólimde usı kompyuterde saqlanǵan modeller kórinedi. Úyretiw aynasında [Qollanıw] basılǵan modeller bul jerge avtomat túrde saqlanadı.

+ **Joybarǵa qollanıw** : dizimdegi modeldi bassańız, ol házirgi joybarǵa birden qollanıladı.
+ **Atın ózgertiw** : at janındaǵı qálemsheni basıń, jańa attı kirgiziń hám Enter túymesin basıń. ESC túymesi ózgeristi biykar etedi.
+ **Qayta úyretiw** : úyretiw aynası qayta ashıladı, maǵlıwmatlardı yamasa úyretiw shártlerin ózgertip, modeldi jáne úyretesiz. Súwret hám ses modellerin tek úyretiw úlgileri birge saqlanǵan bolsa, qayta úyretiw múmkin.
+ **Óshiriw** : model usı kompyuterden óshiriledi. Óshirilgen modeldi qaytarıwǵa bolmaydı.

Qayta úyretilgen modeldi qollanıwda onı eski model ornına jazıw yamasa jańa model retinde saqlawdı tańlaysız. Bar at penen jańa model saqlansa, at aqırına (2), (3) sıyaqlı nomer qosıladı.

Ele úyretilgen model bolmasa, tómendegishe kórinedi.

![Saqlanǵan model joq «Meniń modellerim» bólimi](images/offline-model/my-none.png)


## 2. Modeldi saqlaw hám kóshiriw

Úyretilgen modeldi úsh jerde saqlaw múmkin. Qayerde saqlanatuǵının bilseńiz, modeldi joǵaltıp almaysız.

| Saqlanatuǵın jer | Saqlaw usılı | Qashan kerek |
| --- | --- | --- |
| «Meniń modellerim» | Úyretiw aynasında [Qollanıw] | Usı kompyuterde basqa joybarlarda da paydalanıw ushın |
| Joybar faylı (ent) | Model qollanılǵan joybardı saqlaw | Joybar menen modeldi birge saqlaw ushın |
| Model faylı (entmo) | Úyretiw aynasında [Modeldi faylǵa eksport qılıw] | Tek modeldi basqa kompyuterdegi offlayn Entry’ge kóshiriw ushın |

+ Model joybar faylına da birge saqlanadı. «Meniń modellerim»nen model óshirilse de, aldın saqlanǵan joybar faylındaǵı model qaladı.
+ «Meniń modellerim» hár bir kompyuterde bólek saqlanadı. Mekteptegi sıyaqlı kópshilik paydalanatuǵın kompyuterde modeldi faylǵa eksport qılıp, bólek saqlap qoyǵan maqul.
