"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MapPinned, Calculator, Wheat, CheckCircle2, AlertTriangle } from "lucide-react";
import { queryCatastro } from "@/lib/backend-api";
import { normalizeCadastralReference as normalize, isValidCadastralReference as valid } from "@/lib/catastro-reference";
import { blank, keys, fields, fromRecord, checkRecord, compare, type RecordData } from "@/lib/detector";
import { whatsappUrl } from "@/components/shared/whatsapp-fallback";

const input = "mt-1 block w-full min-w-0 rounded-lg border border-slate-400 bg-white px-3 py-3 text-base text-slate-950 focus:outline-2 focus:outline-offset-2 focus:outline-primary";
const button = "rounded-lg bg-primary px-5 py-3 font-semibold text-white hover:opacity-90 disabled:opacity-60";
const card = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-8";
const title = "font-headline text-2xl font-bold text-primary";
const links = [
  ["visor-catastral", "Visor catastral", MapPinned],
  ["calculadora", "Calculadora urbana", Calculator],
  ["calculadora-rustica", "Calculadora rústica", Wheat],
] as const;

export default function Detector() {
  const [ref, setRef] = useState("");
  const rc = normalize(ref);
  const [record, setRecord] = useState(blank);
  const [actual, setActual] = useState(blank);
  const [data, setData] = useState<RecordData>();
  const [manual, setManual] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [issue, setIssue] = useState("");
  const [useMatch, setUseMatch] = useState("");
  const [annex, setAnnex] = useState("");
  const [result, setResult] = useState<ReturnType<typeof compare>>([]);
  const report = useRef<HTMLElement>(null);
  const count = result.filter(item => item.review).length;
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("rc");
    if (initial && valid(initial)) setRef(normalize(initial));
  }, []);
  useEffect(() => { if (result.length) report.current?.focus(); }, [result]);
  function reset() {
    setRecord(blank); setActual(blank); setManual(false); setData(undefined);
    setError(""); setIssue(""); setResult([]); setUseMatch(""); setAnnex("");
  }
  async function lookup() {
    if (!valid(rc)) { setError("Introduzca una referencia de 14, 18 o 20 letras y números."); return; }
    setBusy(true); setError("");
    try {
      const row = await queryCatastro<RecordData>("/catastro/buscar-rc", { referencia_catastral: rc });
      try { checkRecord(row, rc); } catch (e) { setError((e as Error).message); return; }
      reset(); setData(row); setRecord(fromRecord(row));
    } catch { setError("La consulta no está disponible. Puede volver a intentarlo o utilizar su ficha en modo manual."); }
    finally { setBusy(false); }
  }
  return (
    <div className="relative mx-auto -mt-10 max-w-5xl space-y-6 px-5 pb-16 print:mt-0">
      <section className={card + " print:hidden"}>
        <h2 className={title}>1. Localice su inmueble.</h2>
        <form className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end" onSubmit={e=>{ e.preventDefault(); void lookup(); }}>
          <label className="flex-1 font-medium">Referencia catastral.
            <input className={input + " font-mono uppercase"} value={ref} disabled={busy} maxLength={32} placeholder="14, 18 o 20 caracteres" onChange={e=>{setError(""); setRef(e.target.value.toUpperCase());}} />
          </label>
          <button className={button} disabled={busy}>{busy ? "Consultando…" : "Consultar Catastro"}</button>
        </form>
        <p className="mt-3 text-sm text-slate-600">En un edificio con varias viviendas, use la referencia completa de 20 caracteres. Solo se consulta la referencia. Las medidas que escriba se comparan en su navegador.</p>
        {error && <p className="mt-3 text-red-800" role="alert">{error}</p>}
        <div className="mt-4 flex flex-wrap gap-5">
          <button className="font-semibold text-primary underline" disabled={busy} onClick={()=>{reset();setManual(true);}}>Introducir la ficha a mano</button>
          {(manual || data || ref) && <button className="underline" disabled={busy} onClick={()=>{reset();setRef("");}}>Empezar de nuevo</button>}
        </div>
      </section>
      {(data || manual) && <form className={card + " print:hidden"} onChange={()=>{setResult([]);setIssue("");}} onSubmit={e=>{
        e.preventDefault();
        try { setResult(compare(record,actual,useMatch,annex)); setIssue(""); }
        catch (err) {setIssue((err as Error).message);}
      }}>
        <h2 className={title}>2. Compare los datos.</h2>
        <p role="status" className="my-4 rounded-lg bg-slate-100 p-4 font-medium">{data ? [data.rc, data.municipio, data.uso].filter(Boolean).join(" · ") : "Ficha manual. Copie los datos de su documento catastral."}</p>
        <p>Rellene solo lo que pueda comprobar. Compare metros construidos, incluidos los elementos comunes que correspondan, nunca metros útiles. Para el terreno use la parcela completa, sin repartirla por cuotas.</p>
        <p className="mt-2 text-sm text-slate-600">Escriba las superficies sin separador de miles, por ejemplo 1250,50. Si falta un dato de Catastro, puede completarlo con su ficha.</p>
        {keys.map(k=><fieldset key={k} className="mt-5 min-w-0">
          <legend className="font-semibold">{fields[k]}.</legend>
          <div className="mt-1 grid grid-cols-2 gap-3">
            <label className="min-w-0 text-sm">Catastro.
              <input className={input+" read-only:bg-slate-100"} inputMode={k==="year"?"numeric":"decimal"} value={record[k]} readOnly={!!data && !!fromRecord(data)[k]} onChange={e=>setRecord({...record,[k]:e.target.value})}/>
            </label>
            <label className="min-w-0 text-sm">Su dato.
              <input className={input} inputMode={k==="year"?"numeric":"decimal"} value={actual[k]} onChange={e=>setActual({...actual,[k]:e.target.value})}/>
            </label>
          </div>
        </fieldset>)}
        <div className="my-6 grid gap-5 md:grid-cols-2">
          {(["¿Coincide el uso con el de la ficha?", "¿Coinciden las construcciones, piscina, garaje y demás anexos?"]).map((q,i)=><label className="flex min-w-0 flex-col justify-between font-medium" key={q}>{q}
            <select className={input} value={i?annex:useMatch} onChange={e=>(i?setAnnex:setUseMatch)(e.target.value)}>
              <option value="">Sin comprobar</option><option value="same">Sí</option><option value="different">No</option>
            </select></label>)}
        </div>
        {issue && <p className="mb-3 text-red-800" role="alert">{issue}</p>}
        <button className={button}>Ver diagnóstico gratuito</button>
      </form>}
      {result.length>0 && <section ref={report} tabIndex={-1} aria-label="Diagnóstico orientativo" className={card}>
        <h2 className={title}>{count ? (count===1?"1 diferencia para revisar.":count+" diferencias para revisar.") : "Sin diferencias en los datos comparados."}</h2>
        <p className="my-3">{data ? data.rc + " · Consulta catastral y datos aportados." : "Comparación manual."} Comprobaciones realizadas: {result.length} de 5.</p>
        {result.map(item=><div key={item.label} className="flex items-start gap-3 border-t py-4">
          {item.review?<AlertTriangle aria-hidden className="shrink-0 text-amber-700"/>:<CheckCircle2 aria-hidden className="shrink-0 text-emerald-700"/>}
          <div><h3 className="font-bold">{item.label}.</h3><p>{item.detail}</p></div>
        </div>)}
        <p className="rounded-lg bg-amber-50 p-4 text-amber-950">Resultado orientativo. Una diferencia requiere comprobación documental. Este análisis no acredita errores, titularidad ni derecho a una reducción del IBI.</p>
        <div className="mt-5 flex flex-wrap items-center gap-5 print:hidden">
          <a className={button} target="_blank" rel="noopener noreferrer" href={whatsappUrl("Hola, quiero solicitar una revisión técnica de mi inmueble tras utilizar el detector catastral.")}>Solicitar revisión por WhatsApp</a>
          <button className="underline" onClick={()=>window.print()}>Imprimir o guardar como PDF</button>
        </div>
      </section>}
      <section className={card+" print:hidden"}>
        <h2 className={title}>Consulte el mapa y las valoraciones.</h2>
        <p className="my-3">{valid(rc) ? "Se abrirá otra pestaña con la referencia indicada. Pulse buscar en el visor o en la calculadora urbana." : "Abra el visor o una calculadora en otra pestaña para consultar su finca."}</p>
        <div className="grid gap-3 sm:grid-cols-3">{links.map(([slug,label,Icon])=>
          <Link key={slug} prefetch={false} target="_blank" rel="noopener noreferrer" href={{ pathname: "/herramientas/" + slug, query: valid(rc) ? { rc } : undefined }} className="flex items-center gap-3 rounded-xl border border-slate-300 p-4 font-semibold text-primary hover:bg-slate-100"><Icon aria-hidden className="shrink-0"/>{label}</Link>)}</div>
        <p className="mt-6">Si la diferencia afecta al recibo, consulte la <Link href="/servicios/reduccion-ibi" className="underline">revisión del IBI</Link>. Para errores de superficie o uso, consulte la <Link className="underline" href="/servicios/revision-valor-catastral-ibi">modificación del valor catastral</Link>.</p>
      </section>
    </div>
  );
}
