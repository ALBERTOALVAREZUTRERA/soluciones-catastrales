import test from "node:test";
import assert from "node:assert/strict";
import { blank, compare, checkRecord, fromRecord } from "../../src/lib/detector";

test("No atribuye la ficha de otro inmueble ni convierte ausencias en ceros.", () => {
  const d = { encontrado: true, rc: "1234567AB1234C", superficie_construida: 0 };
  assert.throws(() => checkRecord({...d, seleccion_aproximada:true},d.rc));
  assert.throws(() => checkRecord({...d, num_inmuebles:2},d.rc));
  assert.throws(() => checkRecord(d, "1234567AB1234D"));
  assert.throws(() => checkRecord({...d,encontrado:false},d.rc));
  checkRecord(d,d.rc);
  assert.deepEqual(fromRecord(d),blank);
});
test("Compara áreas equivalentes, año y declaraciones del usuario.", () => {
  const rows = compare({built:"285",land:"1400,15",year:"1990"},{built:"210",land:"1400.15",year:"1992"},"same","different");
  assert.deepEqual(rows.map(x=>x.review),[true,false,true,false,true]);
  assert.match(rows[0].detail,/75 m² más/);
  assert.match(compare({...blank,land:"90"},{...blank,land:"91,5"},"","")[0].detail,/1,5 m² menos/);
});
test("Rechaza campos incompletos, medidas ambiguas y años futuros.",()=>{
  assert.throws(()=>compare(blank,blank,"",""));
  assert.throws(()=>compare(blank,{...blank,land:"3"},"",""));
  for (const built of ["0","-3","1.000","2e3","NaN"]) assert.throws(()=>compare({...blank,built:"25"},{...blank,built},"",""));
  assert.throws(()=>compare({...blank,year:"2000"},{...blank,year:"9999"},"",""));
  assert.equal(compare(blank,blank,"same","").length,1);
});
