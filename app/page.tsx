import Image from "next/image";

const APP_URL = "https://af-minimarket.vercel.app";
const WHATSAPP_URL =
  "https://wa.me/543447564170?text=" +
  encodeURIComponent("Hola! Quiero saber más sobre AF Market para mi comercio.");

const features = [
  {
    icon: "M3 5v14M7 5v14M10 5v14M14 5v14M17 5v14M21 5v14",
    title: "Terminal de cobro con escáner",
    text: "Pasá el código de barras y listo: suma al ticket con un bip de confirmación. Calcula el vuelto y acepta efectivo, tarjeta, transferencia y Mercado Pago.",
  },
  {
    icon: "M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8",
    title: "Inventario siempre al día",
    text: "Cada venta descuenta stock automáticamente. Cargá tus productos a mano, desde Excel o desde nuestra base de productos.",
  },
  {
    icon: "M19 5L5 19M6.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17.5 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    title: "Precios con tu margen",
    text: "Definí el porcentaje de ganancia por categoría y el precio de venta se calcula solo. ¿Aumentó el proveedor? Actualizás todo de una vez.",
  },
  {
    icon: "M4 4h12a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2V4zM8 8h6M8 12h6M8 16h3",
    title: "Fiado y cuentas corrientes",
    text: "Chau cuaderno. Sabé cuánto te debe cada cliente, registrá pagos parciales y mirá el total fiado de un vistazo.",
  },
  {
    icon: "M2 7h20v12H2zM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 10v.01M18 16v.01",
    title: "Apertura y cierre de caja",
    text: "Abrí la caja con el efectivo inicial, registrá ingresos y retiros, y cerrá sabiendo exactamente si falta o sobra plata.",
  },
  {
    icon: "M3 3v18h18M7 15l4-4 3 3 6-6M15 8h5v5",
    title: "Ganancias y estadísticas",
    text: "Ventas del día, facturado, costo y ganancia estimada. Gráficos e historial completo para tomar mejores decisiones.",
  },
  {
    icon: "M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
    title: "Alertas de stock bajo",
    text: "Te avisamos qué productos se están por terminar para que hagas el pedido a tiempo y no pierdas ventas.",
  },
  {
    icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
    title: "Empleados con permisos",
    text: "Creá cuentas de cajero: cobran en la terminal pero no ven tus ganancias ni la configuración del negocio.",
  },
  {
    icon: "M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    title: "Proveedores y viajantes",
    text: "Agenda de proveedores con días de visita, condiciones de pago y notas. Todo en el mismo sistema.",
  },
];

const steps = [
  {
    n: "1",
    title: "Creá tu cuenta",
    text: "Te registrás en un minuto con tu email. Sin tarjeta, sin instalar nada.",
  },
  {
    n: "2",
    title: "Cargá tus productos",
    text: "Subí tu lista desde Excel o usá nuestra base de productos para arrancar rápido.",
  },
  {
    n: "3",
    title: "Empezá a vender",
    text: "Abrí la caja y cobrá desde la computadora de tu negocio. Así de simple.",
  },
];

const faqs = [
  {
    q: "¿Qué pasa si se corta internet?",
    a: "Seguís cobrando. AF Market tiene modo offline: las ventas se guardan en el equipo y se sincronizan solas cuando vuelve la conexión.",
  },
  {
    q: "¿Tengo que instalar algo?",
    a: "No. Funciona desde el navegador de tu computadora. Si querés, podés usar un lector de códigos de barras USB común.",
  },
  {
    q: "¿Puedo usarlo desde el celular?",
    a: "Todavía no. Estamos desarrollando la app de AF Market para celular — muy pronto vas a poder controlar tu negocio desde donde estés.",
  },
  {
    q: "¿Cuánto dura la prueba gratis?",
    a: "2 meses completos, con todas las funciones. No te pedimos tarjeta para empezar.",
  },
  {
    q: "¿Mis datos están seguros?",
    a: "Sí. Tus datos se guardan en la nube con acceso protegido por usuario, y las ventas se validan en el servidor para que no haya ventas fantasma ni stock desincronizado.",
  },
  {
    q: "¿Para qué tipo de negocio sirve?",
    a: "Está pensado para almacenes, minimarkets, kioscos, despensas, autoservicios y cualquier comercio que venda productos por unidad.",
  },
  {
    q: "¿Qué pasa cuando termina la prueba?",
    a: "Te contactamos por WhatsApp para contarte los planes. Si decidís no seguir, no se te cobra nada.",
  },
];

