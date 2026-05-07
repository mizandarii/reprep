# ElectricitySwitch
## Projekti taust ja eesmärk
Elektrihinnad Nord Pool börsil muutuvad iga tunni 
tagant ja kõikumine võib olla märkimisväärne -
odavatel tundidel võib hind olla mitu korda madalam 
kui tippkoormuse ajal. Sellest hinnadünaamikast kasu 
lõikamiseks on vaja süsteemi, mis jälgib hindu 
automaatselt ja reageerib neile ilma inimese 
sekkumiseta.    
Selle projekti eesmärk on luua nn "aju" - pilveserveris 
töötav arhitektuur, mis teeb otsuse, millal tuleks suure 
tarbimisega seadmed (boiler, soojuspump, elektriauto 
laadija) sisse või välja lülitada. Süsteem hangib 
andmeid Eleringi avatud API-st, võrdleb hinda 
eelnevalt määratud piirhinnaga ja tagastab otsuse 
JSON-vormingus.      
Kuigi füüsilise riistvara (ESP32 mikrokontroller, relee) 
ehitamine jääb antud aine raamidest välja, loome 
täisväärtusliku serveripoolse arhitektuuri. See 
arhitektuur on kohe valmis reaalsele riistvarale käske 
jagama HTTP Pull mudeli abil - seade küsib 
perioodiliselt serveri käest olekut ja toimib vastavalt 
vastusele.    
### Miks see oluline on?
- Reaalne rahasääst - odavatel tundidel 
tarbimine vähendab elektriarveid 
märgatavalt

- Keskkonnamõju taastuvenergia - osakaal on suurem just odavatel tundidel

- Automatiseerimine - inimene ei pea 
ise hindade muutusi jälgima

- Skaleeritavus - sama loogika töötab 
iga HTTP-protokolli toetava seadmega
