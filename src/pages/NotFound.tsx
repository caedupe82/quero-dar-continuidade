
import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <div className="card max-w-lg mx-auto my-10 text-center">
      <h2 className="text-2xl font-bold">404</h2>
      <p className="text-muted mb-4">Página não encontrada.</p>
      <Link className="btn" to="/">Voltar</Link>
    </div>
  );
}
