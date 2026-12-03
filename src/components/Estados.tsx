export function Esqueleto() {
  return (
    <div role="status" aria-label="Carregando" className="flex h-56 animate-pulse items-end gap-3">
      {['h-1/4', 'h-2/5', 'h-1/2', 'h-3/5', 'h-4/5', 'h-full', 'h-3/4'].map((altura) => (
        <div key={altura} className={`flex-1 bg-tinta/15 ${altura}`} />
      ))}
    </div>
  )
}

export function Erro({ mensagem, aoTentar }: { mensagem: string; aoTentar: () => void }) {
  return (
    <div role="alert" className="border-2 border-carimbo p-4 text-carimbo">
      <p>Não foi possível consultar o IBGE ({mensagem}).</p>
      <button type="button" onClick={aoTentar} className="mt-2 font-bold underline">
        Tentar de novo
      </button>
    </div>
  )
}

export function Vazio({ children }: { children: string }) {
  return <p className="border-2 border-dashed border-tinta/30 p-6 text-center">{children}</p>
}
