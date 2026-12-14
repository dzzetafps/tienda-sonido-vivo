import { Link } from 'react-router-dom'

const enlaces = [
  { ruta: '/', texto: 'Inicio' },
  { ruta: '/productos', texto: 'Productos' },
  { ruta: '/nosotros', texto: 'Nosotros' },
  { ruta: '/blogs', texto: 'Blogs' },
  { ruta: '/contacto', texto: 'Contacto' },
]

const redes = [
  { url: 'https://www.instagram.com/', texto: 'Instagram' },
  { url: 'https://www.facebook.com/', texto: 'Facebook' },
  { url: 'https://www.youtube.com/', texto: 'YouTube' },
]

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-4 mt-5" data-bs-theme="dark">
      <div className="container">
        <div className="row g-4">
          <section className="col-12 col-md-4" aria-labelledby="footer-tienda">
            <h2 id="footer-tienda" className="h5 text-warning">Sonido Vivo</h2>
            <p className="text-secondary mb-0">
              Tienda de instrumentos musicales y equipos de audio en Viña del Mar.
            </p>
          </section>

          <nav className="col-6 col-md-2" aria-label="Enlaces del pie de página">
            <h2 className="h6">Navegación</h2>
            <ul className="list-unstyled mb-0">
              {enlaces.map(({ ruta, texto }) => (
                <li key={ruta}>
                  <Link className="link-light link-underline-opacity-0" to={ruta}>{texto}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <section className="col-6 col-md-3" aria-labelledby="footer-contacto">
            <h2 id="footer-contacto" className="h6">Contacto</h2>
            <address className="mb-0">
              Avenida Libertad 123, Viña del Mar<br />
              <a className="link-light" href="mailto:contacto@sonidovivo.example">contacto@sonidovivo.example</a><br />
              Lunes a sábado, 10:00 a 20:00
            </address>
          </section>

          <section className="col-12 col-md-3" aria-labelledby="footer-redes">
            <h2 id="footer-redes" className="h6">Síguenos</h2>
            <ul className="list-inline mb-0">
              {redes.map(({ url, texto }) => (
                <li className="list-inline-item" key={texto}>
                  <a className="link-light" href={url} target="_blank" rel="noopener noreferrer">{texto}</a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <p className="text-secondary small text-center border-top border-secondary pt-3 mt-4 mb-0">
          © {new Date().getFullYear()} Sonido Vivo. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}

export default Footer
