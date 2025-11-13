// src/app/page.tsx
import Image from 'next/image';

export default function HomePage() {
  return (
    <main className="bg-dark text-light min-vh-100">
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center gap-2" href="#hero">
            <Image
              src="/mm-logo.png"
              alt="Logo MMPizzeria"
              width={40}
              height={40}
            />
            <span className="fw-bold">MMPizzeria</span>
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#about">
                  Sobre nosotros
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#menu">
                  Menú
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#ubicacion">
                  Ubicación
                </a>
              </li>
              <li className="nav-item">
                <a className="btn btn-danger ms-lg-3" href="#pedido">
                  Haz tu pedido
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" className="py-5 py-lg-6 bg-dark">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <div className="d-flex align-items-center gap-3 mb-3">
                <Image
                  src="/mm-logo.png"
                  alt="Logo MMPizzeria"
                  width={60}
                  height={60}
                />
                <h1 className="display-5 fw-bold mb-0">MMPizzeria</h1>
              </div>
              <h2 className="h4 text-secondary mb-4">
                La pizza oficial de tu universidad 🍕
              </h2>
              <p className="lead mb-4">
                Masa fresca todos los días, ingredientes filete
                y combos pensados para sobrevivir a los ramos más brígidos.
                Pide, come y vuelve a sufrir con calma.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <a href="#pedido" className="btn btn-danger btn-lg">
                  Pedir ahora
                </a>
                <a href="#menu" className="btn btn-outline-light btn-lg">
                  Ver menú
                </a>
              </div>
              <div className="mt-4 small text-muted">
                <span className="me-3">⏰ Lun–Vie: 12:00 – 22:30</span>
                <span>📍 Patio de comidas, campus principal</span>
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <div className="position-relative d-inline-block">
                <div className="rounded-4 overflow-hidden shadow-lg">
                  <Image
                    src="https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg"
                    alt="Pizza en MMPizzeria"
                    width={600}
                    height={400}
                    className="img-fluid"
                  />
                </div>
                <div className="position-absolute top-0 start-0 translate-middle bg-danger text-light rounded-pill px-3 py-2 small fw-semibold">
                  2x1 Martes &amp; Jueves
                </div>
                <div className="position-absolute bottom-0 end-0 translate-middle bg-light text-dark rounded-3 px-3 py-2 small shadow">
                  ⭐ 4.9 / 5 entre estudiantes
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE NOSOTROS */}
      <section id="about" className="py-5 bg-secondary bg-opacity-10">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <h2 className="fw-bold mb-3">Hecha para estudiantes, por estudiantes</h2>
              <p className="mb-3">
                En <strong>MMPizzeria</strong> entendemos lo que es salir
                de un control destruido y necesitar algo rico, rápido
                y a buen precio. Estamos dentro del campus, así que
                no pierdes tiempo ni plata en delivery.
              </p>
              <p className="mb-3">
                Todo nuestro menú está pensado para compartir: pizzas
                grandes, combos con bebida y opciones vegetarianas
                para el grupo completo.
              </p>
              <ul className="list-unstyled">
                <li>✅ Masa fresca y salsa casera</li>
                <li>✅ Opciones carnívoras, veggie y veganas</li>
                <li>✅ Descuentos por carnet universitario</li>
              </ul>
            </div>
            <div className="col-lg-6">
              <div className="row g-3">
                <div className="col-6">
                  <div className="card text-bg-dark h-100">
                    <div className="card-body">
                      <h3 className="h5 card-title">Combos de almuerzo</h3>
                      <p className="card-text small mb-0">
                        Desde <strong>$4.990</strong> con bebida incluida.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="card text-bg-danger h-100">
                    <div className="card-body">
                      <h3 className="h5 card-title">2x1 en clásicas</h3>
                      <p className="card-text small mb-0">
                        Martes y jueves, todo el día.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="card text-bg-light h-100">
                    <div className="card-body text-dark">
                      <h3 className="h5 card-title">¿Grupos grandes?</h3>
                      <p className="card-text small mb-0">
                        Reserva para centros de estudiantes, grupos
                        de proyecto o celebraciones post-examen.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MENÚ DESTACADO */}
      <section id="menu" className="py-5">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold">Menú destacado</h2>
            <p className="text-muted mb-0">
              Algunos hits de MMPizzeria. El menú completo lo ves en
              el local o por WhatsApp.
            </p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 bg-dark border-secondary">
                <div className="card-body">
                  <h3 className="h5 card-title">MMPizza Clásica</h3>
                  <p className="card-text text-muted">
                    Salsa de la casa, mix de quesos, pepperoni y
                    orégano fresco.
                  </p>
                  <p className="fw-bold mb-1">$7.990</p>
                  <p className="small text-success mb-0">
                    🌶 Nivel de picante configurable
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 bg-dark border-secondary">
                <div className="card-body">
                  <h3 className="h5 card-title">Veggie Universitaria</h3>
                  <p className="card-text text-muted">
                    Queso, champiñones, pimentón, aceitunas y tomate
                    cherry.
                  </p>
                  <p className="fw-bold mb-1">$7.490</p>
                  <p className="small text-info mb-0">
                    🥦 Opción vegana disponible
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 bg-dark border-secondary">
                <div className="card-body">
                  <h3 className="h5 card-title">Combo Duo Estudiante</h3>
                  <p className="card-text text-muted">
                    1 pizza grande + 2 bebidas lata + 2 salsas para
                    bordes.
                  </p>
                  <p className="fw-bold mb-1">$10.990</p>
                  <p className="small text-warning mb-0">
                    💳 Descuento con carnet U
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UBICACIÓN */}
      <section id="ubicacion" className="py-5 bg-secondary bg-opacity-10">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <h2 className="fw-bold mb-3">¿Dónde estamos?</h2>
              <p className="mb-3">
                Estamos dentro del campus, en el{' '}
                <strong>patio de comidas principal</strong>, justo al
                lado de la cafetería y frente al edificio de
                Ingeniería.
              </p>
              <ul className="list-unstyled mb-3">
                <li>📍 Campus Universidad — Patio de comidas</li>
                <li>⏰ Lun a Vie: 12:00 – 22:30</li>
                <li>📞 +56 9 1234 5678 (WhatsApp)</li>
              </ul>
              <p className="small text-muted mb-0">
                Ideal para almuerzos entre bloques, tardes de estudio
                o celebraciones post-prueba.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow">
                {/* Aquí podrías incrustar un iframe real de Google Maps */}
                <div className="d-flex align-items-center justify-content-center bg-dark">
                  <span className="text-muted">
                    Mapa de Google Maps aquí
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PEDIDO / CTA */}
      <section id="pedido" className="py-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <h2 className="fw-bold mb-3">Haz tu pedido</h2>
              <p className="mb-3">
                Escríbenos por WhatsApp o completa el formulario y te
                confirmamos el pedido en minutos. También puedes
                pasar directo por el local y pedir en caja.
              </p>
              <ul className="list-unstyled mb-3">
                <li>✅ Retiro en local</li>
                <li>✅ Delivery interno dentro del campus</li>
                <li>✅ Pagos con tarjeta, débito y efectivo</li>
              </ul>
              <a
                href="https://wa.me/56912345678"
                target="_blank"
                className="btn btn-success btn-lg"
              >
                Pedir por WhatsApp
              </a>
            </div>
            <div className="col-lg-6">
              <div className="card bg-dark border-secondary shadow">
                <div className="card-body">
                  <h3 className="h5 mb-3">Formulario rápido</h3>
                  <form>
                    <div className="mb-3">
                      <label className="form-label">Nombre</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Correo U</label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="tu@universidad.cl"
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Pedido</label>
                      <textarea
                        className="form-control"
                        rows={3}
                        placeholder="Ej: 1 MMPizza Clásica, 1 Veggie, 2 bebidas..."
                      />
                    </div>
                    <button type="submit" className="btn btn-danger w-100">
                      Enviar pedido
                    </button>
                  </form>
                  <p className="small text-muted mt-2 mb-0">
                    *Formulario de ejemplo, conecta esto a un backend o servicio
                    de correo cuando quieras dejarlo pro.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-4 border-top border-secondary mt-4">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <span className="small text-muted">
            © {new Date().getFullYear()} MMPizzeria — Dentro de tu universidad.
          </span>
          <span className="small text-muted">
            Hecho con 🍕 y cafeína.
          </span>
        </div>
      </footer>
    </main>
  );
}
