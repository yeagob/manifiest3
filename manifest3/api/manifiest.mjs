import {abrirBase} from '../servidor/base.mjs';
import {atender} from '../servidor/atender.mjs';
let base=null;
export default {
  async fetch(request){
    try{base??=await abrirBase(process.env);}
    catch(e){
      console.error(e.message);
      return Response.json({ok:false,error:'sin-base',texto:'El servidor todavía no tiene base de datos conectada.'},{status:503,headers:{'Cache-Control':'no-store'}});
    }
    return atender(request,base);
  }
};
