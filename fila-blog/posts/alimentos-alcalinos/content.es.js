import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Alimentos alcalinos: la lista completa y qué dice la ciencia',
  description: 'Los alimentos alcalinos aparecen en toda dieta de moda. Mira la lista completa por categoría, la diferencia con los ácidos y qué comprueba realmente la ciencia.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/alimentos-alcalinos',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/alimentos-alcalinos',
      en: 'https://www.miseemcasa.com.br/en/blog/alimentos-alcalinos',
      es: 'https://www.miseemcasa.com.br/es/blog/alimentos-alcalinos',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/alimentos-alcalinos',
    },
  },
  openGraph: {
    title: 'Alimentos alcalinos: la lista completa y qué dice la ciencia',
    description: 'Los alimentos alcalinos aparecen en toda dieta de moda. Mira la lista completa por categoría, la diferencia con los ácidos y qué comprueba realmente la ciencia.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/alimentos-alcalinos',
    images: [
      {
        url: 'https://images.pexels.com/photos/10289306/pexels-photo-10289306.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Variedad colorida de verduras frescas en un mercado al aire libre — hojas, raíces y hortalizas alcalinas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alimentos alcalinos: la lista completa y qué dice la ciencia',
    description: 'Los alimentos alcalinos aparecen en toda dieta de moda. Mira la lista completa por categoría, la diferencia con los ácidos y qué comprueba realmente la ciencia.',
    images: ['https://images.pexels.com/photos/10289306/pexels-photo-10289306.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Los alimentos alcalinos realmente cambian el pH de la sangre?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. El pH de la sangre se mantiene entre 7,35 y 7,45 todo el tiempo, regulado por los pulmones y los riñones. Ningún alimento cambia eso, ni para arriba ni para abajo. Lo que la dieta sí puede alterar, de forma temporal, es el pH de la orina, que no tiene relación directa con el pH de la sangre ni con "desintoxicar" el cuerpo.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuál es la diferencia entre un alimento ácido y uno alcalino?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La clasificación no depende del sabor, depende del residuo mineral que deja el alimento después de digerirse. Los alimentos con más potasio, magnesio y calcio (la mayoría de las verduras y frutas) se consideran alcalinos. Los que tienen más fósforo y azufre (carne, lácteos, granos refinados) se consideran ácidos. Por eso el limón, que es ácido en el vaso, termina del lado alcalino de la lista.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La dieta alcalina ayuda a bajar de peso?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No existe ningún mecanismo de pH que haga bajar de peso. Lo que suele pasar es otra cosa: quien sigue la dieta alcalina deja de tomar refresco y comida ultraprocesada, y empieza a comer más verdura y fruta. Ese déficit calórico y ese cambio de hábitos es lo que da resultado, no el pH del plato.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El limón es ácido o alcalino?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Las dos cosas, según qué pregunta hagas. En el vaso, el jugo de limón tiene un pH bajo y es realmente ácido. Después de digerido y metabolizado, el residuo mineral que deja en el cuerpo es alcalino, rico en potasio. Por eso aparece en las dos listas según el contexto.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuáles son los alimentos más alcalinos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La espinaca, la col rizada, el pepino, el apio, el brócoli, la sandía, el limón y el aguacate encabezan casi cualquier versión de la lista. Todos tienen algo en común: poco procesamiento y mucho potasio y magnesio.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La dieta alcalina tiene algún riesgo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El riesgo principal no está en lo que agregas, está en lo que quitas sin un plan. Las versiones más estrictas eliminan carne, lácteos y granos por considerarlos "ácidos", lo que puede generar falta de proteína, calcio, hierro y vitamina B12 si nada los reemplaza. Consultar a un nutricionista antes de eliminar grupos enteros de alimentos evita ese problema.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Necesito medir el pH de la orina para saber si estoy "alcalino"?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No es necesario, y el número tampoco significa lo que promete la tira reactiva. El pH de la orina cambia a lo largo del día según la última comida y la hidratación, sin relación directa con el pH de la sangre ni con estar más o menos saludable.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Alimentos alcalinos: la lista completa y qué dice la ciencia',
  description: 'Los alimentos alcalinos aparecen en toda dieta de moda. Mira la lista completa por categoría, la diferencia con los ácidos y qué comprueba realmente la ciencia.',
  image: 'https://images.pexels.com/photos/10289306/pexels-photo-10289306.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/alimentos-alcalinos',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Alimentos alcalinos', item: 'https://www.miseemcasa.com.br/es/blog/alimentos-alcalinos' },
  ],
}

export default function AlimentosAlcalinosEs() {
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
            <li className="breadcrumb-current" aria-current="page">Alimentos alcalinos</li>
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
            Alimentos alcalinos: la lista real (y lo que de verdad cambia)
          </h1>
          <p className="blog-desc">
            Todas las dietas de moda de los últimos veinte años pasaron por aquí. La promesa es siempre la misma: comer "alcalino" equilibra el pH del cuerpo y arregla todo, desde el peso hasta la energía. La lista de alimentos detrás de esto es real y es buena. La parte del pH es otra historia.
          </p>

          <div className="answer-box">
            <p>
              <strong>Los alimentos alcalinos</strong> son frutas, verduras y frutos secos que, según la teoría de la dieta alcalina, dejan un residuo mineral menos ácido en el cuerpo después de digerirse.
              El pH de la sangre no cambia con la dieta: lo regulan los pulmones y los riñones, y punto.
              Pero la lista de alimentos alcalinos, en la práctica, es una lista de comida real: verdura, fruta, grano entero, poco procesamiento.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/10289306/pexels-photo-10289306.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Frutas y verduras frescas variadas sobre una mesa de madera, vistas desde arriba"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Yelena / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-son">Qué son los alimentos alcalinos</a></li>
              <li><a href="#ciencia">Qué dice realmente la ciencia</a></li>
              <li><a href="#verduras-frutas">Lista de verduras y frutas alcalinas</a></li>
              <li><a href="#otros-alcalinos">Granos, frutos secos y otros alcalinos</a></li>
              <li><a href="#acidos">Alimentos considerados ácidos</a></li>
              <li><a href="#como-incluir">Cómo incluir más en tu rutina</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ SON */}
          <h2 id="que-son">Qué son los alimentos alcalinos</h2>

          <p>
            La clasificación viene de la hipótesis del residuo ácido-alcalino, que suele estimarse con la carga ácida renal potencial (PRAL, por sus siglas en inglés). Después de que un alimento se digiere y se metaboliza, deja atrás un residuo mineral. Si ese residuo es rico en potasio, magnesio y calcio, el alimento entra en la lista de los alcalinos. Si es rico en fósforo y azufre, entra en la lista de los ácidos.
          </p>
          <p>
            Las verduras, las frutas y la mayoría de las hortalizas caen en el primer grupo. La carne, el huevo, los lácteos, los granos refinados y el azúcar caen en el segundo. Por eso el limón, ácido en el vaso sin ninguna duda, aparece del lado alcalino de la lista: lo que importa no es el pH del alimento crudo, es el residuo que deja después.
          </p>
          <p>
            La dieta alcalina, popularizada a principios de los años 2000, parte de una promesa más grande: que la alimentación moderna vuelve el cuerpo más "ácido", y eso favorecería la inflamación, la pérdida ósea e incluso la enfermedad. Comer alcalino corregiría ese desequilibrio. Es una teoría fácil de entender y difícil de comprobar, y ahí es donde entra la ciencia.
          </p>

          {/* CIENCIA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/36285423/pexels-photo-36285423.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Primer plano de hojas verdes frescas de lechuga — hortaliza de hoja alcalina"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Victoria Bowers / Pexels</p>
          </div>

          <h2 id="ciencia" className="img-above">Qué dice realmente la ciencia</h2>

          <p>
            El pH de la sangre humana se mantiene entre 7,35 y 7,45. Salir mucho de ese rango, hacia cualquier lado, es una emergencia médica, no una consecuencia de la última comida. La sangre tiene sistemas amortiguadores, y los pulmones y los riñones regulan ese equilibrio todo el tiempo, sin importar qué haya en el plato. Ningún alimento, por más alcalino que sea en el papel, cambia ese número.
          </p>
          <p>
            Lo que la dieta sí puede alterar es el pH de la orina, y solo de forma temporal. Eso mide lo que el riñón está eliminando en ese momento, no el estado general del cuerpo. Una tira de prueba con resultado alcalino no significa que hayas "desintoxicado" nada, significa que comiste verdura en el almuerzo.
          </p>
          <p>
            La relación con la osteoporosis, uno de los argumentos más repetidos a favor de la dieta, tampoco se sostiene en las revisiones más amplias. La idea era que el cuerpo "robaría" calcio de los huesos para neutralizar el ácido de la dieta. Las investigaciones más recientes no confirman ese mecanismo como causa relevante de la pérdida ósea.
          </p>
          <p>
            Esto no quiere decir que la lista de alimentos alcalinos sea inútil. Coincide casi por completo con cualquier recomendación nutricional seria: más verdura, más fruta, menos ultraprocesado. Quien cambia el refresco y las papas fritas por brócoli y aguacate nota la diferencia, solo que no es el pH el que hace ese trabajo.
          </p>

          {/* LISTA VERDURAS Y FRUTAS */}
          <h2 id="verduras-frutas">Lista de verduras y frutas alcalinas</h2>

          <p>
            Aquí está la lista práctica, sin la promesa de que va a cambiar tu pH sanguíneo. Es la parte que vale la pena quedarse de la dieta alcalina: comida real, poco procesada, rica en potasio y magnesio.
          </p>

          <h3>Verduras y hojas</h3>
          <ul className="item-list">
            <li><strong>Espinaca</strong>, cruda o ligeramente salteada</li>
            <li><strong>Col rizada</strong>, cruda en jugo o cocida</li>
            <li><strong>Rúcula</strong> y berro</li>
            <li><strong>Lechuga</strong>, cualquier variedad</li>
            <li><strong>Brócoli</strong> y coliflor</li>
            <li><strong>Pepino</strong> y apio</li>
          </ul>

          <h3>Raíces, hortalizas y frutas</h3>
          <ul className="item-list">
            <li><strong>Zanahoria</strong> y remolacha</li>
            <li><strong>Calabacín</strong></li>
            <li><strong>Ajo</strong> y jengibre</li>
            <li><strong>Limón</strong>, a pesar de ser ácido en el vaso</li>
            <li><strong>Sandía</strong> y papaya</li>
            <li><strong>Aguacate</strong></li>
          </ul>

          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/30740199/pexels-photo-30740199.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Arreglo colorido de frutas tropicales frescas — plátano, manzana, piña y cítricos"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Th2city Santana / Pexels</p>
          </div>

          <h2 id="otros-alcalinos" className="img-above">Granos, frutos secos y otros alcalinos</h2>

          <p>
            Fuera de la sección de frutas y verduras, la lista se vuelve mucho más corta. La mayoría de los granos y proteínas se clasifican como neutros o ácidos, pero algunos nombres específicos quedan del lado alcalino:
          </p>
          <ul className="item-list">
            <li><strong>Almendras</strong>, muy citadas como alcalinas, aunque algunas tablas las ponen del lado ácido</li>
            <li><strong>Quinoa</strong>, uno de los pocos granos considerados neutros a alcalinos</li>
            <li><strong>Lentejas</strong> aparecen en algunas listas, pero según el cálculo PRAL tienden al lado ácido</li>
            <li><strong>Aceite de oliva</strong>, usado como grasa base en la mayoría de las versiones de la dieta</li>
          </ul>
          <p>
            Vale una aclaración: distintas fuentes difieren bastante en esta parte de la lista, porque el cálculo de la carga ácida no está estandarizado entre investigadores. En caso de duda, la regla práctica de "más parecido a como creció, más alcalino" resuelve la mayoría de los casos.
          </p>

          {/* ÁCIDOS */}
          <h2 id="acidos">Alimentos considerados ácidos</h2>

          <p>
            Del otro lado de la lista quedan los alimentos ricos en fósforo, azufre y proteína animal. Eso no significa que haya que eliminarlos, solo que entran en la columna opuesta de la tabla.
          </p>
          <ul className="item-list">
            <li><strong>Carnes</strong> rojas y blancas</li>
            <li><strong>Huevo</strong></li>
            <li><strong>Lácteos</strong>, como la leche y el queso</li>
            <li><strong>Granos refinados</strong>, como el arroz blanco y la harina blanca</li>
            <li><strong>Azúcar refinada</strong> y dulces</li>
            <li><strong>Café</strong> y alcohol, en las listas populares de la dieta (las tablas no coinciden)</li>
          </ul>
          <p>
            Una dieta que elimina todo este grupo sin un plan de reemplazo corre el riesgo real de que falte proteína, hierro, calcio y vitamina B12. El punto no es prohibir estos alimentos, es equilibrar el plato con más verdura y fruta alrededor de ellos.
          </p>

          {/* CÓMO INCLUIR */}
          <h2 id="como-incluir">Cómo incluir más en tu rutina</h2>

          <p>
            Olvidar la espinaca en el refrigerador hasta que se marchita es el destino más común de cualquier verdura comprada con buena intención. El problema casi nunca es falta de voluntad, es no saber qué tienes ya en casa.
          </p>
          <p>
            Tres ajustes prácticos resuelven la mayor parte del camino: primero, llenar la mitad del plato con verdura u hortaliza, cruda o cocida, en cada comida principal, sin contar calorías ni memorizar tablas de pH. Segundo, cambiar una comida ultraprocesada a la semana por una con grano entero y verdura fresca. Tercero, tener siempre a mano en la despensa una hoja verde y una fruta ácida-pero-alcalina, como el limón, para que se use antes de que se eche a perder.
          </p>
          <p>
            Ese tercer punto es justo donde suele fallar el plan. Con la <a href="/es/funcionalidades/despensa">despensa</a> organizada y visible, es más fácil recordar qué tienes antes de ir al súper a comprar más de lo mismo. Y cuando el <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a> ya incluye las verduras correctas, la <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sale lista, sin depender de acordarte en el momento.
          </p>
          <p>
            Si la idea es organizar todo esto por categoría antes de salir de casa, la guía de <a href="/es/blog/lista-de-compras-saudavel">lista de compras saludable</a> separa verdura, proteína y grano de una forma que deja menos productos olvidados en el fondo de la bolsa.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre alimentos alcalinos</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿Los alimentos alcalinos realmente cambian el pH de la sangre?</p>
              <p className="faq-a">
                No. El pH de la sangre se mantiene entre 7,35 y 7,45, regulado por los pulmones y los riñones. Ningún alimento cambia eso. Lo que sí puede cambiar, de forma temporal, es el pH de la orina, sin relación con "desintoxicar" el cuerpo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuál es la diferencia entre un alimento ácido y uno alcalino?</p>
              <p className="faq-a">
                La clasificación viene del residuo mineral que deja el alimento después de digerirse, no del sabor. Más potasio, magnesio y calcio: alcalino. Más fósforo y azufre: ácido. Por eso el limón, ácido en el vaso, termina del lado alcalino.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La dieta alcalina ayuda a bajar de peso?</p>
              <p className="faq-a">
                No existe ningún mecanismo de pH que haga bajar de peso. Quien sigue la dieta suele dejar el ultraprocesado y comer más verdura y fruta: ese cambio, no el pH del plato, es lo que da resultado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El limón es ácido o alcalino?</p>
              <p className="faq-a">
                Las dos cosas. En el vaso tiene un pH bajo y es realmente ácido. Ya metabolizado, el residuo mineral que deja es alcalino, rico en potasio.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuáles son los alimentos más alcalinos?</p>
              <p className="faq-a">
                Espinaca, col rizada, pepino, apio, brócoli, sandía, limón y aguacate encabezan casi cualquier lista. Todos tienen poco procesamiento y mucho potasio y magnesio en común.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La dieta alcalina tiene algún riesgo?</p>
              <p className="faq-a">
                El riesgo está en eliminar grupos enteros (carne, lácteos, granos) sin un plan de reemplazo, lo que puede generar falta de proteína, calcio y vitamina B12. Consultar a un nutricionista antes de eliminar categorías completas evita el problema.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Necesito medir el pH de la orina para saber si estoy "alcalino"?</p>
              <p className="faq-a">
                No es necesario. El pH de la orina cambia a lo largo del día según la última comida y la hidratación, sin relación directa con estar más o menos saludable.
              </p>
            </li>
          </ul>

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
                Fundador de Mise. Hace las compras cada semana y todavía olvida algún ingrediente.
                Creó la app para resolver el problema que él mismo tenía en la cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Verdura en la despensa. Menú listo. Lista sin esfuerzo.</h2>
            <p>
              Con Mise sabes qué tienes en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir al súper, y armas tu{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sin olvidar lo que se acabó.
            </p>
            <div className="actions">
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
          <a href="/es/blog" className="footer-link">Blog</a>
          <a href="/es/funcionalidades" className="footer-link">Funcionalidades</a>
        </div>
      </footer>
    </>
  )
}
