import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import TarjetaIndicador from '../componentes/moleculas/TarjetaIndicador'

import {

  resumirCategorias,
} from '../datos/catalogoAdmin'

import { obtenerProductos } from '../datos/productosApi'
import type { Producto } from '../tipos/Producto'
import type { Pedido } from '../tipos/Pedido'
import { leerPedidos } from '../datos/pedidosAdmin'
import { useAuth } from '../context/useAuth'

const secciones = [
  {
    titulo: 'Productos',
    descripcion:
      'Crea, edita y elimina los instrumentos, equipos y accesorios del catálogo.',
    ruta: '/admin/productos',
    boton: 'Gestionar productos',
  },
  {
    titulo: 'Categorías',
    descripcion:
      'Revisa cuántos productos, unidades y valor tiene cada categoría.',
    ruta: '/admin/categorias',
    boton: 'Ver categorías',
  },
  {
    titulo: 'Reportes',
    descripcion:
      'Consulta las ventas, el valor del inventario y los productos con stock bajo.',
    ruta: '/admin/reportes',
    boton: 'Ver reportes',
  },
  {
    titulo: 'Usuarios',
    descripcion:
      'Crea, edita, activa o desactiva las cuentas y asigna roles de cliente, vendedor o administrador.',
    ruta: '/admin/usuarios',
    boton: 'Gestionar usuarios',
  },
  {
    titulo: 'Mensajes',
    descripcion:
      'Lee las consultas que llegan desde el formulario de contacto.',
    ruta: '/admin/mensajes',
    boton: 'Ver mensajes',
  },
  {
    titulo: 'Pedidos',
    descripcion:
      'Revisa las compras de la tienda y actualiza su estado.',
    ruta: '/admin/pedidos',
    boton: 'Ver pedidos',
  },
]

function AdminInicio() {
  const navigate = useNavigate()

  const {
    usuario,
    logout,
    cargando,
  } = useAuth()

  const [catalogo, setCatalogo] = useState<{
    productos: Producto[]
    error: string
  }>({ productos: [], error: '' })

  const [cargandoCatalogo, setCargandoCatalogo] = useState(true)

  useEffect(() => {
    if (cargando || !usuario) return

    let activo = true

    obtenerProductos()
      .then((productos) => {
        if (activo) setCatalogo({ productos, error: '' })
      })
      .catch((error) => {
        if (activo) {
          setCatalogo({
            productos: [],
            error: error instanceof Error
              ? error.message
              : 'No se pudo cargar el catálogo.',
          })
        }
      })
      .finally(() => {
        if (activo) setCargandoCatalogo(false)
      })

    return () => {
      activo = false
    }
  }, [usuario, cargando])
  const [ventas, setVentas] = useState<{
    pedidos: Pedido[]
    error: string
  }>({ pedidos: [], error: '' })

  useEffect(() => {
    if (cargando || !usuario) return

    let activo = true

    leerPedidos().then((resultado) => {
      if (activo) setVentas(resultado)
    })

    return () => {
      activo = false
    }
  }, [usuario, cargando])

  const [errorSalir, setErrorSalir] = useState('')

  const nombreSesion = usuario
    ? `${usuario.nombre} ${usuario.apellidos}`
    : ''

  const indicadores = [
    {
      titulo: 'Productos',
      valor: catalogo.productos.length,
    },
    {
      titulo: 'Sin stock',
      valor: catalogo.productos.filter(
        (producto) => producto.stock === 0,
      ).length,
    },
    {
      titulo: 'Categorías',
      valor: resumirCategorias(
        catalogo.productos,
      ).length,
    },
    {
      titulo: 'Pedidos por enviar',
      valor: ventas.pedidos.filter(
        (pedido) => pedido.estado === 'pagado',
      ).length,
    },
  ]

  async function salir() {
    if (cargando) return

    setErrorSalir('')

    try {
      await logout()
      navigate('/login', { replace: true })
    } catch (error) {
      setErrorSalir(
        error instanceof Error
          ? error.message
          : 'No se pudo cerrar la sesión.',
      )
    }
  }

  return (
    <section>
      <div className="d-flex flex-wrap justify-content-between align-items-start gap-3">
        <div>
          <h1>Panel de administración</h1>

          {nombreSesion && (
            <p className="text-secondary mb-0">
              Sesión iniciada como {nombreSesion}
            </p>
          )}
        </div>

        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={salir}
          disabled={cargando}
        >
          {cargando
            ? 'Cerrando sesión...'
            : 'Cerrar sesión'}
        </button>
      </div>

      {errorSalir && (
        <p
          className="alert alert-danger mt-3"
          role="alert"
        >
          {errorSalir}
        </p>
      )}

      <p className="lead mt-3">
        Administra el catálogo, los usuarios y los
        pedidos de Sonido Vivo.
      </p>

      {cargandoCatalogo ? (<p role="status">Cargando inventario...</p>) : catalogo.error ? (
        <p className="alert alert-danger" role="alert">
          {catalogo.error}
        </p>
      ) : (
        <div className="row g-3 mb-4">
          {indicadores.map((indicador) => (
            <div
              className="col-6 col-lg-3"
              key={indicador.titulo}
            >
              <TarjetaIndicador
                titulo={indicador.titulo}
                valor={indicador.valor}
              />
            </div>
          ))}
        </div>
      )}

      <div className="row g-4">
        {secciones.map((seccion) => (
          <div
            className="col-12 col-md-6"
            key={seccion.titulo}
          >
            <article className="card h-100 shadow-sm">
              <div className="card-body d-flex flex-column">
                <h2 className="h4">
                  {seccion.titulo}
                </h2>

                <p>{seccion.descripcion}</p>

                <Link
                  className="btn btn-primary mt-auto align-self-start"
                  to={seccion.ruta}
                >
                  {seccion.boton}
                </Link>
              </div>
            </article>
          </div>
        ))}
      </div>

      <Link
        className="d-inline-block mt-4"
        to="/"
      >
        Volver a la tienda
      </Link>
    </section>
  )
}

export default AdminInicio