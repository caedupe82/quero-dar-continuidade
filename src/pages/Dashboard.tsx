
import { currentUser } from '../utils/auth';
import { getConfig } from '../utils/quina';

export default function Dashboard() {
  const user = currentUser();
  const cfg = getConfig();
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="card">
        <h2 className="text-xl font-bold mb-1">Bem-vindo ao BOLÃOCLUB</h2>
        <p className="text-muted">PWA com palpite e resultados da QUINA via CAIXA/CSV.</p>
        <p className="mt-3">Prazo para palpite: <b>{new Date(cfg.picksDeadline).toLocaleString()}</b></p>
        <p className="mt-1">Fonte: <b>{cfg.sourceType.toUpperCase()}</b></p>
      </div>
      <div className="card">
        <h3 className="font-semibold mb-2">Conta</h3>
        {user ? <>
          <p>Nome: <b>{user.name}</b></p>
          <p>E-mail: <b>{user.email}</b></p>
          <p>Papel: <b>{user.role}</b></p>
        </> : <p className="text-muted">Faça login ou cadastre-se para participar.</p>}
      </div>
    </div>
  );
}
