export default function SobreMi() {
  const fortalezas = [
    ['bi-lightbulb', 'Curiosidad técnica', 'Exploro nuevas herramientas y buenas prácticas para resolver problemas de forma eficiente.'],
    ['bi-people', 'Trabajo colaborativo', 'Me comunico con claridad y aporto orden en proyectos desarrollados en equipo.'],
    ['bi-check2-circle', 'Atención al detalle', 'Cuido la estructura del código, la accesibilidad y la experiencia en cada pantalla.'],
  ];

  return (
    <section id="sobre-mi" className="sp-section" aria-labelledby="sobre-titulo">
      <div className="container">
        <div className="row g-4 mb-5 align-items-end">
          <div className="col-12 col-lg-5">
            <p className="sp-eyebrow">01 / SOBRE MÍ</p>
            <h2 id="sobre-titulo" className="mb-0">
              La tecnología empieza<br />por las personas.
            </h2>
          </div>
          <div className="col-12 col-lg-7 text-secondary">
            <p>
              Soy estudiante de Ingeniería de Sistemas en la Universidad Francisco de Paula Santander
              Seccional Ocaña (UFPSO). Me apasiona analizar problemas, estructurar soluciones lógicas
              y transformarlas en aplicaciones web intuitivas.
            </p>
            <p className="mb-0">
              <strong className="text-dark">Áreas de interés:</strong>{' '}
              desarrollo frontend con React, diseño de interfaces responsivas, bases de datos y control de versiones con Git.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {fortalezas.map(([icono, titulo, descripcion]) => (
            <div className="col-12 col-md-4" key={titulo}>
              <article className="card sp-card-hover h-100 p-4">
                <div className="sp-icon bg-primary-subtle text-primary mb-3">
                  <i className={`bi ${icono}`} aria-hidden="true" />
                </div>
                <h3 className="h5">{titulo}</h3>
                <p className="text-secondary small mb-0">{descripcion}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
