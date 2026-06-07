/**
 * Public call-to-action block used to send visitors toward publishing.
 * @returns {JSX.Element}
 */
export function CtaBanner() {
  return (
    <section className="cta-banner">
      <h2>¿Quieres crear una publicacion? Ingresa al formulario.</h2>
      <div>
        <a className="green-button" href="/publicar">
          Formulario
        </a>
        <a className="white-button" href="/noticias">
          Noticias
        </a>
      </div>
    </section>
  );
}
