// Bazowe wzorce: [nazwa, pat (X=akcent, x=uderzenie, o=ghost, -=pauza), spb, sticking|null, rodzina, źródło, poziom]
const RUD='https://en.wikipedia.org/wiki/List_of_drum_rudiments';
const CLV='https://en.wikipedia.org/wiki/Clave_(rhythm)';
const TOU='http://cgm.cs.mcgill.ca/~godfried/publications/banff.pdf';
const AKS='https://en.wikipedia.org/wiki/Aksak';
const REG='https://en.wikipedia.org/wiki/One_drop_rhythm';
const GEN='standardowy wzorzec (brak bezpośredniego linku)';
const HP='tabulatura handpan (HandpanPlus – tutorial L/R) – bez bezpośredniego linku';

const BASE=[
 // Afro-Kuba & Latin
 ['Tresillo','X--X--X-',2,null,'Afro-Kuba','https://en.wikipedia.org/wiki/Tresillo_(rhythm)',1],
 ['Cinquillo','X-XX-XX-',2,null,'Afro-Kuba','https://en.wikipedia.org/wiki/Cinquillo',2],
 ['Habanera','X--XX-X-',2,null,'Afro-Kuba','https://en.wikipedia.org/wiki/Contradanza',2],
 ['Clave Son 3-2','X--X--X---X-X---',4,null,'Afro-Kuba',CLV,2],
 ['Clave Son 2-3','--X-X---X--X--X-',2,null,'Afro-Kuba',CLV,2],
 ['Clave Rumba 3-2','X--X---X--X-X---',4,null,'Afro-Kuba',CLV,3],
 ['Clave Rumba 2-3','--X-X---X--X---X',2,null,'Afro-Kuba',CLV,2],
 ['Cáscara (Guaguancó)','X-XX-X-XX-X-XX-X',2,null,'Afro-Kuba','https://en.wikipedia.org/wiki/Guaguanc%C3%B3',2],

 // Brazylia
 ['Baião','X--X--X-',4,null,'Brazylia','https://en.wikipedia.org/wiki/Bai%C3%A3o_(music)',1],
 ['Komórka E(3,4) (Brazylia/Cumbia)','X-XX',2,null,'Brazylia',TOU,1],
 ['Partido Alto','X--X-X-X--X-X---',4,null,'Brazylia','https://en.wikipedia.org/wiki/Partido_alto',2],
 ['Bossa Nova','X--X--X---X--X--',4,null,'Brazylia',CLV,3],
 ['Samba Tamborim E(7,16)','X--X-X-X--X-X-X-',4,null,'Brazylia','https://en.wikipedia.org/wiki/Euclidean_rhythm',3],

 // Afryka
 ['Venda Clapping E(5,12)','X--X-X--X-X-',3,null,'Afryka',TOU,2],
 ['Gahu (Ghana)','X--X--X---X---X-',4,null,'Afryka','https://archive.bridgesmathart.org/2005/bridges2005-47.pdf',2],
 ['Shiko','X---X-X---X-X---',4,null,'Afryka','https://archive.bridgesmathart.org/2005/bridges2005-47.pdf',2],
 ['Soukous (Kongo)','X--X--X---XX--X-',4,null,'Afryka','https://en.wikipedia.org/wiki/Soukous',2],
 ['Bembé 12/8','X-X-XX-X-X-X',3,null,'Afryka','https://en.wikipedia.org/wiki/Bell_pattern',3],
 ['Ashanti Mpre E(7,12)','X-XX-X-XX-X-',3,null,'Afryka',TOU,3],
 ['Fume-fume 12/8','X-X-X--X-X--',3,null,'Afryka',TOU,3],
 ['Aka Pygmy E(9,16)','X-XX-X-X-XX-X-X-',4,null,'Afryka',TOU,3],
 ['Afryka Zach. E(5,16)','X--X--X--X---X--',4,null,'Afryka',TOU,3],

 // Bliski Wschód (Iqa'at)
 ['Malfuf','X--x--x-',4,null,'Bliski Wschód','https://www.maqamworld.com/en/iqaa/malfuf.php',1],
 ['Baladi','XX-xX-x-',2,null,'Bliski Wschód','https://www.maqamworld.com/en/iqaa/baladi.php',2],
 ['Saidi','Xx-XX-x-',2,null,'Bliski Wschód','https://www.maqamworld.com/en/iqaa/saidi.php',2],
 ['Maqsum','Xx-xX-x-',2,null,'Bliski Wschód','https://www.maqamworld.com/en/iqaa/maqsum.php',2],
 ['Ayoub','X--Xx---',4,null,'Bliski Wschód','https://www.maqamworld.com/en/iqaa/ayyub.php',2],
 ['Karachi','x--xx-X-',4,null,'Bliski Wschód','https://www.maqamworld.com/en/iqaa/karachi.php',2],
 ['Dawr Hindi (7/8)','X--x-x-',1,null,'Bliski Wschód','https://www.maqamworld.com/en/iqaa/dawr_hindi.php',2],
 ["Sama'i Thaqil (10/8)",'X--x-X-x--',1,null,'Bliski Wschód','https://www.maqamworld.com/en/iqaa/samai_thaqil.php',3],
 ['Jurjina (10/8)','XX-x-X-x--',1,null,'Bliski Wschód','https://www.maqamworld.com/en/iqaa/jurjina.php',3],
 ['Masmudi Kabir (8/4)','X-X-xxxxX-xxx---',2,null,'Bliski Wschód','https://www.maqamworld.com/en/iqaa/masmudi_kabir.php',3],
 ['Ciftetelli (8/4)','X-xx-xx-X-X-x---',2,null,'Bliski Wschód','https://www.maqamworld.com/en/iqaa/ciftetelli.php',3],
 ['Zaffa','X-xxx-x-X-x-x---',4,null,'Bliski Wschód','https://www.maqamworld.com/en/iqaa/zaffa.php',3],

 // Indie (Talas)
 ['Keherwa (8/4)','Xxxxxxxx',1,null,'Indie','https://en.wikipedia.org/wiki/Keherwa',1],
 ['Dadra (6/4)','Xxxxxx',1,null,'Indie','https://en.wikipedia.org/wiki/Dadra',1],
 ['Rupak Tala (7/4)','XxxXxXx',1,null,'Indie','https://en.wikipedia.org/wiki/Rupak_Tala',2],
 ['Adi Tala (8/4)','XxxxXxXx',1,null,'Indie','https://en.wikipedia.org/wiki/Adi_tala',2],
 ['Teental (16/4)','XxxxXxxxxxxxXxxx',1,null,'Indie','https://en.wikipedia.org/wiki/Teental',3],
 ['Jhaptal (10/4)','XxXxxxxXxx',1,null,'Indie','https://en.wikipedia.org/wiki/Jhaptal',3],
 ['Ektal (12/4)','XxxxXxxxXxXx',1,null,'Indie','https://en.wikipedia.org/wiki/Ektal',3],
 ['Dhamar (14/4)','XxxxxX-xxxXxx-',1,null,'Indie','https://en.wikipedia.org/wiki/Dhamar',3],
 ['Jhoomra (14/4)','X-xXxxxX-xXxxx',1,null,'Indie','https://en.wikipedia.org/wiki/Jhoomra',3],

 // Bałkany (Aksak)
 ['Paidushko Horo 5/8 (2+3)','X-X--',1,null,'Bałkany',AKS,2],
 ['Rachenitsa 7/8 (2+2+3)','X-X-X--',1,null,'Bałkany',AKS,2],
 ['Lesnoto 7/8 (3+2+2)','X--X-X-',1,null,'Bałkany',AKS,2],
 ['Elenino Horo 7/8','X-X-XX-',1,null,'Bałkany','https://en.wikipedia.org/wiki/Elenino_horo',3],
 ['Daychovo horo 9/8 (2+2+2+3)','X-X-X-X--',1,null,'Bałkany',AKS,3],
 ['Gankino Horo 11/8','X-X-X--X-X-',1,null,'Bałkany','https://en.wikipedia.org/wiki/Kopanitsa',3],
 ['Krivo Sadovsko Horo 13/8','X-X-X-X--X-X-',1,null,'Bałkany',AKS,3],
 ['Elenino Horo 13/8','X-X-X-X-X-X--',1,null,'Bałkany',AKS,3],

 // Groove & Metrum
 ['Four on the Floor','X-X-X-X-',2,null,'Groove','https://en.wikipedia.org/wiki/Four_on_the_floor_(music)',1],
 ['Rock Backbeat 4/4','x-X-x-X-',2,null,'Groove','https://en.wikipedia.org/wiki/Drum_beat',1],
 ['One drop (reggae)','----X---',2,null,'Groove',REG,1],
 ['Reggae Rockers','x-x-X-x-',2,null,'Groove',REG,1],
 ['Walc 3/4','X-x-x-',2,null,'Groove',GEN,1],
 ['Rock 8','X-x-X-x-',2,null,'Groove',GEN,1],
 ['Bo Diddley Beat','X--X--X---X-X---',2,null,'Groove','https://en.wikipedia.org/wiki/Bo_Diddley_beat',2],
 ['Reggae Steppers','xxxxXxxx',2,null,'Groove',REG,2],
 ['Take Five 5/4','X-x-x-X-x-',2,null,'Groove',GEN,3],
 ['Jazz Swing Ride (12/8)','X--X-xX--X-x',3,null,'Groove','https://en.wikipedia.org/wiki/Jazz_drumming',3],
 ['Funky Drummer','x-x-X---x---X-x-',4,null,'Groove','https://en.wikipedia.org/wiki/Funky_Drummer',3],
 ['Amen Break','x---X---x-x-X-X-',4,null,'Groove','https://en.wikipedia.org/wiki/Amen_break',3],

 // Handpan
 ['Heartbeat','XxXxXxXx',2,'RLRLRLRL','Handpan','https://www.handpanplus.com/post/top-5-easy-handpan-patterns-for-beginners-d-kurd',1],
 ['Inside-out roll','xxxxxxxx',2,'RLRLRLRL','Handpan','https://www.handpanplus.com/post/top-5-easy-handpan-patterns-for-beginners-d-kurd',1],
 ['Call and response','X-xxX-xx',2,'RLLRLL','Handpan',HP,2],
 ['First Circle','X-x-x-x-',2,'RLRL','Handpan','https://pannote.app/tabs/first-circle/',1],
 ['Low Tide','X-x-x-x-x-x-x-x-',4,'RLRLRLRL','Handpan','https://pannote.app/tabs/low-tide/',2],
 ['Six Lanterns','X-x-x-x-x-x-',6,'RLRRLR','Handpan','https://pannote.app/tabs/six-lanterns/',3],
 ['Workshop','XxxxXxxxXxxxXxxx',4,'RLRLRLRLRLRLRLRL','Handpan','https://pannote.app/tabs/workshop/',3],
 ['North Window','XxxxX-xx',2,'RLRRRLR','Handpan','https://pannote.app/tabs/north-window/',2],
 ['Red Clay','XxxxxxxxXxxxxxxX',2,'RRLRRLRLRRLRLRLR','Handpan','https://pannote.app/tabs/red-clay/',3],
 ['Island Light','Xxxxxx',2,'RLRRRR','Handpan','https://pannote.app/tabs/island-light/',2],
 ['Shadow Tango','X--xX-x-',2,'RLRL','Handpan','https://pannote.app/tabs/shadow-tango/',2],
 ['Lantern Lullaby','Xxxxx-',2,'RRRLR','Handpan','https://pannote.app/tabs/lantern-lullaby/',2],
 ['Tide Pool','XxxXxx',3,'RLRRLR','Handpan','https://pannote.app/tabs/tide-pool/',2],
 ['Polar Night','Xxxxxxx-',2,'RRRRRLR','Handpan','https://pannote.app/tabs/polar-night/',2],
 ['Slow River','Xxxxx-xx',2,'RRLRLRL','Handpan','https://pannote.app/tabs/slow-river/',2],
 ['Amazing Grace (Handpan)','X---xx',2,'RRR','Handpan','https://pannote.app/tabs/amazing-grace/',1],
 ['The Kurd Walk','xxxxxxx-',2,null,'Handpan','https://www.handpanplus.com/post/top-5-easy-handpan-patterns-for-beginners-d-kurd',1],
 ['Ding + nuta (ćw. 2)','xxxx',2,null,'Handpan','https://www.lidahdrums.nl/en/blogs/blogs/handpan-exercises-for-beginners',1],
 ['Po bokach w dół (ćw. 3)','xxxxxx',2,'LLLRRR','Handpan','https://www.lidahdrums.nl/en/blogs/blogs/handpan-exercises-for-beginners',1],
 ['Groove przy dingu (ćw. 6)','xxxxx',1,null,'Handpan','https://www.lidahdrums.nl/en/blogs/blogs/handpan-exercises-for-beginners',2],
 ['Dodaj Tak (ćw. 9)','xxXxx',1,null,'Handpan','https://www.lidahdrums.nl/en/blogs/blogs/handpan-exercises-for-beginners',2],
 ['Wszystko razem (ćw. 10)','xxxxxxxxxxxxxx',2,null,'Handpan','https://www.lidahdrums.nl/en/blogs/blogs/handpan-exercises-for-beginners',3],
 ['Eighth-Note Tak Groove','xxXxx-X-',2,null,'Handpan','https://www.drumflow.app/articles/handpan-tabs-tablature-guide/',2],
 ['Emphasis on the Ding','XxxXxxXxx',3,null,'Handpan','https://www.drumflow.app/articles/handpan-patterns-for-beginners/',2],
 ['Maqsum (Handpan)','XxxxXxX-',2,null,'Handpan','https://ritmik.net/blog/handpan-ritim-teknikleri',2],
 ['Simple Duple (Hand Tree)','x-x-x-x-',2,'LRLR','Handpan','https://www.mon-handpan.fr/en/basic-handpan-rhythms-for-beginners/',1],

 // Rudymenty
 ['Single stroke','xxxxxxxx',2,'RLRLRLRL','Rudyment',RUD,1],
 ['Double stroke','xxxxxxxx',2,'RRLLRRLL','Rudyment',RUD,2],
 ['Single Stroke Four','xxxX--',3,'RLRL','Rudyment',RUD,2],
 ['Paradiddle','xxxxxxxx',2,'RLRRLRLL','Rudyment',RUD,2],
 ['Inverted paradiddle','xxxxxxxx',2,'LRRLRLLR','Rudyment',GEN,2],
 ['Five-stroke roll','xxxxxxxxxx',2,'RRLLRLLRRL','Rudyment',RUD,2],
 ['Seven-stroke roll','xxxxxxx-',2,'RRLLRRL','Rudyment',GEN,2],
 ['Triple stroke','xxxxxxxxxxxx',3,'RRRLLLRRRLLL','Rudyment',GEN,3],
 ['Single Stroke Seven','xxxxxxX-----',6,'RLRLRLR','Rudyment',RUD,3],
 ['Double paradiddle','xxxxxxxxxxxx',3,'RLRLRRLRLRLL','Rudyment',RUD,3],
 ['Triple paradiddle','xxxxxxxxxxxxxxxx',4,'RLRLRLRRLRLRLRLL','Rudyment',GEN,3],
 ['Paradiddle-diddle','xxxxxxxxxxxx',3,'RLRRLLLRLLRR','Rudyment',GEN,3],
 ['Six-stroke roll','xxxxxxxxxxxx',3,'RLLRRLLRRLLR','Rudyment',RUD,3],
 ['Nine-stroke roll','xxxxxxxxx-',2,'RRLLRRLLR','Rudyment',RUD,3],
 ['Flamacue','xXxxX---',4,'RLRLR','Rudyment',RUD,3],
];
const RHYTHMS=[];
BASE.forEach(b=>[1,2,3].forEach(v=>{
 const lvl=Math.min(3,b[6]+(v==3?1:0));
 RHYTHMS.push({name:b[0],pat:b[1],spb:b[2],st:b[3],fam:b[4],src:b[5],v,lvl,bpm:({1:60,2:75,3:90})[lvl],noDing:false,beats:b[1].length/b[2]});
}));
RHYTHMS.sort((a,b)=>a.lvl-b.lvl||a.name.localeCompare(b.name,'pl')||a.v-b.v);
