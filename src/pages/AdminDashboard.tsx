
import { allUsers } from '../utils/auth';
import { allDraws } from '../utils/quina';

export default function AdminDashboard() {
  const users = allUsers();
  const draws = allDraws();
  const players = users.filter(u => u.role === 'user');
  const withPicks = players.filter(u => u.picks && u.picks.length === 20).length;

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="card"><b>Usuários</b><div className="text-2xl mt-2">{players.length}</div></div>
      <div className="card"><b>Palpites salvos</b><div className="text-2xl mt-2">{withPicks}/{players.length}</div></div>
      <div className="card"><b>Concursos</b><div className="text-2xl mt-2">{draws.length}</div></div>
    </div>
  );
}
