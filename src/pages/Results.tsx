
import { currentUser } from '../utils/auth';
import { allDraws, hits } from '../utils/quina';

function pad(n: number) { return n.toString().padStart(2, '0'); }

export default function Results() {
  const user = currentUser();
  const draws = allDraws();
  const picks = user?.picks ?? [];

  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-3">Resultados (últimos)</h2>
      {!picks.length && <p className="text-muted">Você ainda não salvou um palpite.</p>}
      <div className="overflow-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left border-b border-border">
              <th className="p-2">Concurso</th>
              <th className="p-2">Data</th>
              <th className="p-2">Dezenas Sorteadas</th>
              <th className="p-2">Seus Acertos</th>
            </tr>
          </thead>
          <tbody>
            {draws.map(d => {
              const h = hits(picks, d);
              return (
                <tr key={d.contest} className="border-b border-border">
                  <td className="p-2">#{d.contest}</td>
                  <td className="p-2">{new Date(d.date).toLocaleDateString()}</td>
                  <td className="p-2">{d.numbers.map(n => <span key={n} className="pill mr-1">{pad(n)}</span>)}</td>
                  <td className="p-2"><b>{h.length}</b></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
