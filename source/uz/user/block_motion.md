---
layout: page
title: Harakat bloklari
date: 2020-11-13 10:36:00
type: userGuide
category: "블록"
order: 13
---



Harakat bloklari obyektlarni siljitadi va buradi.

Harakat bloklarining nomlarida ma’lum qoidalar bor. Bu qoidalarni bilsangiz, bloklarni tuşuniş osonroq böladi!



## MUHIM: «siljitiş» («özgartiriş») va «ötiş»

**① «Siljitiş» («özgartiriş») bloklari**


<img src="images/block-motion-01.png" alt="block-motion" style="zoom:67%;" /> <img src="images/block-motion-05.png" alt="block-motion" style="zoom:67%;" /> <img src="images/block-motion-03.png" alt="block-motion" style="zoom:67%;" /> <img src="images/block-motion-19.png" alt="block-motion" style="zoom:67%;" />



Nomida «siljitiş» yoki «özgartiriş» sözi bor bloklar obyektning joriy örnidan hisoblaydi. Obyekt öşa joydan berilgan qiymatga siljiydi.  

Şuning uçun «siljitiş» bloklariga siljiş masofasini kiritiş kerak.



**② «Ötiş» bloklari**



<img src="images/block-motion-08.png" alt="block-motion" style="zoom:67%;" /> <img src="images/block-motion-09.png" alt="block-motion" style="zoom:67%;" /> <img src="images/block-motion-10.png" alt="block-motion" style="zoom:67%;" />



Nomida «ötiş» sözi bor bloklar obyektni joriy örnidan qat’i nazar kiritilgan koordinataga ötkazadi.

Şuning uçun bajariliş ekranidagi koordinatani kiritiş kerak.



## MUHIM: «… soniyada»

Kiritilgan vaqt davomida harakatlantiradigan bloklar bilan vaqt kiritilmaydigan bloklarda obyekt turliça harakatlanadi.



**① Vaqt berilmagan ötiş va siljitiş**

Harakat blokida vaqt qiymati bölmasa, obyekt bir zumda köçadi. Xuddi teleportatsiya qilgandek!



<img src="images/block-motion-08.png" alt="block-motion" style="zoom:67%;" />

![motion-teleport](images/window/motion-teleport.gif)



**② Kiritilgan vaqt davomida ötiş va siljitiş**

Harakat blokida vaqt kiritilgan bölsa, obyekt şu vaqt davomida sirğalgandek ravon köçadi.



<img src="images/block-motion-09.png" alt="block-motion" style="zoom:67%;" />

![motion-glide](images/window/motion-glide.gif)





Harakat bloklari nomlarining qoidalarini bilib oldik, endi har bir blokni batafsil körib çiqamizmi?





## 1. Harakat yönalişida `(10)` ga siljitiş



![block-motion](images/block-motion-01.png)



Şu obyektni harakat yönalişi strelkasi körsatgan tomonga kiritilgan masofaga (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) siljitadi.

Kiritilgan masofa manfiy bölsa, obyekt teskari tomonga siljiydi.





## 2. Ekran çetiga tekkanda qaytiş



![block-motion](images/block-motion-02.png)



Şu obyekt ekran çetiga tegsa, bir marta sapçib qaytadi.

Obyekt yönalişini devorga nisbatan qarama-qarşi burçakka özgartiradi.

Devorga tegib qaytganda harakat yönalişi teskarisiga özgaradi, obyektning özi ham ağdariladi.



![motion-bounce](images/window/motion-bounce.gif)



Entribotning yurişini yaratişda bu blokni işlatsangiz, uning osmonda oyoği yuqorida yurganini körasiz.

Sakrovçi töp kabi ağdarilsa ham bölaveradigan obyektlarda bu blok yanada foydali böladi!





## 3. x koordinatasini `(10)` ga özgartiriş



![block-motion](images/block-motion-03.png)



Şu obyektning x koordinatasini kiritilgan songa (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) özgartiradi.

Kiritilgan son musbat bölsa, öngga, manfiy bölsa, çapga siljiydi.





## 4. y koordinatasini `(10)` ga özgartiriş



![block-motion](images/block-motion-04.png)



Şu obyektning y koordinatasini kiritilgan songa (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) özgartiradi.

Kiritilgan son musbat bölsa, yuqoriga, manfiy bölsa, pastga siljiydi.





## 5. `(2)` soniyada x: `(10)` y: `(10)` ga siljitiş



![block-motion](images/block-motion-05.png)



Kiritilgan vaqt (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) davomida şu obyektning x va y koordinatalarini joriy örnidan körsatilgan sonlarga (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) özgartiradi.

Blok işlayotganda boşqa blok şu obyektning örnini özgartirsa ham, u işlaşda davom etadi.

Keyingi blok şu blokning işi tugagandan söng bajariladi.





## 6. x: `(10)` nuqtasiga ötiş



![block-motion](images/block-motion-06.png)



Şu obyektni joriy örnidan qat’i nazar kiritilgan x koordinatasiga (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) ötkazadi.





## 7. y: `(10)` nuqtasiga ötiş



