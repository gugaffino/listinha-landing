import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Menú para ayuno intermitente: qué comer y en qué momento',
  description: 'Menú de 7 días para el ayuno intermitente 16/8: qué comer en la ventana alimentaria, qué rompe el ayuno sin avisar y la lista de compras lista para copiar.',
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
    title: 'Menú para ayuno intermitente: qué comer y en qué momento',
    description: 'Menú de 7 días para el ayuno intermitente 16/8: qué comer en la ventana alimentaria, qué rompe el ayuno sin avisar y la lista de compras lista para copiar.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Recipientes de vidrio con porciones coloridas de garbanzo, arroz y verduras organizadas para la semana',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Menú para ayuno intermitente: qué comer y en qué momento',
    description: 'Menú de 7 días para el ayuno intermitente 16/8: qué comer en la ventana alimentaria, qué rompe el ayuno sin avisar y la lista de compras lista para copiar.',
    images: ['https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Qué es el ayuno intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El ayuno intermitente es un patrón de alimentación que alterna un periodo sin comer con una ventana en la que comes con normalidad. El modelo más común es el 16/8: 16 horas de ayuno, 8 horas de ventana. No define qué comer, solo cuándo. Lo que pones en el plato dentro de esa ventana sigue siendo lo que más importa.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo tomar café durante el ayuno?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El café solo, el té sin azúcar y el agua no rompen el ayuno — tienen calorías cercanas a cero. El problema es lo que agregas después: leche, azúcar o un poco de miel ya cuenta como comida. Si el objetivo es un ayuno estricto, la bebida tiene que quedarse negra y sin nada añadido.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué rompe el ayuno exactamente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cualquier cosa con calorías relevantes rompe el ayuno, incluso en poca cantidad. Eso incluye leche en el café, jugo, caldo, un batido de proteína o un trozo de fruta comido "solo para engañar el hambre". El cuerpo no distingue la intención — responde a la caloría que llega.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El ayuno intermitente ayuda a bajar de peso?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Puede ayudar, sobre todo porque suele reducir el total de calorías del día, no por un mecanismo especial. Quien come la misma cantidad de comida solo concentrada en menos horas no necesariamente baja de peso. El resultado varía según la persona — vale la pena consultar a un nutricionista para un seguimiento real.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto tiempo toma adaptarse al 16/8?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La mayoría siente hambre incómoda los primeros 3 a 7 días, sobre todo a la hora en que antes desayunaba. Después de eso el apetito suele ajustarse al nuevo patrón. Empezar con una ventana más amplia, como 14/10, y reducirla poco a poco facilita la adaptación.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Quién no debería hacer ayuno intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Mujeres embarazadas o en lactancia, personas con antecedentes de trastornos alimentarios, quienes usan insulina u otros medicamentos que requieren alimentación regular, y niños o adolescentes en crecimiento deben evitarlo o hacerlo solo bajo supervisión médica directa. Fuera de esos grupos, igual conviene consultar a un médico antes de empezar.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Menú para ayuno intermitente: qué comer y en qué momento',
  description: 'Menú de 7 días para el ayuno intermitente 16/8: qué comer en la ventana alimentaria, qué rompe el ayuno sin avisar y la lista de compras lista para copiar.',
  image: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-11-16',
  dateModified: '2026-11-16',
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
    { '@type': 'ListItem', position: 3, name: 'Menú para ayuno intermitente', item: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente' },
  ],
}

