interface InputProps {
  id: string
  tipo: string
  valor: string
  alCambiar: (valor: string) => void 
  invalido?: boolean
  soloLectura?: boolean
  autoComplete?: string
  placeholder?: string
  lista?: string
}

function Input({ id, tipo, valor, alCambiar, invalido = false, soloLectura = false, autoComplete, placeholder, lista }: InputProps) {
  return (
    <input
      id={id}
      name={id}
      type={tipo}
      className={invalido ? 'form-control is-invalid' : 'form-control'}
      value={valor}
      readOnly={soloLectura}
      autoComplete={autoComplete}
      placeholder={placeholder}
      list={lista}
      aria-invalid={invalido}
      onChange={(evento) => alCambiar(evento.target.value)}
    />
  )
}

export default Input
