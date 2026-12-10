export default function Habilidades() {
  const tecnicas = [
    ['HTML5 y CSS3', 90, 'bi-filetype-html'],
    ['JavaScript (ES6+)', 82, 'bi-filetype-js'],
    ['React y Bootstrap 5', 80, 'bi-bootstrap'],
    ['Git y GitHub', 85, 'bi-git'],
  ];

  const blandas = [
    ['Comunicación asertiva', 'Avanzado'],
    ['Trabajo en equipo', 'Avanzado'],
    ['Resolución de problemas', 'Intermedio'],
    ['Gestión del tiempo', 'Intermedio'],
  ];

  return (
    <section id="habilidades" className="sp-section" aria-labelledby="habilidades-titulo">
      <div className="container">
        <p className="sp-eyebrow">03 / HABILIDADES</p>
        <h2 id="habilidades-titulo">Herramientas y forma de trabajar.</h2>
        <p className="text-secondary mb-5">Competencias técnicas y habilidades profesionales.</p>

        <div className="row g-5">
          <div className="col-12 col-lg-7">
            <div className="card p-4 h-100">
              <h3 className="h5 mb-4">Competencias técnicas</h3>
              {tecnicas.map(([nombre, nivel, icono]) => (
                <div className="mb-4 last-mb-0" key={nombre}>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="fw-semibold">
                      <i className={`bi ${icono} text-primary me-2`} aria-hidden="true" />
                      {nombre}
                    </span>
                    <span className="badge bg-primary-subtle text-primary fw-bold">{nivel}%</span>
                  </div>
                  <div
                    className="progress"
                    role="progressbar"
                    aria-label={nombre}
                    aria-valuenow={nivel}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div className="progress-bar" style={{ width: `${nivel}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-12 col-lg-5">
            <div className="card sp-soft h-100">
              <div className="card-body p-4 d-flex flex-column">
                <h3 className="h5 mb-4">Habilidades personales</h3>
                <ul className="list-unstyled mb-4">
                  {blandas.map(([nombre, nivel]) => (
                    <li
                      key={nombre}
                      className="d-flex justify-content-between align-items-center py-2 border-bottom"
                    >
                      <span className="fw-medium">{nombre}</span>
                      <span className="badge text-bg-light border text-dark">{nivel}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-2">
                  <span className="badge bg-primary-subtle text-primary mb-2">En aprendizaje continuo</span>
                  <p className="small text-secondary mb-0">
                    Despliegue en la nube con Firebase Hosting, consumo de APIs y TypeScript.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}