import http from 'node:http';
import {readFile} from 'node:fs/promises';
const types={'/index.html':'text/html','/style.css':'text/css','/app.js':'text/javascript','/game.js':'text/javascript','/view.js':'text/javascript'};
const port=Number(process.env.PORT||5187);
http.createServer(async(req,res)=>{
 const path=req.url.split('?')[0];const file=path==='/'?'/index.html':path;
 if(!Object.hasOwn(types,file)){res.writeHead(404);res.end('Not found');return;}
 try{const data=await readFile(new URL('.'+file,import.meta.url));res.writeHead(200,{'Content-Type':types[file]+'; charset=utf-8','Cache-Control':'no-store'});res.end(data);}
 catch{res.writeHead(500);res.end('Error reading file');}
}).listen(port,'127.0.0.1',()=>console.log('Manifiest: http://127.0.0.1:'+port));