![block-motion](images/block-motion-07.png)



Şu obyektni joriy örnidan qat’i nazar kiritilgan y koordinatasiga (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) ötkazadi.





## 8. x: `(0)` y: `(0)` nuqtasiga ötiş



![block-motion](images/block-motion-08.png)



Şu obyektni joriy örnidan qat’i nazar kiritilgan x va y koordinatalariga (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) ötkazadi.





## 9. `(2)` soniyada x: `(10)` y: `(10)` nuqtasiga ötiş



![block-motion](images/block-motion-09.png)



Kiritilgan vaqt (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) davomida şu obyektni körsatilgan x va y koordinatalariga (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) ötkazadi.

Blok işlayotganda boşqa blok şu obyektning örnini özgartirsa ham, u qolgan vaqt içida kiritilgan nuqtaga ötadi.

Keyingi blok şu blokning işi tugagandan söng bajariladi.





## 10. `[obyekt]` turgan joyga ötiş



![block-motion](images/block-motion-10.png)



Şu obyektni tanlangan joyga ötkazadi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-motion.png" style="zoom:50%;" />) bosib, obyekt yoki siçqonça körsatkiçini tanlaş va öşa joyga ötiş mumkin.





## 11. `(2)` soniyada `[obyekt]` turgan joyga ötiş



![block-motion](images/block-motion-11.png)



Kiritilgan vaqt (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) davomida şu obyektni tanlangan element turgan joyga ötkazadi.

Blok işlayotganda tanlangan elementning örni özgarsa ham, blok işlaşda davom etadi, lekin obyekt element boşida turgan joyga qarab harakatlanadi.

Keyingi blok şu blokning işi tugagandan söng bajariladi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-motion.png" style="zoom:50%;" />) bosib, obyekt yoki siçqonça körsatkiçini tanlaş va öşa joyga ötiş mumkin.





## 12. Obyektni `(90º)` ga buriş



![block-motion](images/block-motion-12.png)



Şu obyektni (markaziy nuqtasi atrofida) kiritilgan burçakka (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) buradi.

Kiritilgan burçak musbat bölsa, soat mili yönalişida, manfiy bölsa, soat miliga teskari yönalişda buriladi.





## 13. Harakat yönalişini `(90º)` ga buriş



![block-motion](images/block-motion-13.png)



Şu obyektning harakat yönalişini kiritilgan burçakka buradi.

Kiritilgan burçak musbat bölsa, soat mili yönalişida, manfiy bölsa, soat miliga teskari yönalişda buriladi.





## 14. `(2)` soniyada obyektni `(90º)` ga buriş



![block-motion](images/block-motion-14.png)



Kiritilgan vaqt (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) davomida şu obyektni (markaziy nuqtasi atrofida) körsatilgan burçakka (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) buradi.

Kiritilgan burçak musbat bölsa, soat mili yönalişida, manfiy bölsa, soat miliga teskari yönalişda buriladi.

Blok işlayotganda boşqa blok şu obyektning yönalişini özgartirsa ham, u işlaşda davom etadi.

Keyingi blok şu blokning işi tugagandan söng bajariladi.





## 15. `(2)` soniyada harakat yönalişini `(90º)` ga buriş



![block-motion](images/block-motion-15.png)



Kiritilgan vaqt (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) davomida şu obyektning harakat yönalişini körsatilgan burçakka (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) buradi.

Kiritilgan burçak musbat bölsa, soat mili yönalişida, manfiy bölsa, soat miliga teskari yönalişda buriladi.

Blok işlayotganda boşqa blok şu obyektning yönalişini yoki harakat yönalişini özgartirsa ham, u işlaşda davom etadi.

Keyingi blok şu blokning işi tugagandan söng bajariladi.





## 16. Obyekt yönalişini `(90º)` qilib belgilaş



![block-motion](images/block-motion-16.png)



Şu obyektning yönalişini (markaziy nuqtasiga nisbatan) kiritilgan burçakka (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) teng qilib belgilaydi.





## 17. Harakat yönalişini `(90º)` qilib belgilaş



![block-motion](images/block-motion-17.png)



Şu obyektning harakat yönalişini kiritilgan burçakka (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) teng qilib belgilaydi.





## 18. `[Entribot]` tomonga qaraş



![block-motion](images/block-motion-18.png)



Harakat yönalişi strelkasi tanlangan elementga qaraydigan qilib şu obyektni (markaziy nuqtasi atrofida) buradi.

Oçiladigan röyxatni (<img src="images/icon/dropdown-motion.png" style="zoom:50%;" />) bosib, qaraladigan obyektni yoki siçqonça körsatkiçini tanlaş mumkin.





## 19. `(90º)` yönalişda `(10)` ga siljitiş



![block-motion](images/block-motion-19.png)



Obyektni (markaziy nuqtasiga nisbatan) kiritilgan burçak (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) böyiça kiritilgan masofaga (<img src="images/icon/value.png" alt="value" style="zoom:50%;" />) siljitadi.

Kiritilgan masofa manfiy bölsa, obyekt kiritilgan burçakka teskari tomonga siljiydi.
