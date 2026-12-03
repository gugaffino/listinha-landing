import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Menú de ayuno intermitente: qué comer y cuándo',
  description: 'Menú de ayuno intermitente con ejemplos listos para 16:8, 18:6 y 5:2, qué comer en la ventana de alimentación, qué rompe el ayuno y un plan semanal.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
      en: 'https://www.miseemcasa.com.br/en/blog/cardapio-jejum-intermitente',
      es: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/cardapio-jejum-intermitente',
    },
  },
  openGraph: {
    title: 'Menú de ayuno intermitente: qué comer y cuándo',
    description: 'Ejemplos listos para 16:8, 18:6 y 5:2, qué comer en la ventana de alimentación y qué rompe realmente el ayuno.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&h=630&w=1200',
        width: 1200,
        height: 630,
        alt: 'Mesa de madera con rodajas de manzana, un vaso de agua y notas de un plan de alimentación',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Menú de ayuno intermitente: qué comer y cuándo',
    description: 'Ejemplos listos para 16:8, 18:6 y 5:2, qué comer en la ventana de alimentación y qué rompe realmente el ayuno.',
    images: ['https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&h=630&w=1200'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿El café rompe el ayuno intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El café negro sin azúcar no rompe el ayuno — es básicamente agua con sabor y cafeína. El café con leche, crema, azúcar o un endulzante calórico sí lo rompe, porque aporta calorías antes de que se abra la ventana de alimentación.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo entrenar en ayunas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El ejercicio ligero o moderado en ayunas funciona bien para la mayoría de las personas después de un período de adaptación. El entrenamiento intenso suele rendir mejor cerca de la ventana de alimentación o justo después de la primera comida, sobre todo para quien recién empieza.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El ayuno intermitente es seguro para todo el mundo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Las personas embarazadas o en lactancia, los menores de 18 años, quienes tienen diabetes o antecedentes de trastornos alimentarios y quienes usan insulina u otros medicamentos que dependen del horario de las comidas no deberían empezar sin supervisión médica o nutricional. Fuera de esos casos, igual vale la pena consultar a un profesional antes de cambiar la rutina de alimentación.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto tiempo toma ver resultados con el ayuno intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Varía de persona a persona, pero los cambios suelen notarse en las primeras 2 a 4 semanas — siempre que la ventana de alimentación no se convierta en una compensación calórica por las horas de ayuno.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Necesito contar calorías durante el ayuno intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No es obligatorio, pero ayuda en las primeras semanas a calibrar el tamaño de las comidas dentro de la ventana. Después de agarrarle el truco al plato, el ojo reemplaza la calculadora.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es el mejor horario para abrir la ventana de alimentación?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El horario que realmente se ajuste a tu rutina. La mayoría abre la ventana al mediodía y la cierra por la noche, pero no existe un horario universalmente correcto — lo que importa es mantener la misma ventana la mayoría de los días.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Se puede hacer ayuno intermitente sin seguir una dieta específica?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. El ayuno intermitente tiene que ver con el horario, no con prohibir un grupo de alimentos. Funciona junto con lo que ya comes normalmente — el ajuste está en la cantidad y el momento de las comidas, no necesariamente en el menú.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Menú de ayuno intermitente: qué comer y cuándo',
  description: 'Menú de ayuno intermitente con ejemplos listos para 16:8, 18:6 y 5:2, qué comer en la ventana de alimentación, qué rompe el ayuno y un plan semanal.',
  image: 'https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&h=630&w=1200',
  datePublished: '__DATE_ISO__',
  dateModified: '__DATE_ISO__',
  author: {
    '@type': 'Person',
    name: 'Gus',
    url: 'https://www.miseemcasa.com.br',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Mise',
    url: 'https://www.miseemcasa.com.br',
    logo: {
      '@type': 'ImageObject',
      url: 'https://listinha-puce.vercel.app/icons/icon-192.png',
      width: 192,
      height: 192,
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Menú de ayuno intermitente', item: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente' },
  ],
}

export default function MenuAyunoIntermitenteEs() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <RevealObserver />

      <a href="#main-content" className="skip-link">Saltar al contenido</a>

      <SiteNav />

      <main id="main-content" className="blog-page">

        <nav className="breadcrumb" aria-label="Estás aquí">
          <ol className="breadcrumb-nav">
            <li><a href="/">Home</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li><a href="/es/blog">Blog</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li className="breadcrumb-current" aria-current="page">Menú de ayuno intermitente</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="__DATE_ISO__">__DATE_ES__</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">8 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Ayuno intermitente: cómo armar el menú de tu ventana de alimentación
          </h1>
          <p className="blog-desc">
            El ayuno intermitente no trata sobre lo que quitas del plato. Trata sobre cuándo
            aparece el plato. El error más común no es equivocar el horario — es abrir la
            ventana de alimentación sin ningún plan y dejar que cualquier cosa se convierta en
            la primera comida del día.
          </p>

          <div className="answer-box">
            <p>
              Un <strong>menú de ayuno intermitente</strong> organiza lo que comes dentro de la
              ventana de alimentación — nunca lo que comes en ayunas, porque en ayunas no se come
              nada. Los protocolos más comunes son <strong>16:8, 18:6 y 5:2</strong>; lo que
              cambia entre ellos es el tamaño de la ventana, no la lista de ingredientes.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&h=630&w=1200"
            alt="Mesa de madera con rodajas de manzana, un vaso de agua y notas de un plan de alimentación"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Spencer Stone / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué es el ayuno intermitente, en la práctica</a></li>
              <li><a href="#protocolos">Los protocolos más comunes (16:8, 18:6, 5:2, OMAD)</a></li>
              <li><a href="#que-comer">Qué comer en la ventana de alimentación</a></li>
              <li><a href="#rompe-ayuno">Qué rompe el ayuno (y qué no)</a></li>
              <li><a href="#dia-ejemplo">Un día de ejemplo, en la práctica</a></li>
              <li><a href="#semana">Menú semanal para copiar</a></li>
              <li><a href="#errores">Errores comunes al empezar</a></li>
              <li><a href="#lista">Lista de compras para sostener el ayuno</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <h2 id="que-es">Qué es el ayuno intermitente, en la práctica</h2>

          <p>
            El ayuno intermitente no elimina ningún grupo de alimentos. Elimina el reloj. No
            dejas de comer arroz, pan o pasta — concentras las comidas en una parte del día y
            pasas el resto sin comer nada más que agua, café negro y té sin azúcar.
          </p>
          <p>
            La confusión más común es tratar el ayuno intermitente como si fuera una dieta con
            reglas de ingredientes, al estilo low carb o vegetariana. No lo es. Es un horario.
            Lo que comes dentro de la ventana sigue las mismas reglas de siempre — proteína,
            verdura, grasa buena, carbohidrato en la medida justa.
          </p>
          <p>
            El hambre no suele ser el mayor problema de quien empieza. El mayor problema es
            llegar al mediodía con hambre, abrir el refrigerador sin ningún plan y dejar que
            cualquier cosa se convierta en el almuerzo — incluido ese pan que sobró del fin de
            semana. Tener un menú listo resuelve exactamente ese momento.
          </p>

          {/* PROTOCOLOS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/12955498/pexels-photo-12955498.jpeg?auto=compress&cs=tinysrgb&h=380&w=760"
              alt="Primer plano de verduras frescas variadas, incluyendo lechuga y remolacha, en un mercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Atlantic Ambience / Pexels</p>
          </div>

          <h2 id="protocolos" className="img-above">Los protocolos más comunes (16:8, 18:6, 5:2, OMAD)</h2>
          <p>
            Todos los protocolos hacen lo mismo — dividen el día en ventana de ayuno y ventana
            de alimentación. Lo que cambia es el tamaño de cada una.
          </p>

          <div className="profile-grid">
            <div className="profile-card">
              <div className="profile-card-head">
                <div className="profile-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <span className="profile-card-name">16:8</span>
              </div>
              <ul>
                <li>16 horas de ayuno, 8 horas de ventana de alimentación</li>
                <li>El más común y el más fácil de mantener</li>
                <li>Se salta el desayuno o la cena — no los dos</li>
                <li>Buen punto de partida si nunca has ayunado</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="profile-card-head">
                <div className="profile-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  </svg>
                </div>
                <span className="profile-card-name">18:6</span>
              </div>
              <ul>
                <li>18 horas de ayuno, 6 horas de ventana de alimentación</li>
                <li>Una versión más ajustada del 16:8</li>
                <li>Alcanza para almuerzo y cena, casi sin espacio para un snack</li>
                <li>Mejor después de algunas semanas de adaptación</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="profile-card-head">
                <div className="profile-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <span className="profile-card-name">5:2</span>
              </div>
              <ul>
                <li>5 días de alimentación normal, 2 días de restricción fuerte</li>
                <li>No hay que ayunar todos los días — se planea por semana, no por hora</li>
                <li>Los 2 días no necesitan ser seguidos</li>
                <li>Exige planear la semana, no solo el día</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="profile-card-head">
                <div className="profile-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                    <path d="M7 2v20" />
                    <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                  </svg>
                </div>
                <span className="profile-card-name">OMAD</span>
              </div>
              <ul>
                <li>Una comida al día, con ventana de alimentación de ~1 hora</li>
                <li>La versión más radical de los protocolos comunes</li>
                <li>No es un punto de partida — es para quien ya probó otros antes</li>
                <li>Exige una comida bien calculada, no se puede improvisar</li>
              </ul>
            </div>
          </div>

          {/* QUÉ COMER */}
          <h2 id="que-comer">Qué comer en la ventana de alimentación</h2>
          <p>
            El ayuno resuelve el horario. No resuelve el plato. Cuando la ventana se abre, lo
            que pones en ella sigue decidiendo si el hambre vuelve en una hora o si pasas el
            resto del día sin pensar en comida.
          </p>
          <ul className="item-list">
            <li><strong>Proteína en cada comida</strong> — de 25 a 40 g por plato (huevo, pollo, carne, pescado, yogur natural). Es lo que sostiene la saciedad hasta que se abra la próxima ventana.</li>
            <li><strong>La mitad del plato en verduras</strong> — hojas verdes, lo que haya de temporada, lo que sobró de la compra. Cubren fibra y micronutrientes sin ocupar mucho espacio en el estómago.</li>
            <li><strong>Grasa buena, con moderación</strong> — aceite de oliva, palta, frutos secos. Ayuda a sostener el hambre sin dejar la comida pesada.</li>
            <li><strong>Carbohidrato de calidad, no cero carbohidrato</strong> — arroz, camote, avena, en una porción que quepa en el resto del día.</li>
            <li><strong>Agua, café negro y té sin azúcar</strong> — incluso fuera de la ventana. Mantenerte hidratado ayuda a no confundir sed con hambre.</li>
          </ul>
          <p>
            El ayuno intermitente no es una excusa para compensar 8 horas de ventana cerrada con
            dos porciones de pizza y postre. El reloj cambia. La cuenta calórica sigue siendo
            la misma.
          </p>

          {/* QUÉ ROMPE EL AYUNO */}
          <h2 id="rompe-ayuno">Qué rompe el ayuno (y qué no)</h2>
          <p>
            La regla práctica es simple: cualquier cosa con una cantidad relevante de calorías
            rompe el ayuno. El resto, en general, no.
          </p>

          <h3>No rompe el ayuno</h3>
          <ul className="item-list">
            <li>Agua, con o sin gas</li>
            <li>Café negro, sin azúcar y sin leche</li>
            <li>Té sin azúcar</li>
            <li>Agua con una rodaja de limón</li>
          </ul>

          <h3>Rompe el ayuno</h3>
          <ul className="item-list">
            <li>Café con leche, crema o azúcar</li>
            <li>Jugo de fruta, incluso sin azúcar añadida</li>
            <li>Refresco común (el &quot;zero&quot; casi no tiene calorías, pero muchos protocolos también lo cortan)</li>
            <li>Chicle con azúcar</li>
            <li>Cualquier cosa que comiste pensando &quot;es solo un bocado&quot;</li>
          </ul>

          <div className="blog-inline-cta">
            <p>Armar el menú se volvió una planilla mental. <em>No debería.</em></p>
            <a href="https://listinha-puce.vercel.app" className="btn btn-primary" target="_blank" rel="noopener">
              Empieza gratis →
            </a>
          </div>

          {/* DÍA DE EJEMPLO */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&h=380&w=760"
              alt="Recipientes de comida coloridos con garbanzos, aceitunas, tomate y lentejas"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
          </div>

          <h2 id="dia-ejemplo" className="img-above">Un día de ejemplo, en la práctica (16:8)</h2>
          <p>
            Un ejemplo de día real con ventana de alimentación de mediodía a las 8 de la noche
            — el formato más común para quien recién empieza.
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Horario</th>
                <th>Comida</th>
                <th>Qué va en el plato</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>12:00</td>
                <td>Primera comida</td>
                <td>Ensalada de hojas verdes, 2 huevos cocidos, palta</td>
              </tr>
              <tr>
                <td>15:30</td>
                <td>Snack</td>
                <td>Yogur natural con frutos secos</td>
              </tr>
              <tr>
                <td>19:30</td>
                <td>Última comida de la ventana</td>
                <td>Pollo a la parrilla, arroz, brócoli salteado con ajo</td>
              </tr>
              <tr>
                <td>Desde las 20:00</td>
                <td>Ventana de ayuno</td>
                <td>Agua, té, café negro si hace falta</td>
              </tr>
            </tbody>
          </table>

          {/* MENÚ SEMANAL */}
          <h2 id="semana">Menú semanal para copiar</h2>
          <p>
            El menú de abajo asume dos comidas principales al día, dentro de la ventana de
            alimentación del protocolo 16:8. Ajusta el horario a tu propio protocolo — la
            lógica del plato es la misma.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <div className="tip-num">1</div>
              <div className="tip-body">
                <strong>Lunes</strong>
                <span>
                  C1: Omelette de espinaca y queso con ensalada<br />
                  C2: Pollo a la parrilla con verduras salteadas
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">2</div>
              <div className="tip-body">
                <strong>Martes</strong>
                <span>
                  C1: Yogur natural con granola sin azúcar y fruta<br />
                  C2: Carne molida con calabacín y arroz integral
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">3</div>
              <div className="tip-body">
                <strong>Miércoles</strong>
                <span>
                  C1: Ensalada de hojas verdes con atún y huevo<br />
                  C2: Pescado al horno con camote y brócoli
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">4</div>
              <div className="tip-body">
                <strong>Jueves</strong>
                <span>
                  C1: Panqueques de avena con mantequilla de maní<br />
                  C2: Pollo desmenuzado con puré de raíz y ejotes
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">5</div>
              <div className="tip-body">
                <strong>Viernes</strong>
                <span>
                  C1: Wrap de pollo con ensalada<br />
                  C2: Hamburguesa casera sin pan con camote al horno
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">6</div>
              <div className="tip-body">
                <strong>Sábado</strong>
                <span>
                  C1: Huevos revueltos con tomate y queso<br />
                  C2: Costillas al horno con repollo salteado
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">7</div>
              <div className="tip-body">
                <strong>Domingo</strong>
                <span>
                  C1: Tortilla de huevo y queso<br />
                  C2: Pescado a la parrilla con arroz y ensalada
                </span>
              </div>
            </li>
          </ol>

          <p>
            Este menú se puede — y se debe — adaptar a lo que tengas en la despensa y a lo que
            esté en oferta esa semana. Para armar tu{' '}
            <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a>{' '}
            y generar la lista de compras automáticamente, eso es lo que hace Mise.
          </p>

          {/* ERRORES */}
          <h2 id="errores">Errores comunes al empezar</h2>
          <p>
            La mayoría de las personas que abandonan el ayuno intermitente en la primera semana
            no lo hacen por hambre. Lo hacen por no tener un plan en el momento en que se abre
            la ventana.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <div className="tip-num">1</div>
              <div className="tip-body">
                <strong>Compensar la ventana cerrada comiendo de más en la abierta</strong>
                <span>
                  Ayunar 16 horas no da permiso para comer todo el día en 8. La cuenta calórica
                  sigue valiendo — solo cambia el momento en que ocurre.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">2</div>
              <div className="tip-body">
                <strong>Entrenar fuerte en ayunas sin adaptarse antes</strong>
                <span>
                  Las primeras semanas piden entrenamiento suave. El cuerpo todavía está
                  aprendiendo a funcionar sin la comida que quitaste de la mañana.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">3</div>
              <div className="tip-body">
                <strong>Confundir sed con hambre</strong>
                <span>
                  Parte del hambre en las primeras horas de ayuno puede ser sed. Un vaso de agua resuelve más de lo que parece.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">4</div>
              <div className="tip-body">
                <strong>Pensar que un café con mucha leche sigue siendo ayuno</strong>
                <span>
                  No lo es. El café con leche tiene calorías suficientes para romper el ayuno —
                  el cuerpo no distingue entre &quot;desayuno&quot; y &quot;bebida que trae proteína y grasa&quot;.
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">5</div>
              <div className="tip-body">
                <strong>No tener nada listo cuando se abre la ventana</strong>
                <span>
                  Llegar con hambre a una cocina sin plan es la receta perfecta para que
                  cualquier cosa se convierta en la primera comida del día — incluido lo que
                  no estaba en los planes.
                </span>
              </div>
            </li>
          </ol>

          {/* LISTA DE COMPRAS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&h=380&w=760"
              alt="Mujer escribiendo en un cuaderno sobre la encimera de la cocina"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Yaroslav Shuraev / Pexels</p>
          </div>

          <h2 id="lista" className="img-above">Lista de compras para sostener el ayuno intermitente</h2>
          <p>
            El ayuno intermitente no exige ningún ingrediente especial. Exige tener en casa lo
            necesario para armar proteína y verdura listas en el momento en que se abre la
            ventana — porque ese momento es exactamente el que decide si el plan se sostiene
            o termina en pedido de comida.
          </p>
          <ul className="item-list">
            <li>Huevos, pollo y una opción de pescado o carne para rotar durante la semana</li>
            <li>Yogur natural y frutos secos para el snack entre comidas</li>
            <li>Hojas verdes y verduras que aguanten toda la semana — brócoli, calabacín, zanahoria</li>
            <li>Arroz integral, camote o avena para el carbohidrato de calidad</li>
            <li>Aceite de oliva, palta y un puñado de frutos secos</li>
          </ul>
          <p>
            Conectar la{' '}
            <a href="/es/funcionalidades/lista-de-compras">lista de compras</a>{' '}
            con lo que ya tienes en la{' '}
            <a href="/es/funcionalidades/despensa">despensa</a>{' '}
            evita comprar pollo para el lunes y descubrir el jueves que había un paquete sin
            abrir en el fondo del congelador. Si quieres ir más allá del ayuno intermitente, la{' '}
            <a href="/es/blog/cardapio-semanal-simples-caseiro">guía de menú semanal simple</a>{' '}
            muestra cómo planear toda la semana sin decidir todo a último momento.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre el menú de ayuno intermitente</h2>

          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿El café rompe el ayuno intermitente?</p>
              <p className="faq-a">
                El café negro sin azúcar <strong>no</strong> rompe el ayuno — es básicamente
                agua con sabor y cafeína. El café con leche, crema o azúcar sí lo rompe, porque
                aporta calorías antes de que se abra la ventana de alimentación.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Puedo entrenar en ayunas?</p>
              <p className="faq-a">
                El ejercicio ligero o moderado en ayunas funciona bien para la mayoría de las
                personas después de un período de adaptación. El entrenamiento intenso suele
                rendir mejor cerca de la ventana de alimentación o justo después de la primera
                comida, sobre todo para quien recién empieza.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El ayuno intermitente es seguro para todo el mundo?</p>
              <p className="faq-a">
                No. <strong>Las personas embarazadas o en lactancia, los menores de 18 años, quienes tienen diabetes o antecedentes de trastornos alimentarios</strong> y quienes usan insulina u otros medicamentos que dependen
                del horario de las comidas no deberían empezar sin supervisión médica o nutricional.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuánto tiempo toma ver resultados con el ayuno intermitente?</p>
              <p className="faq-a">
                Varía de persona a persona, pero los cambios suelen notarse en las primeras{' '}
                <strong>2 a 4 semanas</strong> — siempre que la ventana de alimentación no se
                convierta en una compensación calórica por las horas de ayuno.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Necesito contar calorías durante el ayuno intermitente?</p>
              <p className="faq-a">
                No es obligatorio, pero ayuda en las primeras semanas a calibrar el tamaño de
                las comidas dentro de la ventana. Después de agarrarle el truco al plato, el
                ojo reemplaza la calculadora.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuál es el mejor horario para abrir la ventana de alimentación?</p>
              <p className="faq-a">
                El horario que realmente se ajuste a tu rutina. La mayoría abre la ventana al
                mediodía y la cierra por la noche, pero no existe un horario universalmente
                correcto — lo que importa es mantener la misma ventana la mayoría de los días.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Se puede hacer ayuno intermitente sin seguir una dieta específica?</p>
              <p className="faq-a">
                Sí. El ayuno intermitente tiene que ver con el <strong>horario</strong>, no con
                prohibir un grupo de alimentos. Funciona junto con lo que ya comes normalmente
                — el ajuste está en la cantidad y el momento de las comidas.
              </p>
            </li>
          </ul>

          {/* AUTOR */}
          <div className="blog-author">
            <div className="blog-author-avatar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div>
              <p className="blog-author-name">Gus</p>
              <p className="blog-author-bio">
                Creador de Mise. Probó el ayuno intermitente y descubrió que lo difícil no es
                no comer — es saber qué cocinar en el momento en que se abre la ventana.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>
              Basta de decidir el menú a último momento.<br />
              <em>Usa Mise.</em>
            </h2>
            <p>
              Arma el menú de la semana, genera la lista de compras automáticamente y sabe
              exactamente qué cocinar en el momento en que se abre la ventana de alimentación.
            </p>
            <div className="actions">
              <a
                href="https://listinha-puce.vercel.app"
                className="btn btn-on-dark btn-lg"
                target="_blank"
                rel="noopener"
              >
                Empieza gratis
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          <a href="#top" className="back-to-top" aria-label="Volver arriba">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            Volver arriba
          </a>

        </article>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="/" className="brand">
            <div className="brand-mark">
              <BrandIcon size={20} />
            </div>
            <span className="brand-name">Mise</span>
          </a>
          <span className="footer-copy">© 2026 Mise</span>
          <a href="/es/blog" className="footer-link">Blog</a>
        </div>
      </footer>
    </>
  )
}
