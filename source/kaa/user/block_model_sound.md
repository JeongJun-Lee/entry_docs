---
layout: page
title: "JI modelleri > Klassifikaciya: ses modeli"
date: 2023-11-29 18:18:00
type: userGuide
category: "블록"
order: 34
---

![model_classification_voice](images/window/model/model_classification_voice.png)

Úyretiw ushın kirgizilgen seslerdi ózińiz klasslarǵa ajıratıp úyretseńiz, jańa seslerdi klassifikaciyalay alatuǵın model payda boladı. Model seslerdiń dúzilisi bir-birine qanshelli uqsaslıǵına qarap klassifikaciyalaydı.

![Shappat, esik qaǵıw, ısqırıw hám ádettegi klass bólmesi sesiniń formasın salıstırıw](images/offline-model/concept-wave.png)

Úyretiw ushın sesti ózińiz jazıp alıwıńız yamasa wav, mp3 faylınan júklewińiz múmkin.
+ Ses jazıp alıw hám modeldi úyretiw ushın kompyuterge **mikrofon** jalǵanǵan bolıwı kerek. Tek fayl júkleseńiz de mikrofon kerek, sebebi úyretiw waqtında átiraptaǵı fon shawqımı jıynaladı.
+ Kompyuterińizge qaray, ses modeliniń júkleniwi uzaq dawam etiwi múmkin.
+ Ses modelinde úyretiw shártleri bólek sazlanbaydı. Maǵlıwmatlardı kirgizip, dárhal úyretiw múmkin.

Ses modelin tańlasańız, tómendegi úyretiw aynası ashıladı.

![Ses modelin úyretiw aynası](images/offline-model/speech-empty.png)

Aldın modelge at beremiz be? Shep joqarıdaǵı at ketekshesin basıp, model atın kirgiziń. Kompyuterge bir neshe mikrofon jalǵanǵan bolsa, «Mikrofondı tańlaw» diziminen kereklisin tańlań.

#### ① Klass jaratıw

Modeldi úyretiwdiń birinshi basqıshı — maǵlıwmat kirgiziw maydanın **klasslar** menen toltırıw. Klass — úyreniletuǵın maǵlıwmatlar toplamı hám olardı klassifikaciyalaw ólshemi. Keminde 2 klass kerek, [Klass qosıw] túymesin basıp, kereginshe qosıw múmkin.

At ketekshesin basıp, klassqa at beriń. Model nátiyje retinde klass atın kórsetedi, sonlıqtan onı túsinikli etip ataw áhmiyetli.

Ashılatuǵın dizimdi basıp, sesti qalay kirgiziwdi tańlaw múmkin.
+ **Jazıp alıw**: kompyuterge jalǵanǵan mikrofon menen ses jazıp alınadı. Jazıw uzınlıǵın maǵlıwmat kirgiziw maydanınıń joqarısındaǵı «Uzınlıq» arqalı 1–3 sekund etip belgilew múmkin.
+ **Júklew**: ses faylları júklenedi. Fayl 10 MB tan aspawı kerek, wav hám mp3 formatları qollap-quwatlanadı. Bir neshe fayldı birden tańlaw da múmkin.

Ses tómendegi tártipte jazıp alınadı.

1. Mikrofon belgili túymeni basıp, sesti jazıp alıń.
2. Eki táreptegi qızıl sızıqlardı jıljıtıp, bası hám aqırındaǵı kereksiz bóleklerdi kesip taslań.
3. [▶] túymesin basıp, sesti esitip kóriń.
4. [Maǵlıwmatlardı jiberiw] túymesin bassańız, ses oń táreptegi dizimge qosıladı.

<img src="images/offline-model/speech-class.png" alt="Ses jazıp alınǵan klass qutısı" width="420" />

Hár bir klassqa **keminde 5 ses** kirgiziw kerek. Kereksiz ses ústine tıshqansha kórsetkishin alıp barıp, shıqqan [X] túymesin basıp óshiriw múmkin.

![Eki klassqa ses kirgizilgen ayna](images/offline-model/speech-data.png)

#### ② Úyretiw

2 yamasa onnan kóp klassqa keminde 5 ten ses kirgizilgennen keyin [Modeldi úyretiw] túymesin basıw múmkin.

Úyretiw baslanǵanda aldın átiraptaǵı **fon shawqımı** jıynaladı. Bul waqıtta úyretiletuǵın seslerdi shıǵarmay, ádettegidey tınısh kútip turıń.

![Fon shawqımı birge úyretilse, ádettegi sesler qáte klassifikaciyalanbaytuǵının kórsetetuǵın súwret](images/offline-model/concept-noise.png)

Fon shawqımın Entry avtomat túrde birge úyretedi, onıń ushın bólek klass jaratıw shárt emes.

