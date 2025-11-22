
import { allUsers } from '../utils/auth';
import { allDraws, cycleDraws, hits, getConfig } from '../utils/quina';

export default function Ranking() {
  const users = allUsers().filter(u => u.role === 'user');
  const draws = allDraws();
  const { cycleStart } = getConfig();
  const window = cycleDraws(draws, cycleStart);

  const scores = users.map(u => {
    const total = (u.picks?.length === 20) ? window.reduce((acc, d) => acc + hits(u.picks!, d).length, 0) : 0;
    return { id: u.id, name: u.name, total };
  }).sort((a,b)=> b.total - a.total);
  const cold = [...scores].sort((a,b)=> a.total - b.total);

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="card">
        <h2 className="text-xl font-bold mb-1">Mais pontos (Prêmio principal)</h2>
        <p className="text-muted mb-2">Período iniciado em {new Date(cycleStart).toLocaleDateString()} — {window.length} concursos computados.</p>
        <ol className="space-y-1">
          {scores.slice(0,10).map((s,i)=>(<li key={s.id}>{i+1}. <b>{s.name}</b> — {s.total} pts</li>))}
        </ol>
      </div>
      <div className="card">
        <h2 className="text-xl font-bold mb-1">Menos pontos (Pé frio)</h2>
        <ol className="space-y-1">
          {cold.slice(0,10).map((s,i)=>(<li key={s.id}>{i+1}. <b>{s.name}</b> — {s.total} pts</li>))}
        </ol>
      </div>
    </div>
  );
}