export default function AyunoIntermitenteEs() {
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
            <li className="breadcrumb-current" aria-current="page">Menú para ayuno intermitente</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-11-16">16 nov. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Ayuno intermitente 16/8: una semana completa de comidas que sí funcionan
          </h1>
          <p className="blog-desc">
            Decidir ayunar es lo fácil. Decidir, todos los días al mediodía, qué va a entrar en las únicas ocho horas en las que puedes comer — eso cansa más que el hambre misma. Este menú resuelve la parte difícil: qué comer en la ventana, qué rompe el ayuno sin avisar, y una semana completa lista para copiar.
          </p>

          <div className="answer-box">
            <p>
              Un <strong>menú para ayuno intermitente</strong> con el método 16/8 concentra la comida en dos o tres comidas dentro de una ventana de 8 horas — normalmente entre el mediodía y las 8 de la noche.
              Fuera de la ventana: agua, café solo y té sin azúcar. Dentro de ella: suficiente proteína, fibra y grasa buena para aguantar el hambre hasta el día siguiente.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Recipientes de vidrio con porciones coloridas de garbanzo, arroz y verduras organizadas para la semana"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué es el ayuno intermitente en la práctica</a></li>
              <li><a href="#ventana">Qué comer en la ventana alimentaria</a></li>
              <li><a href="#rompe-ayuno">Qué rompe el ayuno sin avisar</a></li>
              <li><a href="#menu">Menú de 7 días (16/8)</a></li>
              <li><a href="#lista">Lista de compras de la semana</a></li>
              <li><a href="#errores">Errores comunes al empezar</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/2127830/pexels-photo-2127830.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Una taza de café solo en una escena matutina tranquila — la bebida permitida durante el ayuno"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Gül Işık / Pexels</p>
          </div>

          <h2 id="que-es" className="img-above">Qué es el ayuno intermitente en la práctica</h2>

          <p>
            El ayuno intermitente no es una dieta en el sentido tradicional. No dice qué puedes o no puedes comer. Dice cuándo. La versión más popular es el 16/8: 16 horas sin calorías, 8 horas de ventana libre para comer.
          </p>
          <p>
            En la práctica, la mayoría se saltea el desayuno y abre la ventana cerca del mediodía, cerrándola alrededor de las 8 de la noche. Existen variaciones — 14/10 para quien recién empieza, 18/6 para quien ya se adaptó, OMAD (una sola comida al día) para quien quiere ir más lejos. Ninguna es superior por definición. La que logres mantener más de dos semanas ya es la mejor opción.
          </p>
          <p>
            La lógica detrás es simple: menos horas para comer suelen significar menos oportunidades de picar algo que no estaba planeado. Pero eso solo funciona si la comida dentro de la ventana es comida de verdad — proteína, verdura, carbohidrato con fibra. Dieciséis horas de ayuno seguidas de comida instantánea a las 8 de la noche no cambia mucho.
          </p>
          <p>
            El ayuno en sí es la parte fácil de decidir. Lo difícil es el martes al mediodía, con hambre real, sin idea de qué va al plato. Ahí es donde la mayoría abandona — no por la restricción, sino por tener que decidir lo mismo todos los días desde cero.
          </p>

          {/* VENTANA ALIMENTARIA */}
          <h2 id="ventana">Qué comer en la ventana alimentaria</h2>

          <p>
            Con menos comidas al día, cada una tiene que rendir más. Eso cambia lo que vale la pena poner en el plato — no es el momento para comida que llena rápido y se vacía en una hora.
          </p>

          <h3>Qué priorizar en la primera comida</h3>
          <ul className="item-list">
            <li><strong>Proteína</strong> — huevo, pollo, carne, pescado, yogur natural sin azúcar. Es lo que más sostiene entre comidas.</li>
            <li><strong>Fibra</strong> — verduras, legumbres, avena. Hace más lenta la digestión y estira la sensación de saciedad.</li>
            <li><strong>Grasa buena</strong> — aceite de oliva, aguacate, frutos secos. Ayuda a no sentir hambre de nuevo en dos horas.</li>
            <li><strong>Agua antes de comer</strong> — un vaso lleno antes del primer bocado evita confundir sed con hambre.</li>
          </ul>

          <h3>Qué evitar justo al abrir la ventana</h3>
          <ul className="item-list">
            <li>Carbohidrato refinado solo — pan blanco, jugo, bollería. Llena rápido, se vacía todavía más rápido.</li>
            <li>Una comida enorme "para compensar" las horas sin comer — sobrecarga la digestión y da sueño.</li>
            <li>Saltarse la proteína e ir directo al postre — el hambre vuelve en menos de dos horas.</li>
          </ul>

          {/* QUÉ ROMPE EL AYUNO */}
          <h2 id="rompe-ayuno">Qué rompe el ayuno sin avisar</h2>

          <p>
            La parte que más confunde no es qué comer — es lo que, sin pensarlo, ya cuenta como comer. Las calorías pequeñas siguen siendo calorías.
          </p>

          <ul className="item-list">
            <li><strong>Permitido fuera de la ventana</strong> — agua, café solo, té sin azúcar, agua con gas sin endulzante.</li>
            <li><strong>Rompe el ayuno</strong> — leche en el café, azúcar, miel, jugo, caldo, un batido de proteína, caramelos con maltitol.</li>
            <li><strong>Zona gris</strong> — endulzantes artificiales sin calorías y chicles sin azúcar. La mayoría de los enfoques los tolera, pero no hay consenso total.</li>
          </ul>

          <p>
            Regla práctica: si tiene calorías relevantes, el ayuno se rompió. No hay término medio con "solo un poquito" — el cuerpo no reconoce la intención, reconoce la caloría que llega.
          </p>

          {/* MENÚ 7 DÍAS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Recipientes de vidrio con lentejas, tomate y aceitunas organizados para la semana"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
          </div>

          <h2 id="menu" className="img-above">Menú de 7 días (16/8)</h2>

          <p>
            El menú de abajo asume una ventana de mediodía a 8pm, con dos comidas principales y una merienda entre ellas. Si tu ventana es a otra hora, solo mueve los mismos platos. La proteína se repite a propósito — el pollo a la plancha de un día vuelve desmenuzado al día siguiente, para que sobre menos comida olvidada en el refrigerador.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <div className="tip-num">1</div>
              <div className="tip-body">
                <strong>Lunes</strong>
                <span>
                  12pm: Pollo a la plancha + arroz integral + brócoli<br />
                  4pm: Yogur natural con almendras<br />
                  7:30pm: Omelet de queso con hojas verdes
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">2</div>
              <div className="tip-body">
                <strong>Martes</strong>
                <span>
                  12pm: Tilapia a la plancha + puré de calabaza + acelga saltada<br />
                  4pm: Aguacate con sal y limón<br />
                  7:30pm: Pollo desmenuzado con verduras salteadas
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">3</div>
              <div className="tip-body">
                <strong>Miércoles</strong>
                <span>
                  12pm: Carne molida + frijoles negros + arroz + ensalada<br />
                  4pm: Dos huevos cocidos<br />
                  7:30pm: Sopa de verduras con pollo desmenuzado
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">4</div>
              <div className="tip-body">
                <strong>Jueves</strong>
                <span>
                  12pm: Pechuga de pollo + camote + ejotes<br />
                  4pm: Yogur natural con chía<br />
                  7:30pm: Omelet de espinaca con queso
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">5</div>
              <div className="tip-body">
                <strong>Viernes</strong>
                <span>
                  12pm: Pescado al horno + arroz + ensalada de tomate y pepino<br />
                  4pm: Un puñado de frutos secos<br />
                  7:30pm: Hamburguesa casera sin pan con ensalada
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">6</div>
              <div className="tip-body">
                <strong>Sábado</strong>
                <span>
                  12pm: Bistec a la plancha + arroz + brócoli al ajo<br />
                  4pm: Fruta con yogur natural<br />
                  7:30pm: Omelet con jamón y queso
                </span>
              </div>
            </li>
            <li className="tip-item">
              <div className="tip-num">7</div>
              <div className="tip-body">
                <strong>Domingo</strong>
                <span>
                  12pm: Pollo al horno + papas cocidas + ensalada verde<br />
                  4pm: Dos huevos cocidos<br />
                  7:30pm: Sopa cremosa de verduras
                </span>
              </div>
            </li>
          </ol>

          <p>
            La merienda de las 4pm es opcional — existe para ayudar a quien todavía se está adaptando a la ventana, no es obligatoria. Para armar esto directo en tu propio{' '}
            <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a>{' '}
            y que la lista de compras se genere sola en vez de copiarla línea por línea, Mise hace justo eso.
          </p>

          {/* LISTA DE COMPRAS */}
          <h2 id="lista">Lista de compras de la semana</h2>

          <p>
            La mayoría de las personas que sí planifican sus comidas lo hacen día por día, no semana completa — y decidir el menú de la ventana de ayuno desde cero cada día es el mismo cansancio, solo que a diario, al mediodía. La lista de abajo cubre los siete días de arriba para una persona. Para ajustarla y marcar lo que ya tienes en tu{' '}
            <a href="/es/funcionalidades/despensa">despensa</a>, puedes llevarla directo a la{' '}
            <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> de Mise.
          </p>

          <div className="copy-box">
            <div className="copy-box-header">
              <span className="copy-box-title">Lista de compras — semana de ayuno 16/8</span>
            </div>
            <div className="copy-list-cols">
              <div className="copy-list-group">
                <h4>Proteínas</h4>
                <ul>
                  <li>Pechuga o muslo de pollo (1,5 kg)</li>
                  <li>Carne molida (500 g)</li>
                  <li>Pescado blanco o tilapia (500 g)</li>
                  <li>Bistec (400 g)</li>
                  <li>Huevos (2 docenas)</li>
                  <li>Yogur natural sin azúcar (1 L)</li>
                  <li>Hamburguesas caseras (2 unid.)</li>
                  <li>Jamón y queso en fetas</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Verduras</h4>
                <ul>
                  <li>Brócoli</li>
                  <li>Acelga</li>
                  <li>Calabaza</li>
                  <li>Ejotes</li>
                  <li>Espinaca</li>
                  <li>Tomate y pepino</li>
                  <li>Hojas verdes (lechuga, rúcula)</li>
                  <li>Verduras para sopa (zanahoria, apio, cebolla)</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Carbohidratos con fibra</h4>
                <ul>
                  <li>Arroz integral (1 kg)</li>
                  <li>Frijoles negros (500 g)</li>
                  <li>Camote (1 kg)</li>
                  <li>Papas (500 g)</li>
                </ul>
              </div>
              <div className="copy-list-group">
                <h4>Despensa y meriendas</h4>
                <ul>
                  <li>Frutos secos (200 g)</li>
                  <li>Chía (100 g)</li>
                  <li>Aguacate (3 unid.)</li>
                  <li>Café</li>
                  <li>Té sin azúcar</li>
                  <li>Aceite de oliva</li>
                  <li>Fruta de temporada</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ERRORES COMUNES */}
          <h2 id="errores">Errores comunes al empezar</h2>

          <ul className="item-list">
            <li><strong>Empezar directo con 16/8</strong> — pasar de nada de ayuno a 16 horas de golpe suele causar hambre fuerte y abandono el martes. Empezar con 12/12 o 14/10 y reducir poco a poco funciona mejor.</li>
            <li><strong>Compensar el hambre en la primera comida</strong> — comer demasiado rápido y en exceso porque "el ayuno se lo ganó". El estómago se llena antes de notarlo, y el resto del día se vuelve incómodo.</li>
            <li><strong>Entrenar fuerte en ayunas sin adaptación previa</strong> — quien recién empieza siente una baja real de energía. Entrenar en ayunas puede funcionar una vez que el cuerpo se adapta, no en la primera semana.</li>
            <li><strong>Ignorar lo que dice el cuerpo</strong> — mareo fuerte, dolor de cabeza constante o irritabilidad fuera de lo normal no son "parte del proceso". Son señal de ajustar la ventana o detenerse.</li>
          </ul>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre el ayuno intermitente</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿Qué es el ayuno intermitente?</p>
              <p className="faq-a">
                Un patrón de alimentación que alterna un periodo sin comer con una ventana en la que comes con normalidad. El modelo más común es el 16/8: 16 horas de ayuno, 8 horas de ventana. Define cuándo comer, no qué comer — eso sigue siendo lo más importante.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Puedo tomar café durante el ayuno?</p>
              <p className="faq-a">
                El café solo, el té sin azúcar y el agua no rompen el ayuno. El problema es lo que agregas después: leche, azúcar o miel ya cuenta como comida. Para un ayuno estricto, la bebida debe quedarse negra y sin nada añadido.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué rompe el ayuno exactamente?</p>
              <p className="faq-a">
                Cualquier cosa con calorías relevantes, incluso poca cantidad. Leche en el café, jugo, caldo, un batido de proteína o fruta comida "solo para engañar el hambre". El cuerpo responde a la caloría que llega, no a la intención.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El ayuno intermitente ayuda a bajar de peso?</p>
              <p className="faq-a">
                Puede ayudar, sobre todo porque suele reducir el total de calorías del día, no por un mecanismo especial. Comer la misma cantidad solo concentrada en menos horas no siempre baja de peso. El resultado varía según la persona.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuánto tiempo toma adaptarse al 16/8?</p>
              <p className="faq-a">
                La mayoría siente hambre incómoda los primeros 3 a 7 días, sobre todo a la hora del desayuno anterior. Después el apetito suele ajustarse. Empezar con una ventana más amplia y reducirla poco a poco facilita la adaptación.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Quién no debería hacer ayuno intermitente?</p>
              <p className="faq-a">
                Mujeres embarazadas o en lactancia, personas con antecedentes de trastornos alimentarios, quienes usan insulina y niños o adolescentes en crecimiento deben evitarlo o hacerlo solo con supervisión médica directa.
              </p>
            </li>
          </ul>

          <div className="blog-author">
            <div className="blog-author-info">
              <p className="blog-author-name">Gus</p>
              <p className="blog-author-bio">
                Fundador de Mise. Va al súper todas las semanas y todavía se olvida algún ingrediente.
                Construyó la app para resolver el problema que él mismo tenía en la cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <p className="blog-cta-title">El ayuno ya está decidido. El menú de la ventana, también.</p>
            <p className="blog-cta-desc">
              Con Mise armas el{' '}
              <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a> una sola vez y la{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> aparece sola — sin decidir de nuevo cada mediodía.
            </p>
            <a
              href="https://listinha-puce.vercel.app"
              className="btn btn-primary btn-lg"
              target="_blank"
              rel="noopener"
            >
              Empieza gratis
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <a href="#top" className="back-to-top" aria-label="Volver arriba">Volver arriba ↑</a>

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
          <p className="footer-copy">© 2026 Mise. Hecho con cuidado en Brasil.</p>
          <nav className="footer-links" aria-label="Enlaces del pie de página">
            <a href="/es/blog" className="footer-link">Blog</a>
            <a href="/es/funcionalidades" className="footer-link">Funcionalidades</a>
          </nav>
        </div>
      </footer>
    </>
  )
}
