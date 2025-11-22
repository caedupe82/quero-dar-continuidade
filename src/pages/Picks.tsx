
import { useEffect, useState } from 'react';
import NumberGrid from '../components/NumberGrid';
import { currentUser, updateUser } from '../utils/auth';
import { getConfig } from '../utils/quina';

export default function Picks() {
  const user = currentUser();
  const [chosen, setChosen] = useState<number[]>(user?.picks ?? []);
  const cfg = getConfig();
  const locked = new Date() > new Date(cfg.picksDeadline) || (user?.picks && user.picks.length === 20);

  useEffect(() => { setChosen(user?.picks ?? []); }, []);

  const toggle = (n: number) => {
    if (locked) return;
    setChosen(prev => {
      const has = prev.includes(n);
      if (has) return prev.filter(x => x !== n);
      if (prev.length >= 20) return prev;
      return [...prev, n].sort((a,b)=>a-b);
    });
  };

  const save = () => {
    if (!user) return;
    if (chosen.length !== 20) { alert('Selecione exatamente 20 dezenas.'); return; }
    user.picks = chosen;
    updateUser(user);
    alert('Palpite salvo!');
  };

  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-1">Escolha suas 20 dezenas (01–80)</h2>
      <p className="text-muted mb-2">Azul escuro: escolhidas. Após o prazo, não é possível alterar.</p>
      <NumberGrid chosen={chosen} onToggle={toggle} locked={locked} />
      <div className="flex items-center gap-2 mt-3">
        <span className="pill">Selecionadas: {chosen.length}/20</span>
        <button className="btn ml-auto" onClick={save} disabled={locked || chosen.length !== 20}>Salvar Palpite</button>
      </div>
      {locked && <p className="text-muted mt-2">Palpites bloqueados (prazo expirado ou já salvo).</p>}
    </div>
  );
}