#### ③ Nátiyjeni tekseriw

Úyretiw tamamlanǵannan keyin nátiyje maydanında ses jazıp yamasa júklep, model jaqsı úyrengenin tekseriw múmkin. «Jazıp alıw»dı tańlap, qosqıshtı jaqsańız, mikrofonǵa kirip atırǵan ses real waqıtta klassifikaciyalanadı.

![Ses modelin úyretiw nátiyjesi](images/offline-model/speech-result.png)

Hár bir klassqa qanshelli jaqınlıǵın baǵanalı diagrammada salıstırıń!

#### ④ Modeldi qollanıw

Nátiyje unasa, oń joqarıdaǵı túymeler arqalı modeldi paydalanıw yamasa saqlap qoyıw múmkin.

+ **Qollanıw**: úyretilgen modeldi joybarǵa qollanadı. Model blokları jasalma intellekt blokları bóliminde payda boladı, model bolsa usı kompyuterdegi «Meniń modellerim»ge avtomat túrde saqlanadı.
+ **Modeldi faylǵa eksport qılıw**: modeldi entmo faylı retinde saqlaydı. Modeldi basqa kompyuterdegi offlayn Entry’ge kóshiriwde kerek boladı. «Oqıw úlgilerin kiritiw» belgilense, basqa kompyuterde de qayta úyretiw múmkin, biraq fayl úlkeyedi. Úlgilerge siz kirgizgen sesler ózgerissiz túsedi, sonlıqtan fayldı basqalarǵa bermesten aldın onda jeke maǵlıwmat joqlıǵın, álbette, tekseriń.

Úyretkennen keyin maǵlıwmatlar ózgertilse, eki túyme de qayta islemeytuǵın halatqa ótedi. Ózgertilgen maǵlıwmatlar menen jáne bir ret úyretiń.

## 1. Úyretilgen model menen klassifikaciyalaw

![block-ai-model-01](images/block-ai-model-01.png)

Maǵlıwmat kirgiziw aynasın ashıp, kirgizilgen maǵlıwmattı úyretilgen model járdeminde klassifikaciyalaydı.

<img src="images/offline-model/speech-popup.png" alt="Ses modeliniń maǵlıwmat kirgiziw aynası" width="420" />

Aynada ses mikrofon arqalı **jazıp alınadı**. Kerek bolsa, qızıl sızıqlardı jıljıtıp, sestiń bası hám aqırın kesiń, [▶] túymesi menen esitip kóriń, soń [Qollanıw] túymesin basıń — klassifikaciyalaw baslanadı. Dizimde «Júklew» kórinse de, bul aynada házirshe fayl júklewge bolmaydı.

Ayna ashıq turǵanda bloklardıń orınlanıwı waqtınsha toqtaydı. Aynanıń tómenindegi túymeler menen joybardı toqtatıw yamasa pauza qılıw da múmkin.

Oń joqarıdaǵı [X] túymesin basıp, maǵlıwmat kirgizbesten aynanı jabıw da múmkin.

## 2. Klassifikaciya nátiyjesi

![block-ai-model-03](images/block-ai-model-03.png)

Kirgizilgen maǵlıwmattı úyretilgen model klassifikaciyalaǵan nátiyjeni qaytaratuǵın mánis blogı.

Kirgizilgen maǵlıwmatqa eń uqsas klass atın qaytaradı. Eger maǵlıwmat kirgizilmegen bolsa, hesh nárse qaytpaydı.

## 3. `[klass]` tıń isenimliligi

![block-ai-model-04](images/block-ai-model-04.png)

Kirgizilgen maǵlıwmat tańlanǵan klassqa qanshelli jaqınlıǵın, yaǵnıy isenimlilik dárejesin qaytaratuǵın mánis blogı. Isenimlilik 0 den 1 ge shekemgi san bolıp, 1 ge jaqınlasqan sayın model nátiyjege sonsha isenimi kámil ekenin bildiredi.

Maǵlıwmat kirgizilmegen bolsa, 0 qaytarıladı.

Ashılatuǵın dizimdi (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) basıp, isenimliligi alınatuǵın klasstı tańlaw múmkin.

## 4. Klassifikaciya nátiyjesi `[klass]` pa?

![block-ai-model-05](images/block-ai-model-05.png)

Kirgizilgen maǵlıwmat tańlanǵan klassqa eń uqsas bolsa ras, bolmasa jalǵan mánisin beretuǵın blok.

Maǵlıwmat kirgizilmegen bolsa, hár dayım jalǵan mánisin beredi.

Ashılatuǵın dizimdi (<img src="images/icon/dropdown-ai.png" style="zoom:50%;" />) basıp, nátiyjesi tekseriletuǵın klasstı tańlaw múmkin.
