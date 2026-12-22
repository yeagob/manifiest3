const W=900,H=510;
const palette=[
 ['#e1b481','#a65f58','#6e4d59','#4b4c5f','#c78665'],
 ['#c5b5a2','#866576','#5a596f','#343f58','#a88486'],
 ['#f0c992','#b57263','#796478','#51495d','#cc9273']
];
const bodies=['#b94b45','#eabb72','#d5d998','#725886','#e6a184','#345b72','#efccac'];
function rect(c,x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h);}
function poly(c,points,fill){c.beginPath();c.moveTo(...points[0]);points.slice(1).forEach(p=>c.lineTo(...p));c.closePath();c.fillStyle=fill;c.fill();}
function dot(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();}
function bg(c,id){
 const [sky,warm,mid,deep,path]=palette[id];
 rect(c,0,0,W,H,sky);dot(c,650,103,54,'#f8deb4');
 poly(c,[[0,195],[113,119],[209,170],[331,106],[429,170],[540,126],[633,172],[745,122],[900,158],[900,320],[0,320]],mid);
 rect(c,0,270,W,H-270,path);
 poly(c,[[428,218],[539,218],[790,H],[120,H]],'#d6a584');
 poly(c,[[0,312],[410,240],[170,H],[0,H]],'#b78a79');
 poly(c,[[900,309],[553,242],[763,H],[900,H]],'#ac827a');
 const buildings=[
 [0,78,152,247],[126,125,110,162],[210,170,101,103],[293,182,87,74],
 [900-140,94,140,231],[678,144,104,144],[593,170,107,103],[538,194,71,63]
 ];
 for(let i=0;i<buildings.length;i++){
  const [x,y,w,h]=buildings[i]; const left=i<4;
  const offset=(id*((i*17)%47))%48;
  poly(c,[[x,y+offset],[x+w,y+offset+12],[x+w,y+h],[x,y+h+16]],i%2?mid:deep);
  poly(c,[[x,y+offset],[x+(left?w:0),y+offset-12],[x+w,y+offset+12]],warm);
  for(let j=0;j<Math.ceil((h-offset)/31)-1;j++)for(let k=0;k<Math.floor(w/25);k++){
   if((j+2*k+i+id)%4===0)continue;
   rect(c,x+10+k*23,y+offset+24+j*28,9,13,(j+k+i)%3?'#eccc9c':'#a97b78');
  }
  rect(c,x+w*.44,y+h-38,w*.16,38,'#352f42');
 }
 if(id===0){for(let i=0;i<3;i++){const x=28+80*i,y=337-i*18;rect(c,x,y,55,47,'#473c50');poly(c,[[x-9,y+8],[x+61,y+8],[x+52,y-15],[x+5,y-15]],i===1?'#e0c290':warm);}}
 if(id===1){poly(c,[[0,361],[289,334],[258,376],[0,426]],'#68848a');poly(c,[[900,348],[647,325],[684,373],[900,415]],'#68848a');}
 if(id===2){for(const [x,y] of [[52,378],[766,352],[820,402]]){rect(c,x+23,y,8,41,deep);dot(c,x+26,y-11,34,'#51695f');dot(c,x+15,y-19,18,'#73836b');}}
 for(let i=0;i<120;i++){const x=(i*127)%W,y=276+(i*97)%230;rect(c,x,y,2+(i%6),1,'#e7b891');}
 for(let i=0;i<8;i++){const v=i/7, y=263+v*v*233;rect(c,484-v*3,y,4+v*5,3+v*7,'#ebc4a0');}
}
let backdrop, index=-1;
function person(c,x,y,i,t,walking,scale){
 c.save();c.translate(x,y);c.scale(scale,scale);
 const stride=walking?Math.sin(8*t+i*2.7)*3:0;
 c.fillStyle='#504655';c.beginPath();c.ellipse(1,11,11,4,0,0,7);c.fill();
 rect(c,-7,0,5,11+stride,'#343448');rect(c,3,0,5,11-stride,'#343448');
 rect(c,-10,-20,20,22,bodies[i%bodies.length]);
 rect(c,-9,-18,5,16,'#674b5a');rect(c,5,-18,5,16,'#674b5a');
 dot(c,0,-25,7,['#e7ad89','#b97c63','#edc8a4','#935d52'][i%4]);
 poly(c,[[-8,-24],[-7,-31],[2,-34],[7,-30],[6,-26]],'#392f42');
 if(i===0||i%5===3){rect(c,10,-54,2,47,'#674454');rect(c,0,-54,25,15,i%2?'#f4cb97':'#b9434c');rect(c,4,-49,17,2,i%2?'#654551':'#ffdcac');rect(c,6,-45,10,1,i%2?'#654551':'#ffdcac');}
 c.restore();
}
export function draw(c,s,t,reduced){
 if(index!==s.stage){
  backdrop=document.createElement('canvas');backdrop.width=W;backdrop.height=H;
  bg(backdrop.getContext('2d'),s.stage);index=s.stage;
 }
 c.drawImage(backdrop,0,0);
 const walking=s.phase==='march'&&!reduced;
 const progress=(s.steps-(s.stage*24))/24;
 const count=Math.min(48,s.people);
 for(let i=count-1;i>=0;i--){
  const lane=(i*37)%11-5, depth=Math.floor(i/7);const bob=walking?Math.sin(t*7+i*2)*2:0;
  const x=470+lane*(16+depth*2)+(walking?Math.sin(t*2+i)*3:0);
  const y=433-depth*14-progress*48+bob;
  person(c,x,y,i,t,walking,(1.25-depth*.083)*(1-progress*.2));
 }
}
