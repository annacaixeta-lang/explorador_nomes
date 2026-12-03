type Props = {
  favoritos: string[]
  aoAbrir: (nome: string) => void
  aoRemover: (nome: string) => void
}

export function Favoritos({ favoritos, aoAbrir, aoRemover }: Props) {
  return (
    <aside className="border-t-4 border-double border-tinta pt-3">
      <h2 className="font-titulo text-xl font-bold">Favoritos</h2>
      {favoritos.length === 0 ? (
        <p className="mt-2 text-sm">Marque ☆ em um nome pesquisado para guardar aqui.</p>
      ) : (
        <ul className="mt-2 space-y-1">
          {favoritos.map((nome) => (
            <li key={nome} className="flex justify-between">
              <button type="button" onClick={() => aoAbrir(nome)} className="hover:underline">
                {nome}
              </button>
              <button type="button" onClick={() => aoRemover(nome)} aria-label={`Remover ${nome} dos favoritos`}>
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}