function Logo() {
  return (
    <a href="#" className="logo" aria-label="AF Solutions — inicio">
      <Image src="/af-icon.png" alt="" width={36} height={36} priority />
      <span>
        <strong>AF Market</strong>
        <small>by AF Solutions</small>
      </span>
    </a>
  );
}

function PosMockup() {
  const items = [
    { name: "Yerba mate 1kg", qty: 1, price: "4.850" },
    { name: "Gaseosa cola 2,25L", qty: 2, price: "6.400" },
    { name: "Galletitas rellenas", qty: 1, price: "1.590" },
    { name: "Leche entera 1L", qty: 3, price: "4.170" },
  ];
  return (
    <div className="mockup" aria-hidden="true">
      <div className="mockup-bar">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
        <span className="mockup-url">af-minimarket.vercel.app</span>
      </div>
      <div className="mockup-body">
        <div className="mockup-head">
          <span>Terminal de Cobro</span>
          <span className="pill">● Caja abierta</span>
        </div>
        <div className="mockup-scan">
          <span className="mono">7790580000012</span>
          <span className="beep">✓ bip</span>
        </div>
        <ul className="mockup-items">
          {items.map((it) => (
            <li key={it.name}>
              <span>
                {it.qty} × {it.name}
              </span>
              <span className="mono">${it.price}</span>
            </li>
          ))}
        </ul>
        <div className="mockup-total">
          <span>Total</span>
          <span className="mono">$17.010</span>
        </div>
        <div className="mockup-pay">
          <span className="active">Efectivo</span>
          <span>Tarjeta</span>
          <span>Transf.</span>
          <span>Mercado Pago</span>
        </div>
      </div>
      <div className="mockup-toast">
        <strong>⚠ Stock bajo</strong>
        <span>Quedan 3 unidades de Yerba mate 1kg</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Logo />
          <nav className="nav">
            <a href="#funciones">Funciones</a>
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#faq">Preguntas</a>
          </nav>
          <div className="header-cta">
            <a href={APP_URL} className="link-login">
              Ingresar
            </a>
            <a href={APP_URL} className="btn btn-primary btn-sm">
              Probar gratis
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="eyebrow">Sistema de gestión para comercios</span>
              <h1>
                Tu almacén, <span className="accent">ordenado</span> y bajo control.
              </h1>
              <p className="lead">
                AF Market reúne cobro con escáner, stock, fiado y caja en un solo lugar.
                Sabé cuánto vendiste, cuánto ganaste y qué te falta reponer — incluso
                cuando se corta internet.
              </p>
              <div className="hero-actions">
                <a href={APP_URL} className="btn btn-primary btn-lg">
                  Probar gratis 2 meses
                </a>
                <a href={WHATSAPP_URL} className="btn btn-ghost btn-lg" target="_blank" rel="noopener noreferrer">
                  Consultar por WhatsApp
                </a>
              </div>
              <ul className="hero-checks">
                <li>Sin tarjeta de crédito</li>
                <li>Sin instalar nada</li>
                <li>Funciona sin internet</li>
              </ul>
            </div>
            <PosMockup />
          </div>
        </section>

        {/* AUDIENCE STRIP */}
        <section className="strip">
          <div className="container strip-inner">
            <span>Ideal para</span>
            <ul>
              <li>Almacenes</li>
              <li>Minimarkets</li>
              <li>Kioscos</li>
              <li>Despensas</li>
              <li>Autoservicios</li>
            </ul>
          </div>
        </section>

        {/* PROBLEM / SOLUTION */}
        <section className="section">
          <div className="container compare">
            <div className="compare-card before">
              <h3>Sin un sistema</h3>
              <ul>
                <li>El fiado anotado en un cuaderno que nadie entiende</li>
                <li>Te enterás que no hay stock cuando el cliente lo pide</li>
                <li>Al cerrar, la caja nunca cuadra</li>
                <li>No sabés si realmente estás ganando plata</li>
              </ul>
            </div>
            <div className="compare-card after">
              <h3>Con AF Market</h3>
              <ul>
                <li>Cada cliente con su cuenta corriente y saldo al día</li>
                <li>Alertas automáticas antes de quedarte sin mercadería</li>
                <li>Cierre de caja con faltantes y sobrantes al instante</li>
                <li>Ganancia real por día, semana o mes</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="section section-alt" id="funciones">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Funciones</span>
              <h2>Todo lo que tu comercio necesita, nada que no uses</h2>
              <p>Diseñado junto a comerciantes para el día a día detrás del mostrador.</p>
            </div>
            <div className="features">
              {features.map((f) => (
                <article className="feature" key={f.title}>
                  <div className="feature-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={f.icon} />
                    </svg>
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* OFFLINE HIGHLIGHT */}
        <section className="section">
          <div className="container highlight">
            <div>
              <span className="eyebrow">Modo offline</span>
              <h2>¿Se cortó internet? Seguí cobrando.</h2>
              <p>
                Las ventas se guardan en tu equipo y se sincronizan automáticamente cuando
                vuelve la conexión. Sin filas de clientes esperando, sin ventas perdidas.
              </p>
            </div>
            <div className="offline-card" aria-hidden="true">
              <div className="offline-row">
                <span className="status off">● Sin conexión</span>
                <span className="mono">3 ventas pendientes</span>
              </div>
              <div className="offline-arrow">↓</div>
              <div className="offline-row">
                <span className="status on">● Conectado</span>
                <span className="mono">✓ Sincronizado</span>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section section-alt" id="como-funciona">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Cómo funciona</span>
              <h2>Empezás a vender hoy mismo</h2>
            </div>
            <ol className="steps">
              {steps.map((s) => (
                <li className="step" key={s.n}>
                  <span className="step-n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" id="faq">
          <div className="container faq-wrap">
            <div className="section-head left">
              <span className="eyebrow">Preguntas frecuentes</span>
              <h2>¿Tenés dudas?</h2>
              <p>
                Si no encontrás tu respuesta,{" "}
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  escribinos por WhatsApp
                </a>
                .
              </p>
            </div>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="cta">
          <div className="hero-bg" aria-hidden="true" />
          <div className="container cta-inner">
            <h2>Probá AF Market gratis durante 2 meses</h2>
            <p>Todas las funciones, sin tarjeta y sin compromiso.</p>
            <div className="hero-actions center">
              <a href={APP_URL} className="btn btn-light btn-lg">
                Crear mi cuenta gratis
              </a>
              <a href={WHATSAPP_URL} className="btn btn-outline-light btn-lg" target="_blank" rel="noopener noreferrer">
                Hablar con nosotros
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <Image src="/af-solutions.jpg" alt="AF Solutions" width={88} height={88} />
            <p>
              <strong>AF Solutions</strong>
              <br />
              Software simple para comercios reales.
            </p>
          </div>
          <nav className="footer-links">
            <a href={APP_URL}>Ingresar a AF Market</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={`${APP_URL}/terminos.html`}>Términos y condiciones</a>
            <a href={`${APP_URL}/privacidad.html`}>Política de privacidad</a>
          </nav>
        </div>
        <div className="container footer-copy">
          © {new Date().getFullYear()} AF Solutions. Todos los derechos reservados.
        </div>
      </footer>

      <a
        href={WHATSAPP_URL}
        className="wa-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribinos por WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.9.99 6.68 2.77a9.38 9.38 0 0 1 2.76 6.68c0 5.2-4.24 9.43-9.46 9.43zm8.04-17.47A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.3l5.7-1.5a11.33 11.33 0 0 0 5.77 1.47h.01c6.26 0 11.36-5.1 11.36-11.37 0-3.04-1.18-5.89-3.33-8.04z" />
        </svg>
      </a>
    </>
  );
}
