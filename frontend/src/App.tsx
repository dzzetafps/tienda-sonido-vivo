import { Route, Routes } from 'react-router-dom'

import Navbar from './componentes/organismos/Navbar'
import Footer from './componentes/organismos/Footer'
import RutaAdmin from './componentes/organismos/RutaAdmin'
import RutaProtegida from './componentes/organismos/RutaProtegida'

import Inicio from './paginas/Inicio'
import Productos from './paginas/Productos'
import Contacto from './paginas/Contacto'
import Nosotros from './paginas/Nosotros'
import Blogs from './paginas/Blogs'
import DetalleBlog from './paginas/DetalleBlog'
import DetalleProducto from './paginas/DetalleProducto'
import Carrito from './paginas/Carrito'
import Checkout from './paginas/Checkout'
import CompraError from './paginas/CompraError'
import CompraExitosa from './paginas/CompraExitosa'
import Login from './paginas/Login'
import Registro from './paginas/Registro'
import AdminInicio from './paginas/AdminInicio'
import AdminProductos from './paginas/AdminProductos'
import AdminFormularioProducto from './paginas/AdminFormularioProducto'
import AdminCategorias from './paginas/AdminCategorias'
import AdminReportes from './paginas/AdminReportes'
import AdminUsuarios from './paginas/AdminUsuarios'
import AdminFormularioUsuario from './paginas/AdminFormularioUsuario'
import AdminPedidos from './paginas/AdminPedidos'
import AdminDetallePedido from './paginas/AdminDetallePedido'
import AdminMensajes from './paginas/AdminMensajes'
import MisPedidos from './paginas/MisPedidos'

function App() {
  return (
    <>
      <header>
        <Navbar />
      </header>

      <main className="container py-5">
        <Routes>
          {/* La Forma B exige sesión en las vistas salvo login y registro. */}
          <Route element={<RutaProtegida />}>
          <Route path="/" element={<Inicio />} />

          <Route
            path="/productos"
            element={<Productos />}
          />

          <Route
            path="/producto/:codigo"
            element={<DetalleProducto />}
          />

          <Route
            path="/nosotros"
            element={<Nosotros />}
          />
          </Route>

          <Route path="/login" element={<Login />} />

          <Route
            path="/registro"
            element={<Registro />}
          />

          {/* Rutas que requieren autenticacion */}
          <Route element={<RutaProtegida />}>
            <Route
              path="/contacto"
              element={<Contacto />}
            />

            <Route
              path="/blogs"
              element={<Blogs />}
            />

            <Route
              path="/blogs/:id"
              element={<DetalleBlog />}
            />
          </Route>

          {/* Rutas exclusivas del cliente */}
          <Route
            element={<RutaAdmin roles={['cliente']} />}
          >
            <Route
              path="/carrito"
              element={<Carrito />}
            />

            <Route
              path="/checkout"
              element={<Checkout />}
            />

            <Route
              path="/compra-error"
              element={<CompraError />}
            />

            <Route
              path="/compra-exitosa"
              element={<CompraExitosa />}
            />

            <Route
              path="/mis-pedidos"
              element={<MisPedidos />}
            />
          </Route>

          {/* Rutas exclusivas de administrador */}
          <Route element={<RutaAdmin />}>
            <Route
              path="/admin"
              element={<AdminInicio />}
            />

            <Route
              path="/admin/productos"
              element={<AdminProductos />}
            />

            <Route
              path="/admin/productos/nuevo"
              element={
                <AdminFormularioProducto modo="nuevo" />
              }
            />

            <Route
              path="/admin/productos/editar/:codigo"
              element={
                <AdminFormularioProducto modo="editar" />
              }
            />

            <Route
              path="/admin/categorias"
              element={<AdminCategorias />}
            />

            <Route
              path="/admin/reportes"
              element={<AdminReportes />}
            />

            <Route
              path="/admin/usuarios"
              element={<AdminUsuarios />}
            />

            <Route
              path="/admin/usuarios/nuevo"
              element={
                <AdminFormularioUsuario modo="nuevo" />
              }
            />

            <Route
              path="/admin/usuarios/editar/:id"
              element={
                <AdminFormularioUsuario modo="editar" />
              }
            />

            <Route
              path="/admin/mensajes"
              element={<AdminMensajes />}
            />
          </Route>

          {/* Gestion de pedidos: administrador y vendedor */}
          <Route
            element={
              <RutaAdmin
                roles={['administrador', 'vendedor']}
              />
            }
          >
            <Route
              path="/admin/pedidos"
              element={<AdminPedidos />}
            />

            <Route
              path="/admin/pedidos/:id"
              element={<AdminDetallePedido />}
            />
          </Route>
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App
