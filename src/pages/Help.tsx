
export default function Help() {
  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-2">Ajuda</h2>
      <ol className="list-decimal ml-6 space-y-1 text-muted">
        <li>Admin define a fonte (CAIXA via proxy ou CSV) e prazos em Configurações.</li>
        <li>Usuário escolhe 20 dezenas e salva.</li>
        <li>Resultados atualizam automaticamente no carregamento.</li>
      </ol>
    </div>
  );
}
