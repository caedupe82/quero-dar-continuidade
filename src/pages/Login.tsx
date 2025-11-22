
import { useState } from 'react';
import { login } from '../utils/auth';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const nav = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    try { login(email, password); nav('/'); }
    catch (e: any) { setErr(e.message); }
  };

  return (
    <div className="card max-w-md mx-auto my-10">
      <h2 className="text-xl font-bold mb-2">Entrar</h2>
      <p className="text-muted mb-4">Admin demo: admin@bolao.club / qualquer senha</p>
      {err && <p className="text-danger mb-2">{err}</p>}
      <form onSubmit={submit} className="space-y-3">
        <input className="input" placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" placeholder="Senha" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn w-full" type="submit">Entrar</button>
      </form>
      <p className="text-muted mt-3">Não tem conta? <Link to="/register" className="underline">Cadastrar</Link></p>
    </div>
  );
}
