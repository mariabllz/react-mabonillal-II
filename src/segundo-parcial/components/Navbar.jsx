export default function Navbar() {
  const enlaces = [
    ['perfil', 'Perfil'],
    ['sobre-mi', 'Sobre mí'],
    ['formacion', 'Formación'],
    ['habilidades', 'Habilidades'],
    ['contacto', 'Contacto'],
  ];

  return (
    <nav
      className="navbar navbar-expand-lg sp-navbar sticky-top border-bottom py-3"
      aria-label="Navegación principal"
    >
      <div className="container">
        <a className="navbar-brand fw-bold d-flex align-items-center" href="#perfil">
          <span className="sp-monogram me-2">MB</span>
          <span>María Bonilla<span className="text-primary">.</span></span>
        </a>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuParcial"
          aria-controls="menuParcial"
          aria-expanded="false"
          aria-label="Abrir navegación"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="menuParcial">
          <ul className="navbar-nav ms-auto gap-lg-3 my-3 my-lg-0">
            {enlaces.map(([id, label]) => (
              <li className="nav-item" key={id}>
                <a className="nav-link px-2" href={`#${id}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary ms-lg-4" href="#contacto">
            Hablemos <i className="bi bi-chat-dots ms-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </nav>
  );
}