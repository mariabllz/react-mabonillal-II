export default function Formacion() {
  const estudios = [
    {
      titulo: 'Ingeniería de Sistemas',
      institucion: 'Universidad Francisco de Paula Santander Ocaña',
      periodo: 'En curso',
      estado: 'Pregrado',
      color: 'primary',
      icono: 'bi-mortarboard',
      detalle: 'Formación en algoritmos, estructuras de datos, ingeniería de software y desarrollo web.',
    },
    {
      titulo: 'Desarrollo Web con React y Bootstrap',
      institucion: 'Desarrollo de Aplicaciones Web · UFPSO',
      periodo: '2026',
      estado: 'Proyecto académico',
      color: 'success',
      icono: 'bi-filetype-jsx',
      detalle: 'Arquitectura basada en componentes, consumo de servicios, diseño responsivo y despliegue.',
    },
    {
      titulo: 'Control de Versiones con Git y GitHub',
      institucion: 'Formación Complementaria',
      periodo: '2025 — 2026',
      estado: 'Certificado',
      color: 'dark',
      icono: 'bi-git',
      detalle: 'Gestión de repositorios, historial de commits descriptivos y flujo de trabajo continuo.',
    },
  ];

  return (
    <section id="formacion" className="sp-section sp-soft" aria-labelledby="formacion-titulo">
      <div className="container">
        <p className="sp-eyebrow">02 / FORMACIÓN</p>
        <h2 id="formacion-titulo">Aprender para construir mejor.</h2>
        <p className="text-secondary mb-5">Base académica y actualización constante en tecnologías web.</p>

        <div className="row g-4">
          {estudios.map((estudio) => (
            <div className="col-12 col-md-6 col-lg-4" key={estudio.titulo}>
              <article className="card sp-card-hover h-100">
                <div className="card-body p-4 d-flex flex-column">
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <span className="sp-icon bg-primary-subtle text-primary">
                      <i className={`bi ${estudio.icono}`} aria-hidden="true" />
                    </span>
                    <span className={`badge text-bg-${estudio.color} rounded-pill px-3 py-2`}>
                      {estudio.estado}
                    </span>
                  </div>
                  <p className="small text-primary fw-semibold mb-1">{estudio.periodo}</p>
                  <h3 className="h5 mb-2">{estudio.titulo}</h3>
                  <p className="fw-medium small text-dark mb-3">{estudio.institucion}</p>
                  <p className="text-secondary small mb-0 mt-auto">{estudio.detalle}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}