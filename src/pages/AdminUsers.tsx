
import { allUsers } from '../utils/auth';

export default function AdminUsers() {
  const users = allUsers().filter(u => u.role === 'user');
  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-3">Usuários</h2>
      <div className="overflow-auto">
        <table className="w-full border-collapse">
          <thead><tr className="text-left border-b border-border"><th className="p-2">Nome</th><th className="p-2">E-mail</th><th className="p-2">Palpites</th><th className="p-2">Desde</th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-b border-border">
                <td className="p-2">{u.name}</td>
                <td className="p-2">{u.email}</td>
                <td className="p-2">{u.picks?.length ?? 0}</td>
                <td className="p-2">{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
