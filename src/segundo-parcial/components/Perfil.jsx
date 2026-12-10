export default function Perfil() {
  return (
    <section id="perfil" className="sp-hero" aria-labelledby="perfil-titulo">
      <div className="container py-5">
        <div className="row align-items-center g-5 py-lg-3">
          <div className="col-12 col-lg-7">
            <p className="sp-eyebrow">INGENIERÍA DE SISTEMAS · DESARROLLO WEB</p>
            <span className="badge sp-badge-status mb-3">
              <i className="bi bi-circle-fill me-2 small" aria-hidden="true" />
              Disponible para proyectos y prácticas
            </span>
            <h1 id="perfil-titulo" className="display-3 fw-bold mb-3">
              María <span className="text-primary">Bonilla.</span>
            </h1>
            <p className="fs-4 fw-semibold text-dark mb-3">
              Estudiante de Ingeniería de Sistemas &amp; Desarrolladora Web
            </p>
            <p className="lead text-secondary sp-readable">
              Construyo interfaces web modernas, accesibles y bien estructuradas con React y Bootstrap,
              enfocadas en brindar una experiencia clara para cada usuario.
            </p>

            <div className="d-flex flex-wrap gap-4 my-4 small text-secondary">
              <span>
                <i className="bi bi-geo-alt-fill text-primary me-2" aria-hidden="true" />
                Ocaña, Norte de Santander
              </span>
              <a className="text-decoration-none text-secondary fw-medium" href="mailto:mabonillal@ufpso.edu.co">
                <i className="bi bi-envelope-fill text-primary me-2" aria-hidden="true" />
                mabonillal@ufpso.edu.co
              </a>
            </div>

            <div className="d-flex flex-wrap gap-3 pt-1">
              <a className="btn btn-primary btn-lg" href="#formacion">
                Ver trayectoria <i className="bi bi-arrow-down-right ms-2" aria-hidden="true" />
              </a>
              <a className="btn btn-outline-primary btn-lg" href="#contacto">
                Contactar <i className="bi bi-send ms-2" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="col-12 col-lg-5">
            <figure className="sp-portrait mb-0 mx-auto">
              <img
                className="img-fluid w-100"
                width="600"
                height="700"
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&h=700&q=85"
                alt="Retrato profesional de María Bonilla"
              />
              <figcaption className="p-4 bg-white d-flex align-items-start gap-3">
                <span className="sp-icon bg-primary-subtle text-primary flex-shrink-0">
                  <i className="bi bi-code-slash" aria-hidden="true" />
                </span>
                <div>
                  <strong className="d-block">Desarrollo con propósito</strong>
                  <span className="small text-secondary">
                    Código limpio, diseño responsivo y aprendizaje continuo.
                  </span>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}