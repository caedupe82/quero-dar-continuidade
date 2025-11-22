
import { allDraws, saveDraws, randomUnique, syncDrawsFromSource } from '../utils/quina';
import { useState } from 'react';

function pad(n: number) { return n.toString().padStart(2, '0'); }

export default function AdminDraws() {
  const [draws, setDraws] = useState(allDraws());

  const addRandom = () => {
    const nextContest = (draws.length ? Math.max(...draws.map(d=>d.contest)) : 0) + 1;
    const d = { contest: nextContest, date: new Date().toISOString(), numbers: randomUnique(5,1,80) };
    const updated = [...draws, d];
    setDraws(updated); saveDraws(updated);
  };
  const clearAll = () => { setDraws([]); saveDraws([]); };
  const syncNow = async () => {
    const updated = await syncDrawsFromSource();
    setDraws(updated);
  };

  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-3">Concursos</h2>
      <div className="flex gap-2 mb-3">
        <button className="btn" onClick={syncNow}>Sincronizar (CAIXA/CSV)</button>
        <button className="btn btn-secondary" onClick={addRandom}>Adicionar Aleatório</button>
        <button className="btn btn-danger" onClick={clearAll}>Limpar Todos</button>
      </div>
      <div className="overflow-auto">
        <table className="w-full border-collapse">
          <thead><tr className="text-left border-b border-border"><th className="p-2">Concurso</th><th className="p-2">Data</th><th className="p-2">Dezenas</th></tr></thead>
          <tbody>
            {draws.map(d => (
              <tr key={d.contest} className="border-b border-border">
                <td className="p-2">#{d.contest}</td>
                <td className="p-2">{new Date(d.date).toLocaleString()}</td>
                <td className="p-2">{d.numbers.map(n => <span key={n} className="pill mr-1">{pad(n)}</span>)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-muted mt-2">Em modo CAIXA, o app busca o último concurso e retrocede para compor o histórico.</p>
    </div>
  );
}
