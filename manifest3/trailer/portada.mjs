import {spawnSync} from 'node:child_process';
import path from 'node:path';
const [imagen,sitio,video,salida,segundos='3']=process.argv.slice(2),d=+segundos;
if(!['principio','final'].includes(sitio)||!salida||path.resolve(video)===path.resolve(salida)){console.log('node trailer/portada.mjs <imagen> principio|final <video> <salida> [segundos]');process.exit(1);}
const llama=(o,a)=>{const r=spawnSync(o,a,{encoding:'utf8'});if(r.status)throw Error(r.stderr);return r.stdout.trim();};
const largo=+llama('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=duration','-of','csv=p=0',video]).replace(',','');
const n=Math.round(d*60),negro=sitio==='principio'?'fade=t=in:st=0:d=0.4':`fade=t=in:st=0:d=0.4,fade=t=out:st=${(d-.6).toFixed(2)}:d=0.6`;
const cartel=`[1:v]split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=40:3,eq=brightness=-.25[f];[b]scale=1920:1080:force_original_aspect_ratio=decrease[i];[f][i]overlay=(W-w)/2:(H-h)/2,scale=3840:2160,zoompan=z='1+.03*on/${n}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=${n}:s=1920x1080:fps=60,${negro},setsar=1,format=yuv420p[p]`;
const silencio=`anullsrc=r=48000:cl=stereo,atrim=duration=${d}[s]`,cuerpo=`[0:v]fps=60,setsar=1,format=yuv420p[v];[0:a]aresample=48000,atrim=duration=${largo},asetpts=PTS-STARTPTS[m]`;
const orden=sitio==='principio'?'[p][s][v][m]':'[v][m][p][s]';
llama('ffmpeg',['-v','error','-y','-i',video,'-i',imagen,'-filter_complex',`${cartel};${silencio};${cuerpo};${orden}concat=n=2:v=1:a=1[x][y]`,'-map','[x]','-map','[y]','-c:v','libx264','-preset','medium','-crf','20','-maxrate','7M','-bufsize','14M','-c:a','aac','-b:a','224k','-movflags','+faststart',salida]);
console.log(salida,llama('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',salida])+' s');
