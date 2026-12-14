// Original comic and staff pass artwork, drawn in the same units as the stickers.
import {dog, illustration} from './stickers';
const {path:p,disk,place,poo,ball,star,bone,bag,bin,scoop,paw,run,grip,fur,ink,cream,pink,lime,blue,orange,yellow,white}=illustration;
const group=(fig:string,x:number,y:number,r=0,scale=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+scale+')">'+fig+'</g>';
const lines=(d:string,w=3)=>p(d,'none',w);
const heart=p('M1 8C-2 -1 8 -3 11 4C15 -4 27 0 20 10L11 19Z',pink,2.4);
const wag=p('M33 83Q10 92 10 65Q11 56 17 65Q23 75 35 69Z',fur,3);
const sit=wag+p('M40 49Q29 68 32 78Q14 93 27 104Q22 113 44 111H87Q104 113 95 103Q105 85 88 78L80 50Z',fur,3)+p('M49 68Q59 108 74 66Z',cream,0)+lines('M42 77l1 22q-9 0-8 12m46-33-1 21q11-1 10 12M59 84l-1 22m7-21v21M29 103l7-1m48 0h10',2.8);
const head=(mood:string,angle=0)=>place(dog(mood),19,-2,.705,angle);
const boss=sit+head('happy',-6)+p('M57 75L66 74L65 82L72 97L63 105L54 97L60 82Z',pink,2.6)+lines('M59 82l6 0m-6 10 7-4',2);
const treat=sit+head('satisfied',9)+place(bone,26,25,.61,8)+group(grip,34,64,13,.82)+group(grip,65,70,-12,.8)+place(star,84,5,.23)+place(star,5,42,.16);
const fetch=p('M32 78Q5 75 8 58Q10 53 16 58L36 64Q44 54 66 54L84 60L98 47C115 43 117 59 103 62L81 81Q76 87 65 78L42 83L24 106Q5 116 12 98Z',fur,3)+place(dog('happy'),24,1,.60,-8)+place(ball,75,5,.30)+lines('M15 81H2m38 15H29M79 8l-4-5M103 36l8 4');
const scratch=sit+head('satisfied',-22)+group(heart,91,23,4,1)+group(heart,89,5,-8,.57)+group(heart,4,47,-14,.58)+p('M3 11L26 5Q40 -1 53 13L60 23Q59 31 52 26L42 18Q50 29 45 32Q41 35 35 27Q37 37 31 35L18 26L5 26Z','#c88056',2.7)+p('M2 8L18 6L22 30L2 32Z',blue,2.6);
const delegate=p('M17 96Q15 62 39 62H72Q88 87 64 104H20Q10 103 17 96Z',fur,3)+place(dog('guilty'),-2,5,.66,-11)+p('M41 70Q32 90 53 93Q71 96 91 78Q99 64 86 62Q76 63 76 70L54 75',fur,3)+place(scoop,69,50,.45,15)+lines('M80 31l14-8M83 41h19M84 50l10 4');
const squat=p('M54 65Q43 52 62 42L87 38L98 88Q109 90 105 99H79L75 69L58 78Q80 94 61 98L47 97Z',fur,3)+p('M40 65Q8 67 6 37Q10 27 16 39Q27 55 43 51Q53 35 83 32L93 48L83 84Q94 84 91 96H70V69L58 71Q74 79 66 92H42Q39 86 51 83L35 73Z',fur,3)+place(dog('satisfied'),50,1,.56,6)+place(poo,2,74,.34)+lines('M7 21l-4-6m15 7 2-12');
const boot=p('M52 -10L89 -9L74 51L40 43Z',blue,3)+p('M28 20L95 37L88 48L85 47L74 71Q79 85 107 84Q117 91 111 101L30 84L36 38L25 33Z',yellow,3.5)+p('M28 78L113 95L111 105L63 95L61 90L54 89L50 93L27 88Z',ink,3)+lines('M36 37L85 48M78 58l-5 11M31 27l9 2',2.6)+place(paw,42,41,.26,15);
const step=place(boot,10,-32,1.14,-13)+place(poo,50,72,.41,8)+lines('M48 81L37 75M44 91L26 89M48 100L36 105');
const collect=place(bin,71,20,.42,5)+place(bag+place(paw,32,39,.48),29,28,.72,-10)+place(scoop,-4,17,.64,-15)+place(star,6,16,.2)+place(star,62,6,.18);
const yard=p('M-10 0H350V159H-10Z','#9ddffc',0)+disk(296,30,18,yellow,2.4)+p('M-4 50Q8 16 34 39Q55 4 78 44Q111 34 121 65H-8M212 59Q223 23 251 42Q266 21 277 50Q303 33 310 53Q339 21 355 60V100H221Z','#5cad62',2.4)+
Array.from({length:18},(_,i)=>group(p('M0 93V60L10 51L20 60V95Z','#ffba72',2),i*20-10,0)).join('')+p('M-10 65H350V76H-10Z','#ffd294',2)+p('M-8 89Q100 78 203 89Q291 95 350 85V170H-8Z','#a8e687',2.5)+
[[17,120],[76,91],[123,133],[200,105],[239,145],[319,108],[284,128],[95,113],[165,98],[45,145]].map(([x,y])=>group(lines('M-5 -4L-1 0L0 -6M4 0l3 -3',2),x,y)).join('');
const skin='#bb7149';
const person= disk(0,0,15,skin,2.5)+p('M-14 7Q-22 -16 -5 -17L15 -12Q26 -6 15 -4L-5 -5L-8 6Z',blue,2.2)+disk(-14,3,5,skin,2)+disk(7,0,1.8)+lines('M11 7l-4 1',2);
const shoe=p('M0 0L13 -1Q15 5 22 5Q30 6 29 13H0Z',yellow,2.5);
const walk=p('M36 64L60 62L82 75L63 96L51 90L60 79L47 80L32 113L17 107Z',blue,2.7)+group(shoe,52,88,21)+group(shoe,18,104,10)+
p('M33 27L61 25Q73 29 73 40L103 47L100 58L66 52L59 72L25 65L37 43L4 49L1 38Z',orange,2.5)+disk(104,53,6,skin,2.2)+disk(0,44,6,skin,2.2)+group(person,59,15,25)+lines('M77 63L91 71M86 62l8 2',2);
const sitBack=lines('M8 39L48 120M55 120L17 78H71',5)+p('M3 26L14 24L45 77L74 76L72 87L30 89Z',pink,2.5)+p('M35 64L81 69L111 89L103 100L73 84L37 83Z',blue,3)+group(shoe,106,87,30)+p('M21 32Q18 22 36 25L49 40L71 39L73 52L51 54L58 70L34 75Z',orange,2.6)+group(person,27,13,-10)+p('M64 28H80V46H64Z',cream,2.3)+lines('M80 31q13 -1 0 11',2.5)+disk(66,46,5,skin,2)+lines('M111 31Q184 -52 255 110',2).replace('<path','<path stroke-dasharray="6 7"');
const before=yard+group(walk,36,12)+place(sit+head('guilty'),218,44,.79)+[[9,103],[74,121],[124,79],[163,104],[285,117]].map(([x,y])=>place(poo,x,y,.26)).join('');
const after=yard+group(sitBack,26,14)+place(run,196,31,1.0,-4);
export const drawings={boss,treat,fetch,scratch,delegate,squat,step,collect,before,after};
