export default function Footer() {
  return (
    <footer className="sp-footer py-5">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-12 col-md-7">
            <p className="small sp-muted text-uppercase fw-semibold mb-2">Sigamos en contacto</p>
            <h2 className="h3 text-white mb-3">Las buenas ideas empiezan con una conversación.</h2>
            <a href="#contacto" className="btn btn-outline-light btn-sm">
              <i className="bi bi-envelope me-2" aria-hidden="true" />
              Ir al formulario de contacto
            </a>
          </div>

          <div className="col-12 col-md-5 text-md-end">
            <p className="small sp-muted mb-2">Perfiles y código</p>
            <div className="d-flex gap-4 justify-content-md-end">
              <a
                href="https://github.com/mariabllz/react-mabonillal-II"
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none"
              >
                <i className="bi bi-github me-2" aria-hidden="true" />
                GitHub
              </a>
              <a
                href="mailto:mabonillal@ufpso.edu.co"
                className="text-decoration-none"
              >
                <i className="bi bi-envelope-at me-2" aria-hidden="true" />
                Correo UFPSO
              </a>
            </div>
          </div>
        </div>

        <div className="border-top border-secondary mt-4 pt-4 small sp-muted">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span>© {new Date().getFullYear()} María Bonilla · Ingeniería de Sistemas UFPSO.</span>
            <a href="#perfil" className="text-decoration-none">
              Volver arriba <i className="bi bi-arrow-up ms-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
