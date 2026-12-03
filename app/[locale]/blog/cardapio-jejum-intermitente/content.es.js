import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Menú de ayuno intermitente: ejemplo real de 7 días',
  description: 'Menú de ayuno intermitente con 7 días de comidas reales, qué comer en la ventana de alimentación, qué evitar y cómo armar tu lista de compras sin complicarte.',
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
    title: 'Menú de ayuno intermitente: ejemplo real de 7 días',
    description: 'Menú de ayuno intermitente con 7 días de comidas reales, qué comer en la ventana de alimentación, qué evitar y cómo armar tu lista de compras sin complicarte.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/cardapio-jejum-intermitente',
    images: [
      {
        url: 'https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Mesa de madera con rodajas de manzana, una tabla de calorías y un vaso de agua para planificar comidas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Menú de ayuno intermitente: ejemplo real de 7 días',
    description: 'Menú de ayuno intermitente con 7 días de comidas reales, qué comer en la ventana de alimentación, qué evitar y cómo armar tu lista de compras sin complicarte.',
    images: ['https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿El ayuno intermitente funciona de verdad para bajar de peso?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Funciona sobre todo porque suele reducir las calorías totales del día, no porque el ayuno en sí "queme grasa" de forma mágica. Acortar la ventana de alimentación quita una comida o un snack del día sin tener que contar nada. Si comes de más en las horas libres, el efecto desaparece.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo desayunar haciendo ayuno intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, siempre que entre dentro de tu ventana. En el esquema 16:8 más común, mucha gente prefiere saltarse el desayuno y abrir la ventana en el almuerzo, pero no es una regla fija. Si tu hambre aparece en la mañana, mueve la ventana de 7am a 3pm en vez de mediodía a 8pm.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuántas horas de ayuno son buenas para empezar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Empieza con 12 horas —básicamente dormir y no picar nada de madrugada— y ve subiendo hasta el 14:10 o el 16:8. Intentar 16 horas el primer día suele terminar en hambre descontrolada y en abandonar antes del jueves.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué puedo tomar durante el ayuno sin romperlo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El agua, el café negro y el té sin azúcar no rompen el ayuno porque tienen calorías cercanas a cero. La leche, el jugo y cualquier bebida con azúcar o proteína terminan la ventana de ayuno desde el primer trago.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El ayuno intermitente hace perder masa muscular?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Puede pasar si la proteína dentro de la ventana es baja o si se abandona el entrenamiento de fuerza. Comiendo suficiente proteína —cerca de 1,6 a 2g por kg de peso— y manteniendo el ejercicio, la pérdida de masa magra queda parecida a la de cualquier dieta con déficit calórico.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Quién no debería hacer ayuno intermitente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Embarazadas, personas en lactancia, quienes viven con diabetes tipo 1, tienen antecedentes de trastornos alimentarios o toman medicación en horarios fijos con comida deben evitarlo o hacerlo solo con supervisión médica. Tampoco se recomienda en niños ni adolescentes en crecimiento.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Menú de ayuno intermitente: ejemplo real de 7 días',
  description: 'Menú de ayuno intermitente con 7 días de comidas reales, qué comer en la ventana de alimentación, qué evitar y cómo armar tu lista de compras sin complicarte.',
  image: 'https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-11-20',
  dateModified: '2026-11-20',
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

export default function CardapioJejumIntermitenteEs() {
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

        <nav className="breadcrumb" aria-label="Estás en">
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
            <time className="blog-date" dateTime="2026-11-20">20 nov. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">8 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            ¿El ayuno intermitente tiene menú? Toma este de 7 días
          </h1>
          <p className="blog-desc">
            El ayuno intermitente no es solo saltarse el desayuno. Es decidir qué entra en las horas libres —y ahí es donde casi todos fallan, cambiando el café por una bolsa de papas fritas "porque ya se puede". Aquí va un menú de 7 días para copiar, sin calcular calorías a cada rato.
          </p>

          <div className="answer-box">
            <p>
              El <strong>ayuno intermitente</strong> es un patrón de alimentación que alterna horas sin comer con una ventana libre para comer —la versión más común es el <strong>16:8</strong>: 16 horas de ayuno, 8 horas de ventana.
              Define cuándo comes, no qué comes. Lo que pones en el plato dentro de esa ventana sigue siendo lo que decide si ves algún resultado.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/12499380/pexels-photo-12499380.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Mesa de madera con rodajas de manzana, una tabla de calorías y un vaso de agua para planificar comidas"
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
              <li><a href="#que-es">Qué es el ayuno intermitente</a></li>
              <li><a href="#protocolos">Los esquemas más comunes</a></li>
              <li><a href="#ventana">Qué comer en la ventana de alimentación</a></li>
              <li><a href="#evitar">Qué evitar</a></li>
              <li><a href="#menu-7-dias">Menú de 7 días para copiar</a></li>
              <li><a href="#lista-compras">Cómo convertirlo en lista de compras</a></li>
              <li><a href="#riesgos">Riesgos y quién debería evitarlo</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Recipientes de vidrio con comidas coloridas organizadas para la semana"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ella Olsson / Pexels</p>
          </div>

          <h2 id="que-es" className="img-above">Qué es el ayuno intermitente</h2>

          <p>
            El ayuno intermitente organiza el día en dos bloques: un tramo sin comer y una ventana libre para comer. No es una dieta en el sentido clásico, porque nunca dice qué entra o sale del plato.
          </p>
          <p>
            La lógica es simple: al limitar el horario en que comes, lo normal es terminar comiendo menos en total, sin tener que pesar nada. Para mucha gente es más fácil quitar una comida del día que eliminar un alimento específico para siempre.
          </p>
          <p>
            Eso no significa que la comida dentro de la ventana deje de importar. Comer tres empanadas fritas y una gaseosa en ocho horas de ventana libre da un resultado distinto a comer arroz, frijoles, proteína y verduras en ese mismo tiempo. El ayuno decide la hora. La comida decide el resto.
          </p>
          <p>
            Si ya armas un <a href="/es/blog/cardapio-semanal-simples-caseiro">menú semanal sencillo</a> en casa, adaptarlo al ayuno intermitente es más fácil de lo que parece —el cambio principal es el horario, no la lista de ingredientes.
          </p>

          {/* PROTOCOLOS */}
          <h2 id="protocolos">Los esquemas más comunes</h2>

          <p>
            Existen varios formatos de ayuno intermitente. Estos cuatro son los más usados en el día a día:
          </p>
          <ul className="item-list">
            <li><strong>16:8</strong> — 16 horas de ayuno, 8 horas de ventana libre. El más popular porque entra en cualquier rutina sin sentirse un castigo.</li>
            <li><strong>14:10</strong> — una ventana más generosa de 10 horas, buen punto de partida para quien nunca ha ayunado.</li>
            <li><strong>18:6</strong> — ventana más corta, casi siempre solo almuerzo y cena. Exige más adaptación.</li>
            <li><strong>5:2</strong> — comes normal 5 días a la semana y bajas drásticamente las calorías (unas 500-600 kcal) en 2 días no consecutivos.</li>
          </ul>
          <p>
            Para quien recién empieza, el 14:10 o el 16:8 son los formatos con menos chance de abandono en la primera semana. Esquemas más agresivos, como el 18:6 o el OMAD (una sola comida al día), suelen llegar después de algunas semanas de adaptación, no como punto de partida.
          </p>

          {/* VENTANA */}
          <h2 id="ventana">Qué comer en la ventana de alimentación</h2>

          <p>
            La primera comida de la ventana marca el resto del día. Abrir con proteína y fibra controla el hambre mucho mejor que abrir con pan blanco y jugo de caja.
          </p>
          <p>
            Prioriza estos grupos dentro de la ventana:
          </p>
          <ul className="item-list">
            <li><strong>Proteína magra</strong> — pollo, pescado, huevo, frijoles, tofu. Mantiene la saciedad y protege la masa muscular.</li>
            <li><strong>Verduras y hojas verdes</strong> — brócoli, espinaca, coliflor, tomate. Volumen y fibra con pocas calorías.</li>
            <li><strong>Carbohidrato integral</strong> — arroz integral, camote, avena. Energía que no se agota en una hora.</li>
            <li><strong>Grasas buenas</strong> — aceite de oliva, palta (aguacate), nueces. Ayudan a la saciedad y a absorber vitaminas.</li>
          </ul>
          <p>
            Un error común: romper el ayuno con hambre y comer lo primero dulce que aparezca en la cocina. El hambre real pide comida de verdad, no un pico de azúcar que se va en hora y media.
          </p>

          {/* EVITAR */}
          <h2 id="evitar">Qué evitar en la ventana de alimentación</h2>

          <p>
            Ayunar todo el día y después comer lo que el estómago pida en la ventana libre es la forma más rápida de no ver ningún resultado. El cuerpo no distingue entre "me lo merezco" y "esto es demasiado".
          </p>
          <p>
            Evita concentrar la ventana en ultraprocesados —papas fritas, gaseosa, comida rápida, salsas embotelladas. Suman calorías rápido y dan poca saciedad, lo que lleva directo al ciclo de hambre-exceso-culpa.
          </p>
          <p>
            También desconfía de usar el ayuno como excusa para "premiarte". Dieciséis horas sin comer no autorizan una pizza familiar para una sola persona. Las calorías del día siguen sumando, solo cambiaron de horario.
          </p>

          {/* MENÚ 7 DÍAS */}
          <h2 id="menu-7-dias">Menú de 7 días para copiar</h2>

          <p>
            Ejemplo práctico para una ventana de mediodía a 8pm (esquema 16:8), con dos comidas principales al día. Ajusta las porciones según tu objetivo y cambia lo que no tengas en tu despensa.
          </p>

          <ol className="tip-list">
            <li className="tip-item">
              <span className="tip-num">1</span>
              <div className="tip-body">
                <strong>Lunes</strong>
                <span>Almuerzo: pollo a la parrilla, arroz integral, brócoli. Cena: omelet de 3 huevos con espinaca y tomate.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">2</span>
              <div className="tip-body">
                <strong>Martes</strong>
                <span>Almuerzo: frijoles negros, arroz, ensalada de hojas con aceite de oliva. Cena: pescado al horno con camote y calabacín.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">3</span>
              <div className="tip-body">
                <strong>Miércoles</strong>
                <span>Almuerzo: carne molida con verduras salteadas y quinoa. Cena: yogur natural con avena y plátano.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">4</span>
              <div className="tip-body">
                <strong>Jueves</strong>
                <span>Almuerzo: tofu a la parrilla con arroz y coliflor. Cena: sopa de lentejas con verduras.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">5</span>
              <div className="tip-body">
                <strong>Viernes</strong>
                <span>Almuerzo: pechuga de pollo con puré de camote y ensalada verde. Cena: huevos revueltos con queso y tomate.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">6</span>
              <div className="tip-body">
                <strong>Sábado</strong>
                <span>Almuerzo libre dentro de la ventana, siempre con proteína y verdura en el plato. Cena: ensalada completa con garbanzos y atún.</span>
              </div>
            </li>
            <li className="tip-item">
              <span className="tip-num">7</span>
              <div className="tip-body">
                <strong>Domingo</strong>
                <span>Almuerzo: frijoles negros, arroz, verduras asadas. Cena: sándwich de pan integral con pechuga de pavo y ensalada.</span>
              </div>
            </li>
          </ol>

          <div className="blog-inline-cta">
            <p>Este menú también entra directo en el <em>menú semanal</em> de Mise, listo para volverse lista.</p>
            <a href="/es/funcionalidades/cardapio-semanal" className="btn btn-primary">Ver menú semanal</a>
          </div>

          {/* LISTA DE COMPRAS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/5191391/pexels-photo-5191391.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Manos escribiendo una lista de compras en una libreta sobre la mesada de la cocina"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: cottonbro studio / Pexels</p>
          </div>

          <h2 id="lista-compras" className="img-above">Cómo convertirlo en lista de compras</h2>

          <p>
            Un menú de 7 días solo funciona si los ingredientes están en casa cuando se abre la ventana. El ayuno intermitente con la <a href="/es/funcionalidades/despensa">despensa</a> vacía termina siempre igual: pedido de delivery.
          </p>
          <p>
            Separa los ingredientes que se repiten —huevo, pollo, arroz integral, hojas verdes, aceite de oliva— y pásalos a la <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> antes de ir al súper, no durante. Decidir qué comprar con hambre, parado en el pasillo, es el peor momento para armar una lista.
          </p>
          <p>
            Con el menú de la semana ya armado, la lista casi se escribe sola: cada comida se convierte en un grupo de productos, y lo que ya está en la despensa no se compra dos veces.
          </p>

          {/* RIESGOS */}
          <h2 id="riesgos">Riesgos y quién debería evitarlo</h2>

          <p>
            El ayuno intermitente no es para todo el mundo. Embarazadas, personas en lactancia y quienes viven con diabetes tipo 1 necesitan supervisión médica antes de intentarlo, porque la restricción de horario interfiere directo con el control de la glucosa.
          </p>
          <p>
            Tener antecedentes de trastornos alimentarios es otra contraindicación importante —un ayuno estructurado puede reforzar patrones de restricción que ya eran un problema. Quien toma medicación en horarios fijos ligados a la comida también debe ajustarlo con su médico antes, no después.
          </p>
          <p>
            Mareo, irritabilidad fuerte o una caída de energía que no mejora después de la primera semana son señales de que el esquema elegido es demasiado agresivo para tu cuerpo por ahora. Acortar la ventana de ayuno no es un fracaso, es un ajuste.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre el menú de ayuno intermitente</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿El ayuno intermitente funciona de verdad para bajar de peso?</p>
              <p className="faq-a">
                Funciona sobre todo porque suele reducir las calorías totales, no porque el ayuno en sí "queme grasa" de forma mágica. Acortar la ventana de alimentación quita una comida del día sin tener que contar nada. Si comes de más en las horas libres, el efecto desaparece.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Puedo desayunar haciendo ayuno intermitente?</p>
              <p className="faq-a">
                Sí, siempre que entre dentro de tu ventana. En el esquema 16:8, mucha gente prefiere abrir la ventana en el almuerzo y cerrarla en la noche, pero no es una regla fija. Si tu hambre aparece en la mañana, mueve la ventana de 7am a 3pm.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuántas horas de ayuno son buenas para empezar?</p>
              <p className="faq-a">
                Empieza con 12 horas —básicamente dormir y no picar nada de madrugada— y sube poco a poco hasta el 14:10 o el 16:8. Intentar 16 horas el primer día suele terminar en hambre descontrolada y en abandonar antes del jueves.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué puedo tomar durante el ayuno sin romperlo?</p>
              <p className="faq-a">
                El agua, el café negro y el té sin azúcar no rompen el ayuno porque tienen calorías cercanas a cero. La leche, el jugo y cualquier bebida con azúcar o proteína terminan la ventana desde el primer trago.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El ayuno intermitente hace perder masa muscular?</p>
              <p className="faq-a">
                Puede pasar si la proteína dentro de la ventana es baja o si se abandona el entrenamiento de fuerza. Comiendo suficiente proteína —cerca de 1,6 a 2g por kg de peso— y manteniendo el ejercicio, la pérdida de masa magra queda parecida a la de cualquier dieta con déficit calórico.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Quién no debería hacer ayuno intermitente?</p>
              <p className="faq-a">
                Embarazadas, personas en lactancia, quienes viven con diabetes tipo 1, tienen antecedentes de trastornos alimentarios o toman medicación en horarios fijos con comida deben evitarlo o hacerlo solo con supervisión médica. Tampoco se recomienda en niños ni adolescentes en crecimiento.
              </p>
            </li>
          </ul>

          <div className="blog-author">
            <div className="blog-author-info">
              <p className="blog-author-name">Gus</p>
              <p className="blog-author-bio">
                Fundador de Mise. Hace las compras cada semana y todavía se le olvida algo la mitad de las veces.
                Creó la app para resolver el mismo dolor de cabeza que tenía en su propia cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <p className="blog-cta-title">Menú listo. Lista lista. Despensa bajo control.</p>
            <p className="blog-cta-desc">
              Con Mise armas tu <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a>, ves lo que ya tienes en la despensa y generas la{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sin comprar nada dos veces.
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
