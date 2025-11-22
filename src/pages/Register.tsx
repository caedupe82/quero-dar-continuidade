
import { useState } from 'react';
import { register } from '../utils/auth';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const nav = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agree) { setErr('É necessário aceitar os termos.'); return; }
    try { register(name, email, password); nav('/'); }
    catch (e: any) { setErr(e.message); }
  };

  return (
    <div className="card max-w-xl mx-auto my-10">
      <h2 className="text-xl font-bold mb-2">Cadastrar</h2>
      {err && <p className="text-danger mb-2">{err}</p>}
      <form onSubmit={submit} className="space-y-3">
        <input className="input" placeholder="Nome" value={name} onChange={e=>setName(e.target.value)} />
        <input className="input" placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" placeholder="Senha" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={agree} onChange={e=>setAgree(e.target.checked)} />
          Aceito os <Link to="/terms" className="underline">termos de uso</Link>
        </label>
        <button className="btn w-full" type="submit" disabled={!agree}>Criar conta</button>
      </form>
      <p className="text-muted mt-3"><Link to="/login" className="underline">Já tenho conta</Link></p>
    </div>
  );
}
