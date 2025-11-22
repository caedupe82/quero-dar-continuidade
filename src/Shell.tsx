
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import './index.css';
import { currentUser, logout } from './utils/auth';
import { useEffect } from 'react';
import { syncDrawsFromSource } from './utils/quina';

const menu = [
  { to: '/', label: 'Início', exact: true },
  { to: '/picks', label: 'Meu Palpite' },
  { to: '/results', label: 'Resultados' },
  { to: '/ranking', label: 'Ranking' },
  { to: '/terms', label: 'Termos' },
  { to: '/admin', label: 'Painel Admin', admin: true },
  { to: '/admin/config', label: 'Configurações', admin: true },
  { to: '/admin/users', label: 'Usuários', admin: true },
  { to: '/admin/draws', label: 'Concursos', admin: true },
  { to: '/help', label: 'Ajuda' }
];

export default function Shell() {
  const user = currentUser();
  const nav = useNavigate();

  useEffect(() => {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
    syncDrawsFromSource();
  }, []);

  return (
    <div className="h-full grid md:grid-cols-[260px_1fr]">
      <aside className="bg-panel border-r border-border p-4 space-y-3 sticky top-0">
        <div className="flex items-center gap-2">
          <div className="text-xl font-extrabold tracking-wide">BOLÃOCLUB</div>
          <span className="ml-auto md:hidden pill">Menu</span>
        </div>
        <nav className="space-y-1">
          {menu.map((m, idx) => {
            const isAdminItem = !!m.admin;
            const canSee = !isAdminItem || user?.role === 'admin';
            return (
              <NavLink
                key={idx}
                to={m.to}
                end={m.exact as any}
                className={({ isActive }) =>
                  [
                    "menu-link",
                    isActive ? "menu-link-active" : "",
                    (!canSee ? "pointer-events-none opacity-40" : "")
                  ].join(" ")
                }
                onClick={e => { if (!canSee) e.preventDefault(); }}
              >
                {m.label}
              </NavLink>
            );
          })}
        </nav>
        <div className="mt-6">
          {user ? (
            <div className="flex items-center gap-2">
              <span className="pill">{user.name} ({user.role})</span>
              <button className="btn btn-secondary ml-auto" onClick={() => { logout(); nav('/login'); }}>Sair</button>
            </div>
          ) : (
            <div className="flex gap-2">
              <NavLink to="/login" className="btn">Entrar</NavLink>
              <NavLink to="/register" className="btn btn-secondary">Cadastrar</NavLink>
            </div>
          )}
        </div>
      </aside>
      <main className="p-5 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
