import Input from '../atomos/Input'

interface CampoFormularioProps {
  etiqueta: string
  id: string
  tipo: string
  valor: string
  alCambiar: (valor: string) => void
  error?: string
  soloLectura?: boolean
  ayuda?: string
  autoComplete?: string
  placeholder?: string
  sugerencias?: string[]
}

function CampoFormulario({
  etiqueta,
  id,
  tipo,
  valor,
  alCambiar,
  error = '',
  soloLectura = false,
  ayuda = '',
  autoComplete,
  placeholder,
  sugerencias = [],
}: CampoFormularioProps) {
  const idLista = sugerencias.length > 0 ? `${id}-sugerencias` : undefined

  return (
    <div>
      <label className="form-label" htmlFor={id}>{etiqueta}</label>
      <Input
        id={id}
        tipo={tipo}
        valor={valor}
        alCambiar={alCambiar}
        invalido={error !== ''}
        soloLectura={soloLectura}
        autoComplete={autoComplete}
        placeholder={placeholder}
        lista={idLista}
      />
      {idLista && (
        <datalist id={idLista}>
          {sugerencias.map((sugerencia) => <option key={sugerencia} value={sugerencia} />)}
        </datalist>
      )}
      {error !== '' && <div className="invalid-feedback">{error}</div>}
      {ayuda !== '' && <div className="form-text">{ayuda}</div>}
    </div>
  )
}

export default CampoFormulario
