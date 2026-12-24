import test from 'node:test';
import assert from 'node:assert/strict';
import {crew,slots,who,aHombros} from '../src/gente.js';
test('las criaturas van delante de quien las tapa',()=>{
  const d={id:'prueba-familias',kind:'familias',n:81},ids=crew(d),{at}=slots(d);
  assert.equal(new Set(at.map(String)).size,81);
  for(let a=0;a<81;a+=27){
    const y=f=>ids.slice(a,a+27).map((id,i)=>[id,at[a+i][1]]).filter(([id])=>f(id)).map(q=>q[1]),kid=y(i=>who(i).kid),lleva=y(aHombros),resto=y(i=>!who(i).kid&&!aHombros(i));
    assert.ok(Math.min(...kid)>=Math.max(...lleva,...resto));
    if(lleva.length)assert.ok(Math.min(...lleva)>=Math.max(...resto));
  }
});
