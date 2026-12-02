import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Qué es la ginebra: tipos, cómo servirla y qué comprar',
  description: 'La ginebra es un destilado neutro redestilado con enebro y otros botánicos. Qué es, los tipos como London Dry, cómo preparar un gin tonic y cómo guardarla.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/o-que-e-gim',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-gim',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-gim',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-gim',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-gim',
    },
  },
  openGraph: {
    title: 'Qué es la ginebra: tipos, cómo servirla y qué comprar',
    description: 'La ginebra es un destilado neutro redestilado con enebro y otros botánicos. Qué es, los tipos como London Dry, cómo preparar un gin tonic y cómo guardarla.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/o-que-e-gim',
    images: [
      {
        url: 'https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Cócteles con toques cítricos y hierbas frescas servidos en copas — estilo gin tonic',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Qué es la ginebra: tipos, cómo servirla y qué comprar',
    description: 'La ginebra es un destilado neutro redestilado con enebro y otros botánicos. Qué es, los tipos como London Dry, cómo preparar un gin tonic y cómo guardarla.',
    images: ['https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Ginebra y gin son la misma bebida?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. "Ginebra" es el nombre en español; "gin" es el nombre en inglés de la misma bebida destilada. En la etiqueta de marcas locales suele aparecer "ginebra"; en importadas y cartas de bar, "gin" es más común. Es la misma bebida, solo cambia el idioma del nombre.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es la diferencia entre ginebra y vodka?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El vodka se filtra y rectifica para quedar lo más neutro posible, sin sabor dominante. La ginebra parte de una base parecida, pero luego pasa por una nueva destilación con enebro y otros botánicos que le dan sabor marcado. El vodka es la base en blanco; la ginebra ya viene con personalidad propia.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La ginebra caduca o tiene fecha de vencimiento?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'En la práctica, no. Por ser un destilado de alta graduación, la ginebra no se echa a perder como el vino o la cerveza. Cerrada o abierta, guardada lejos de la luz y el calor, mantiene su calidad por años. Puede perder algo de intensidad aromática con el tiempo, pero no se agria.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es la graduación alcohólica de la ginebra?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Varía entre 37,5% y 50% en la mayoría de las botellas, con el grueso entre 40% y 43%. Las versiones "navy strength" llegan a 57% o más. La normativa europea exige un mínimo de 37,5% para que un destilado lleve el nombre London Dry Gin.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La ginebra engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pura, tiene cerca de 97 kcal en una medida de 45ml, sin carbohidratos ni azúcar — es un destilado, no queda residuo dulce. Lo que engorda el trago es el agua tónica común, que lleva azúcar. Cambiarla por una tónica sin azúcar recorta la mayoría de las calorías del gin tonic.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo se prepara bien un gin tonic?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Proporción clásica: 1 parte de ginebra por 2-3 partes de tónica fría. Llena el vaso con bastante hielo primero, luego la ginebra, luego la tónica al final, sirviéndola despacio para que no pierda el gas. Termina con una cáscara de cítrico o una hierba que combine con los botánicos de la ginebra.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué ginebra elegir para empezar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Una London Dry clásica y equilibrada es el punto de partida más seguro — sabor limpio, enebro presente sin exagerar, y combina con casi cualquier tónica. Recién después de conocer ese perfil vale la pena pasar a una contemporánea más floral o cítrica.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Qué es la ginebra: tipos, cómo servirla y qué comprar',
  description: 'La ginebra es un destilado neutro redestilado con enebro y otros botánicos. Qué es, los tipos como London Dry, cómo preparar un gin tonic y cómo guardarla.',
  image: 'https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-30',
  dateModified: '2026-09-30',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/o-que-e-gim',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Ginebra', item: 'https://www.miseemcasa.com.br/es/blog/o-que-e-gim' },
  ],
}

export default function GinEs() {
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
            <li><a href="/">Inicio</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li><a href="/es/blog">Blog</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li className="breadcrumb-current" aria-current="page">Ginebra</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-09-30">30 sep. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Ginebra: qué es, del enebro a la copa
          </h1>
          <p className="blog-desc">
            Todo el mundo pide &quot;un gin tonic&quot; en el bar, pero pocos saben explicar qué diferencia una London Dry de una contemporánea, o por qué el enebro es obligatorio y el vodka no sirve como sustituto. Aquí está lo esencial sobre la ginebra: qué es, sus tipos, cómo servirla y qué comprar.
          </p>

          <div className="answer-box">
            <p>
              <strong>La ginebra</strong> es un destilado de alta graduación hecho con alcohol neutro de cereales que se redestila con <strong>enebro</strong> — sin él, no es ginebra, punto.
              Otros botánicos como cáscara cítrica, cilantro y raíz de angélica completan el perfil de sabor.
              La graduación suele estar entre 37,5% y 50%, y el uso más común es el clásico gin tonic.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Cócteles con toques cítricos y hierbas frescas servidos en copas — estilo gin tonic"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Dasha Klimova / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué es la ginebra</a></li>
              <li><a href="#vodka-diferencia">Ginebra o vodka: cuál es la diferencia</a></li>
              <li><a href="#enebro-botanicos">Enebro y botánicos: de dónde viene el sabor</a></li>
              <li><a href="#tipos">Tipos de ginebra</a></li>
              <li><a href="#como-servir">Cómo servir: gin tonic y otros tragos</a></li>
              <li><a href="#comprar-guardar">Cómo comprar y guardar</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUE ES */}
          <h2 id="que-es">Qué es la ginebra</h2>

          <p>
            La ginebra arranca como alcohol neutro de cereales — normalmente cebada, maíz o trigo — y pasa por una segunda destilación junto con enebro y otros botánicos. Ese segundo paso es lo que convierte un alcohol sin gracia en algo con identidad propia. La regla es simple: sin enebro, no hay ginebra. La receta puede tener cien ingredientes más, pero el enebro es el único obligatorio.
          </p>
          <p>
            El origen se remonta a la Holanda del siglo XVII, donde una bebida llamada jenever se usaba con fines medicinales antes de convertirse en costumbre de mesa. La versión que conocemos hoy se consolidó en Inglaterra, que adoptó el destilado, simplificó la receta y lo convirtió en un símbolo tan británico como el té de las cinco.
          </p>
          <p>
            En la copa, la ginebra tiene un sabor seco, herbal y ligeramente picante — resultado directo del enebro, que recuerda al pino mezclado con pimienta. No es una bebida dulce por defecto; la suavidad que se siente en algunos tragos viene del mixer, no del destilado en sí.
          </p>
          <p>
            En el mercado, suele aparecer en tres rangos: marcas nacionales accesibles, importadas de entrada y premium o artesanales. La diferencia de precio refleja la calidad de los botánicos y el proceso de destilación, no necesariamente la graduación alcohólica.
          </p>

          {/* GINEBRA VS VODKA */}
          <h2 id="vodka-diferencia">Ginebra o vodka: cuál es la diferencia</h2>

          <p>
            La confusión es común porque las dos bebidas nacen de procesos parecidos: destilación de cereales, alta graduación, color transparente. La diferencia está en lo que pasa después.
          </p>
          <p>
            El vodka se filtra y rectifica justamente para eliminar sabor — cuanto más neutro, mejor considerado técnicamente. Es la base sin personalidad, pensada para mezclarse con cualquier cosa sin competir con el resto del trago.
          </p>
          <p>
            La ginebra parte de una base parecida, pero sigue el camino contrario: pasa por una nueva destilación con enebro y botánicos justamente para ganar sabor marcado. Un gin tonic sabe a ginebra. Un vodka tonic sabe sobre todo a tónica. Esa es la diferencia práctica a la hora de elegir la botella.
          </p>
          <p>
            Regla rápida: si la receta pide una base neutra que no interfiera en el sabor — como en un trago frutal — el vodka funciona. Si el trago se apoya en el perfil aromático de la bebida base, como en el gin tonic clásico, solo la ginebra lo entrega.
          </p>

          {/* ENEBRO Y BOTANICOS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/36630828/pexels-photo-36630828.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Dos copas de gin tonic con hielo y frutos rojos en un ambiente de bar"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Mohamed Olwy / Pexels</p>
          </div>

          <h2 id="enebro-botanicos" className="img-above">Enebro y botánicos: de dónde viene el sabor</h2>

          <p>
            El enebro es el fruto de un arbusto conífero, parecido a una pequeña baya azulada. Solo, tiene un sabor resinoso, entre pino y pimienta — demasiado intenso para comer así, pero perfecto cuando se destila junto con alcohol neutro. Es el único ingrediente que toda receta de ginebra necesita por definición legal.
          </p>
          <p>
            Alrededor del enebro, cada destilería arma su propia receta de botánicos: cáscara de naranja o de limón para notas cítricas, cilantro para un toque terroso, raíz de angélica y de iris para fijar el aroma, canela o cardamomo para especiar. Algunas marcas usan seis botánicos; otras llegan a quince o más.
          </p>
          <p>
            Es esa combinación de botánicos — no el enebro solo — la que separa una ginebra floral de una cítrica, o una clásica seca de una contemporánea más dulce. Leer la etiqueta antes de comprar ya da una pista del perfil: si destaca "cítrica", "floral" o "especiada", ahí es donde va a pesar más el sabor.
          </p>
          <p>
            En la práctica de compra: quien prefiere un trago más herbal y seco busca ginebras con el enebro en primer plano. Quien prefiere algo más suave busca ginebras con naranja, pepino o flores en la lista de botánicos.
          </p>

          {/* TIPOS */}
          <h2 id="tipos">Tipos de ginebra</h2>

          <p>
            <strong>London Dry Gin.</strong> El tipo más vendido y el punto de partida más seguro para quien recién empieza. Tiene reglas estrictas: todo el sabor debe venir de la destilación con los botánicos, sin agregar aromas ni azúcar después. El resultado es una ginebra seca, con el enebro en evidencia y notas cítricas limpias.
          </p>
          <p>
            <strong>Old Tom Gin.</strong> Versión más antigua y ligeramente dulce, común antes de que la London Dry se volviera el estándar. Casi desapareció en el siglo XX, pero volvió como elección de bartender para cócteles clásicos que piden un toque más suave.
          </p>
          <p>
            <strong>Plymouth Gin.</strong> Se produce en una sola destilería, en la ciudad de Plymouth, Inglaterra — es casi una denominación de origen. Perfil más terroso, menos cítrico que la London Dry, con una leve dulzura de raíces.
          </p>
          <p>
            <strong>Ginebra contemporánea o botánica.</strong> La categoría que explotó en los últimos años: ginebras de pepino, lavanda, frutos rojos, rosas. El enebro sigue presente (es obligatorio), pero comparte protagonismo con otros botánicos. Buena parte de las ginebras artesanales nuevas entra en esta categoría.
          </p>
          <p>
            <strong>Navy Strength.</strong> La misma base que cualquier ginebra, pero con una graduación mucho más alta — 57% o más. El nombre viene de la tradición de la marina británica, que probaba si la pólvora todavía encendía aunque estuviera empapada en ginebra; si encendía, la graduación era "a prueba de marina".
          </p>
          <p>
            El sloe gin queda fuera de la lista porque, técnicamente, no es ginebra pura — es un licor hecho con ginebra macerada con endrinas (sloe berries) y azúcar. Más dulce, más untuoso, bueno para tomar solo o en tragos que piden menos amargor.
          </p>

          {/* COMO SERVIR */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/24868933/pexels-photo-24868933.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Copa de gin tonic con guarnición sobre una mesa de mármol"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Kadir Avşar / Pexels</p>
          </div>

          <h2 id="como-servir" className="img-above">Cómo servir: gin tonic y otros tragos</h2>

          <p>
            El gin tonic es el uso más común, y la proporción clásica es simple: 1 parte de ginebra por 2-3 partes de tónica fría. Llena la copa con hielo primero — bastante hielo, no solo tres cubos — luego la ginebra, luego la tónica al final, sirviéndola despacio por el costado para que no pierda el gas.
          </p>
          <p>
            La guarnición no es decoración gratuita: refuerza los botánicos que ya están en la ginebra. La cáscara de limón combina con ginebras cítricas. El pepino en rodajas va bien con ginebras más florales. El romero o una ramita de enebro refuerza una London Dry clásica. Regla práctica: combina, no compitas.
          </p>
          <p>
            Además del gin tonic, la ginebra aparece en cócteles clásicos como el Negroni (ginebra, Campari y vermut rojo, en partes iguales) y el Martini (ginebra y vermut seco, casi sin diluir). Los dos piden una ginebra neutra y seca — una London Dry cumple bien en cualquiera.
          </p>
          <p>
            Si vas a organizar una cena o una previa en casa, vale la pena poner la ginebra, la tónica y la guarnición directo en la <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> antes de ir al súper — así evitas tener la ginebra y quedarte sin limón a la hora del trago.
          </p>

          {/* COMPRAR Y GUARDAR */}
          <h2 id="comprar-guardar">Cómo comprar y guardar en casa</h2>

          <p>
            La ginebra está disponible en cualquier súper grande, vinoteca o tienda de bebidas, casi siempre junto al vodka y el whisky. Las marcas locales dan buena relación calidad-precio para el día a día; las importadas y artesanales valen la pena cuando el objetivo es explorar perfiles de sabor distintos.
          </p>
          <p>
            A diferencia del vino, la ginebra no necesita cuidados especiales. Guarda la botella de pie, lejos de la luz solar directa y del calor excesivo — una alacena o el{' '}
            <a href="/es/funcionalidades/despensa">rincón de la barra en la despensa</a> funciona bien. No necesita heladera, aunque servirla fría mejora el gin tonic.
          </p>
          <p>
            Por ser un destilado de alta graduación, la ginebra no se echa a perder con el tiempo, abierta o cerrada. Puede perder algo de intensidad aromática después de muchos años abierta, pero no se agria ni desarrolla mal sabor como pasa con las bebidas fermentadas.
          </p>
          <p>
            Una botella de 750ml rinde cerca de quince medidas de 45ml — suficiente para durar meses de uso casual, aunque haya un gin tonic de vez en cuando.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre la ginebra</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿Ginebra y gin son la misma bebida?</p>
              <p className="faq-a">
                Sí. "Ginebra" es el nombre en español; "gin" es el nombre en inglés de la misma bebida. En etiquetas de marcas locales suele aparecer "ginebra"; en importadas y cartas de bar, "gin" es más común. Es la misma bebida.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuál es la diferencia entre ginebra y vodka?</p>
              <p className="faq-a">
                El vodka se filtra para quedar neutro, sin sabor dominante. La ginebra se redestila con enebro y botánicos para ganar sabor marcado. El vodka es la base en blanco; la ginebra ya viene con identidad propia.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La ginebra caduca o tiene fecha de vencimiento?</p>
              <p className="faq-a">
                En la práctica, no. Por su alta graduación, la ginebra no se echa a perder como el vino o la cerveza. Guardada lejos de la luz y el calor, mantiene su calidad por años, abierta o cerrada.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuál es la graduación alcohólica de la ginebra?</p>
              <p className="faq-a">
                Entre 37,5% y 50% en la mayoría de las botellas, con el grueso entre 40% y 43%. Las versiones "navy strength" llegan a 57% o más.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La ginebra engorda?</p>
              <p className="faq-a">
                Pura, tiene cerca de 97 kcal en una medida de 45ml, sin azúcar. Lo que engorda el trago es el agua tónica común. Cambiarla por una tónica sin azúcar recorta la mayoría de las calorías del gin tonic.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cómo se prepara bien un gin tonic?</p>
              <p className="faq-a">
                1 parte de ginebra por 2-3 partes de tónica fría. Hielo primero y en cantidad, luego la ginebra, luego la tónica al final. Termina con una cáscara de cítrico o una hierba que combine con los botánicos.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué ginebra elegir para empezar?</p>
              <p className="faq-a">
                Una London Dry clásica y equilibrada es el punto de partida más seguro — sabor limpio, enebro presente sin exagerar, combina con casi cualquier tónica. Después de eso, vale la pena probar una contemporánea más floral o cítrica.
              </p>
            </li>
          </ul>

          <div className="blog-author">
            <div className="blog-author-info">
              <p className="blog-author-name">Gus</p>
              <p className="blog-author-bio">
                Fundador de Mise. Hace las compras cada semana y todavía se olvida de algún ingrediente.
                Creó la app para resolver el problema que él mismo tenía en la cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <p className="blog-cta-title">Ginebra en la despensa. Tónica y limón también. Lista lista.</p>
            <p className="blog-cta-desc">
              Con Mise, sabes qué tienes en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir al súper — y armas tu{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sin olvidar lo que falta para el trago.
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
