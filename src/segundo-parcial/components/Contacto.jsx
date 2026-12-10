import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Contacto = () => {
  const formRef = useRef(null);
  const [estado, setEstado] = useState('idle'); // 'idle' | 'enviando' | 'exito' | 'error'
  const [mensajeError, setMensajeError] = useState('');

  const enviarFormulario = async (e) => {
    e.preventDefault();
    setEstado('enviando');
    setMensajeError('');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setEstado('error');
      setMensajeError('Faltan las variables de entorno de EmailJS en el archivo .env.');
      return;
    }

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, {
        publicKey,
      });
      setEstado('exito');
      formRef.current.reset();
    } catch (error) {
      setEstado('error');
      setMensajeError(
        error?.text || 'Ocurrió un error al enviar el mensaje. Intenta nuevamente.'
      );
    }
  };

  return (
    <section id="contacto" className="py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-body p-4 p-md-5">
                <h2 className="h3 fw-bold mb-2 text-center">Contacto</h2>
                <p className="text-muted text-center mb-4">
                  ¿Tienes alguna propuesta o consulta? Escríbeme y te responderé pronto.
                </p>

                {estado === 'exito' && (
                  <div className="alert alert-success alert-dismissible fade show" role="alert">
                    <strong>¡Mensaje enviado!</strong> Gracias por contactarme, revisaré tu correo pronto.
                    <button
                      type="button"
                      className="btn-close"
                      aria-label="Cerrar"
                      onClick={() => setEstado('idle')}
                    />
                  </div>
                )}

                {estado === 'error' && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    <strong>No se pudo enviar:</strong> {mensajeError}
                    <button
                      type="button"
                      className="btn-close"
                      aria-label="Cerrar"
                      onClick={() => setEstado('idle')}
                    />
                  </div>
                )}

                <form ref={formRef} onSubmit={enviarFormulario}>
                  <div className="mb-3">
                    <label htmlFor="user_name" className="form-label fw-semibold">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="user_name"
                      name="user_name"
                      placeholder="Ej. María Gómez"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="user_email" className="form-label fw-semibold">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="user_email"
                      name="user_email"
                      placeholder="Ej. maria@correo.com"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="message" className="form-label fw-semibold">
                      Mensaje
                    </label>
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      rows="4"
                      placeholder="Escribe aquí tu mensaje..."
                      required
                    />
                  </div>

                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                      disabled={estado === 'enviando'}
                    >
                      {estado === 'enviando' ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          />
                          Enviando mensaje...
                        </>
                      ) : (
                        'Enviar mensaje'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;