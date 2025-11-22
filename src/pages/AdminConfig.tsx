
import { getConfig, setConfig, syncDrawsFromSource } from '../utils/quina';
import { useState } from 'react';

export default function AdminConfig() {
  const cfg = getConfig();
  const [picksDeadline, setPicksDeadline] = useState(cfg.picksDeadline.slice(0,16));
  const [cycleStart, setCycleStart] = useState(cfg.cycleStart.slice(0,16));
  const [sourceType, setSourceType] = useState(cfg.sourceType);
  const [sourceUrl, setSourceUrl] = useState(cfg.sourceUrl);

  const save = () => {
    setConfig({
      picksDeadline: new Date(picksDeadline).toISOString(),
      cycleStart: new Date(cycleStart).toISOString(),
      sourceType,
      sourceUrl
    });
    alert('Configurações salvas!');
  };

  const syncNow = async () => {
    const d = await syncDrawsFromSource();
    alert(`Sincronizado: ${d.length} concursos.`);
  };

  return (
    <div className="card max-w-2xl">
      <h2 className="text-xl font-bold mb-3">Configurações do Bolão</h2>
      <div className="grid md:grid-cols-2 gap-3">
        <label>Prazo para Palpites
          <input className="input" type="datetime-local" value={picksDeadline} onChange={e=>setPicksDeadline(e.target.value)} />
        </label>
        <label>Início do Ciclo (20 concursos)
          <input className="input" type="datetime-local" value={cycleStart} onChange={e=>setCycleStart(e.target.value)} />
        </label>

        <label>Fonte dos resultados
          <select className="input" value={sourceType} onChange={e=>setSourceType(e.target.value as any)}>
            <option value="caixa">CAIXA (via proxy local)</option>
            <option value="csv">Planilha/CSV</option>
          </select>
        </label>
        <label>URL da Planilha/CSV (se usar CSV)
          <input className="input" placeholder="/data/quina_sample.csv" value={sourceUrl} onChange={e=>setSourceUrl(e.target.value)} />
        </label>
      </div>
      <div className="flex gap-2 mt-4">
        <button className="btn" onClick={save}>Salvar</button>
        <button className="btn btn-secondary" onClick={syncNow}>Sincronizar agora</button>
      </div>
      <p className="text-muted mt-3">CSV esperado: <code>concurso;data;bola1;bola2;bola3;bola4;bola5</code>. Em modo CAIXA, o app usa o proxy do Vite (/api/quina).</p>
    </div>
  );
}
