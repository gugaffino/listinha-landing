import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Lista de compras para 2 personas: cantidades y gasto mensual',
  description: 'Lista de compras para 2 personas con la cantidad justa por categoría, qué comprar una vez al mes, cuánto cuesta y cómo dejar de tirar comida cada semana.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-2-pessoas',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-2-pessoas',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-2-pessoas',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-2-pessoas',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-2-pessoas',
    },
  },
  openGraph: {
    title: 'Lista de compras para 2 personas: cantidades y gasto mensual',
    description: 'Lista de compras para 2 personas con la cantidad justa por categoría, qué comprar una vez al mes, cuánto cuesta y cómo dejar de tirar comida cada semana.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-2-pessoas',
    images: [
      {
        url: 'https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Mujer escribiendo a mano una lista de compras en la barra de la cocina',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lista de compras para 2 personas: cantidades y gasto mensual',
    description: 'Lista de compras para 2 personas con la cantidad justa por categoría, qué comprar una vez al mes, cuánto cuesta y cómo dejar de tirar comida cada semana.',
    images: ['https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Cuánto cuesta la lista de compras para 2 personas al mes?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El gasto varía mucho según el país, pero como referencia regional: la FAO estima que una dieta saludable cuesta en promedio unos USD 3,89 por persona al día en América Latina y el Caribe. Eso no incluye limpieza ni higiene, así que el gasto real de una pareja en el súper suele rondar los USD 250 a 450 al mes, sumando todas las categorías.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La lista de compras para pareja es igual a la de 2 personas que solo comparten casa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Prácticamente sí. Lo que define la lista es el hábito de consumo, no el tipo de relación. Dos personas que cocinan y comen juntas siguen la misma lógica de cantidad, sean pareja, amigos compartiendo depa o hermanos. La diferencia real aparece cuando cada uno cocina por separado — ahí la lista se parece más a dos listas de una persona sumadas.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Vale la pena comprar el paquete grande siendo solo dos personas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende del producto. En despensa seca y limpieza — arroz, pasta, detergente, papel higiénico — el paquete grande casi siempre conviene, porque no se echa a perder. En verduras, frutas y lácteos frescos, el paquete grande suele terminar en desperdicio. Regla práctica: si no se daña en 3 meses, compra el grande.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto arroz, frijoles y huevo comprar para 2 personas al mes?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Para una pareja que cocina la mayoría de las comidas en casa, una referencia razonable es 3 kg de arroz, 2 kg de frijoles o lentejas, y entre 24 y 30 huevos al mes. Eso cubre un acompañamiento de grano casi todos los días y huevo en aproximadamente una comida diaria por persona. Ajusta hacia abajo si alguno de los dos almuerza fuera con frecuencia.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo evitar el desperdicio comprando para solo dos personas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Compra verduras, frutas y pan cada semana, no para todo el mes — son los productos que más se echan a perder antes de usarse. Congela carne y pan en porciones para dos apenas llegues a casa. Y desconfía de las ofertas de "lleva 3, paga 2" en productos perecederos: una oferta que termina en la basura no es ahorro.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué cambia si uno de los dos cocina poco o viaja por trabajo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Reduce las verduras, frutas y proteínas frescas en las semanas de viaje — compra pensando en quien realmente va a comer. Mantén la despensa seca y los productos de limpieza en la cantidad normal, porque esos no dependen de quién esté en casa esa semana. Conviene revisar la despensa antes de comprar más, para no duplicar sin darte cuenta.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Se puede usar la misma lista de compras del mes para 2 personas siempre?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La base de despensa seca y limpieza se repite casi igual mes a mes. Las verduras, frutas y proteínas frescas cambian según la oferta y el menú de la semana. Tener una lista modelo lista para ajustar es más rápido que armar todo desde cero cada vez.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Lista de compras para 2 personas: cantidades y gasto mensual',
  description: 'Lista de compras para 2 personas con la cantidad justa por categoría, qué comprar una vez al mes, cuánto cuesta y cómo dejar de tirar comida cada semana.',
  image: 'https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-09-11',
  dateModified: '2026-09-11',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-2-pessoas',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Lista de compras para 2 personas', item: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-2-pessoas' },
  ],
}

export default function ListaDosPersonasEs() {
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
            <li className="breadcrumb-current" aria-current="page">Lista de compras para 2 personas</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-09-11">11 sep. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Lista de compras para 2 personas: la cantidad justa en cada categoría
          </h1>
          <p className="blog-desc">
            Dos personas no son "media familia". La compra de quien vive en pareja pide su propia lógica — ni la cantidad de quien vive solo, ni la de una familia de cuatro. Aquí está qué comprar, en qué cantidad y cuánto cuesta eso al mes.
          </p>

          <div className="answer-box">
            <p>
              La <strong>lista de compras para 2 personas</strong> pide cantidades más chicas en verduras, frutas y lácteos frescos, pero el paquete económico funciona bien en despensa seca y limpieza — porque esos productos no se echan a perder antes de terminarse.
              El gasto de una pareja suele rondar los <strong>USD 250 a 450 al mes</strong>, según estimaciones regionales de la FAO sobre el costo de una dieta saludable.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Mujer escribiendo a mano una lista de compras en la barra de la cocina"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Yaroslav Shuraev / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#por-que-diferente">Por qué la lista de 2 personas no es "media familia"</a></li>
              <li><a href="#lista-por-categoria">Lista de compras por categoría</a></li>
              <li><a href="#cuanto-cuesta">Cuánto cuesta al mes</a></li>
              <li><a href="#regla-80-20">La regla 80/20: mes vs. semana</a></li>
              <li><a href="#errores-comunes">Errores comunes al comprar para 2</a></li>
              <li><a href="#adaptar-perfil">Cómo adaptarla a tu situación</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* POR QUE DIFERENTE */}
          <h2 id="por-que-diferente">Por qué la lista de 2 personas no es "media familia"</h2>

          <p>
            Dos personas suelen comprar mal de dos formas opuestas. Una pareja lleva el paquete de arroz pensado para una familia de cuatro y, un mes después, todavía le queda la mitad. Otra compra muy poco por miedo a desperdiciar, y termina volviendo al súper tres veces en la misma semana.
          </p>
          <p>
            La mayoría de las guías de <strong>lista de compras</strong> en internet resuelven para dos extremos: quien vive solo o la familia con hijos. El punto medio — dos adultos compartiendo cocina — casi nunca tiene su propia lista, aunque es uno de los perfiles más comunes que hace las compras del hogar.
          </p>
          <p>
            El problema no es dividir la lista familiar entre dos. Lo perecedero no funciona así: verduras, frutas y lácteos frescos se echan a perder en un plazo fijo, sin importar cuántas personas vayan a comer. La despensa seca y los productos de limpieza, en cambio, aguantan meses guardados, así que comprar en cantidad mayor suele convenir aunque sean solo dos.
          </p>
          <p>
            Esta guía separa lo que vale la pena comprar en cantidad de lo que pide compra semanal, con una cantidad estimada por categoría y lo que eso representa al final del mes.
          </p>

          {/* LISTA POR CATEGORIA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Carrito de compras en un pasillo de supermercado bien iluminado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Christian Naccarato / Pexels</p>
          </div>

          <h2 id="lista-por-categoria" className="img-above">Lista de compras por categoría</h2>

          <p>
            Las cantidades de abajo están pensadas para una pareja que cocina la mayoría de las comidas en casa. Ajusta hacia abajo si alguno de los dos almuerza fuera con frecuencia, o hacia arriba si cocinan para tener sobras.
          </p>

          <h3>Despensa seca (compra del mes)</h3>
          <ul className="item-list">
            <li><strong>Arroz</strong> — 3 kg</li>
            <li><strong>Frijoles o lentejas</strong> — 2 kg</li>
            <li><strong>Pasta</strong> — 1 kg</li>
            <li><strong>Azúcar</strong> — 1 kg</li>
            <li><strong>Café</strong> — 500 g</li>
            <li><strong>Aceite</strong> — 900 ml</li>
            <li><strong>Harina de trigo</strong> — 1 kg</li>
          </ul>

          <h3>Proteínas (compra del mes, con congelado)</h3>
          <ul className="item-list">
            <li><strong>Pollo</strong> — 2 kg</li>
            <li><strong>Carne de res o molida</strong> — 1,5 kg</li>
            <li><strong>Huevo</strong> — 24 a 30 unidades</li>
            <li><strong>Atún en lata</strong> — 4 latas</li>
            <li><strong>Pescado</strong> — 1 kg (opcional)</li>
          </ul>

          <h3>Lácteos (compra del mes o quincenal)</h3>
          <ul className="item-list">
            <li><strong>Leche</strong> — 6 litros</li>
            <li><strong>Queso</strong> — 400 g</li>
            <li><strong>Yogur</strong> — 8 unidades</li>
            <li><strong>Mantequilla o margarina</strong> — 400 g</li>
          </ul>

          <h3>Frutas y verduras (compra semanal — no las guardes para el mes)</h3>
          <ul className="item-list">
            <li><strong>Cebolla y ajo</strong> — reponer cada semana</li>
            <li><strong>Fruta de temporada</strong> — 1 kg por semana</li>
            <li><strong>Hoja verde</strong> — 1 atado por semana</li>
            <li><strong>Papa y zanahoria</strong> — 1 kg cada una cada dos semanas</li>
          </ul>

          <h3>Limpieza e higiene (compra del mes, dura más)</h3>
          <ul className="item-list">
            <li><strong>Detergente para platos</strong> — 2 unidades</li>
            <li><strong>Detergente para ropa</strong> — 1 kg</li>
            <li><strong>Papel higiénico</strong> — 8 rollos</li>
            <li><strong>Jabón de manos</strong> — 4 unidades</li>
            <li><strong>Desinfectante</strong> — 1 unidad</li>
          </ul>

          {/* CUANTO CUESTA */}
          <h2 id="cuanto-cuesta">Cuánto cuesta al mes</h2>

          <p>
            El gasto en supermercado varía muchísimo entre países de América Latina, así que estos números son un punto de referencia regional, no un precio fijo. La FAO estima que una dieta saludable cuesta en promedio unos <strong>USD 3,89 por persona al día</strong> en la región — eso no incluye limpieza ni higiene.
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Categoría</th>
                <th>Gasto mensual (pareja)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Frutas y verduras</td>
                <td>USD 60–90</td>
              </tr>
              <tr>
                <td>Carnes y proteínas</td>
                <td>USD 90–140</td>
              </tr>
              <tr>
                <td>Lácteos</td>
                <td>USD 35–55</td>
              </tr>
              <tr>
                <td>Despensa seca</td>
                <td>USD 40–70</td>
              </tr>
              <tr>
                <td>Limpieza e higiene</td>
                <td>USD 25–45</td>
              </tr>
              <tr>
                <td>Total mensual estimado</td>
                <td>USD 250–450</td>
              </tr>
            </tbody>
          </table>

          <p>
            Para comparar: el Índice de Desperdicio de Alimentos de la ONU calcula que en América Latina se tiran, en promedio, más de 90 kg de comida por persona al año solo en los hogares. Comprar sin lista también sale caro — estudios de comportamiento de compra sugieren que quien va sin lista gasta entre 15% y 25% más, y eso ya explica buena parte de la diferencia entre el piso y el techo de esta tabla.
          </p>

          {/* REGLA 80/20 */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/10568352/pexels-photo-10568352.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Frascos de vidrio con arroz, pasta y granos organizados en la despensa"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Ron Lach / Pexels</p>
          </div>

          <h2 id="regla-80-20" className="img-above">La regla 80/20: qué comprar una vez, qué comprar cada semana</h2>

          <p>
            La idea es simple: cerca del 80% del gasto mensual va en productos que no se echan a perder — despensa seca, limpieza, higiene, congelados. El otro 20% son frutas, verduras y algunos lácteos, que solo conviene comprar para pocos días.
          </p>
          <p>
            Hacer la compra grande del mes de una sola vez evita ir al súper una y otra vez — y esas idas repetidas son justo donde el presupuesto se escapa. Los estudios sobre comportamiento de compra registran varios productos fuera de la lista en casi cada visita; menos visitas significan menos oportunidades de volver con algo que nadie pidió.
          </p>
          <p>
            Las frutas y verduras quedan para la compra semanal, de preferencia el mismo día cada vez. Eso mantiene todo fresco sin que sobre nada que termine en la basura antes del fin de semana. Si hay tiempo, conviene planear el <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a> antes de ir — así la lista de frutas y verduras sale de lo que realmente vas a cocinar, no de lo que se ve saludable en el estante.
          </p>

          {/* ERRORES COMUNES */}
          <h2 id="errores-comunes">Errores comunes al comprar para 2</h2>

          <p>
            El error más caro es comprar una receta pensada para cuatro personas e intentar cocinarla para dos. Sobra comida hasta que ya nadie la quiere, o una porción termina en la basura porque nadie quiere congelar la tercera vez lo mismo.
          </p>
          <p>
            El error opuesto cuesta igual o más: comprar muy poco por miedo a desperdiciar, y terminar en el súper casi todos los días. Eso cuesta más tiempo y más dinero — cada visita rápida "solo por una cosa" suele ser la compra más cara del mes, porque abre la puerta a productos por impulso.
          </p>
          <p>
            Y está la oferta de "lleva 3, paga 2" en algo perecedero. Parece ahorro hasta que el tercero se echa a perder en el refrigerador sin que nadie lo toque. El desperdicio de comida en casa ya cuesta bastante dinero al año — una oferta mal calculada es parte de esa cuenta.
          </p>

          {/* ADAPTAR PERFIL */}
          <h2 id="adaptar-perfil">Cómo adaptarla a tu situación</h2>

          <p>
            Una pareja que cocina casi todas las comidas en casa puede usar la tabla completa de esta guía sin ajustes. Cuando uno de los dos almuerza fuera casi todos los días, se puede recortar cerca de un 30% en frutas, verduras y proteínas frescas — la despensa seca y la limpieza siguen en la cantidad normal, porque no dependen de quién esté en casa esa semana.
          </p>
          <p>
            Cuando uno de los dos viaja seguido por trabajo, conviene revisar la <a href="/es/funcionalidades/despensa">despensa</a> antes de reponer, para no duplicar algo que solo usa uno de los dos. Y si la rutina cambia de semana en semana, tener una lista modelo lista para ajustar es mucho más rápido que armar todo de nuevo cada vez.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre la lista de compras para 2 personas</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿Cuánto cuesta la lista de compras para 2 personas al mes?</p>
              <p className="faq-a">
                Varía mucho según el país, pero como referencia regional, la FAO estima que una dieta saludable cuesta unos USD 3,89 por persona al día en América Latina. Sumando limpieza e higiene, el gasto real de una pareja suele rondar los USD 250 a 450 al mes.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La lista de compras para pareja es igual a la de 2 personas que solo comparten casa?</p>
              <p className="faq-a">
                Prácticamente sí. Lo que define la lista es el hábito de consumo, no el tipo de relación. Dos personas que cocinan y comen juntas siguen la misma lógica de cantidad. La diferencia aparece cuando cada uno cocina por separado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Vale la pena comprar el paquete grande siendo solo dos personas?</p>
              <p className="faq-a">
                Depende del producto. Despensa seca y limpieza casi siempre convienen en paquete grande, porque no se echan a perder. Verduras, frutas y lácteos frescos en paquete grande suelen terminar en desperdicio. Regla práctica: si no se daña en 3 meses, compra el grande.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuánto arroz, frijoles y huevo comprar para 2 personas al mes?</p>
              <p className="faq-a">
                Para una pareja que cocina la mayoría de las comidas en casa: 3 kg de arroz, 2 kg de frijoles o lentejas y entre 24 y 30 huevos al mes. Ajusta hacia abajo si alguno de los dos almuerza fuera con frecuencia.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cómo evitar el desperdicio comprando para solo dos personas?</p>
              <p className="faq-a">
                Compra frutas, verduras y pan cada semana, no para todo el mes. Congela carne y pan en porciones para dos apenas llegues a casa. Y desconfía de las ofertas de "lleva 3, paga 2" en perecederos — una oferta que termina en la basura no es ahorro.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué cambia si uno de los dos cocina poco o viaja por trabajo?</p>
              <p className="faq-a">
                Reduce frutas, verduras y proteínas frescas en las semanas de viaje. Mantén la despensa seca y la limpieza en la cantidad normal, porque no dependen de quién esté en casa. Revisa lo que ya tienes antes de comprar más.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Se puede usar la misma lista de compras del mes para 2 personas siempre?</p>
              <p className="faq-a">
                La base de despensa seca y limpieza se repite casi igual mes a mes. Las verduras, frutas y proteínas frescas cambian según la oferta y el menú de la semana. Una lista modelo que ajustas cada vez es más rápido que armar todo desde cero.
              </p>
            </li>
          </ul>

          <div className="blog-author">
            <div className="blog-author-info">
              <p className="blog-author-name">Gus</p>
              <p className="blog-author-bio">
                Fundador de Mise. Hace las compras cada semana y todavía se olvida de algún ingrediente.
                Construyó la app para resolver el problema que él mismo tenía en la cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <p className="blog-cta-title">La cantidad justa para dos. Sin sobras, sin faltantes.</p>
            <p className="blog-cta-desc">
              Con Mise, armas la <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> a
              partir de lo que ya tienes en la <a href="/es/funcionalidades/despensa">despensa</a> — y
              evitas comprar de nuevo lo que todavía no se acabó.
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
