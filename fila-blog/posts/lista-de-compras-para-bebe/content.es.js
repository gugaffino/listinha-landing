import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Lista de compras para el bebé: qué comprar primero',
  description: 'Lista de compras para el bebé completa por categoría: cuarto, higiene, ropa y alimentación. Qué comprar primero, cuánto cuesta y cómo organizar antes del parto.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-bebe',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-bebe',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-para-bebe',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-bebe',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-para-bebe',
    },
  },
  openGraph: {
    title: 'Lista de compras para el bebé: qué comprar primero',
    description: 'Lista de compras para el bebé completa por categoría: cuarto, higiene, ropa y alimentación. Qué comprar primero, cuánto cuesta y cómo organizar antes del parto.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-bebe',
    images: [
      {
        url: 'https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Mujer embarazada cortando verduras en la cocina mientras su pareja cocina al fondo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lista de compras para el bebé: qué comprar primero',
    description: 'Lista de compras para el bebé completa por categoría: cuarto, higiene, ropa y alimentación. Qué comprar primero, cuánto cuesta y cómo organizar antes del parto.',
    images: ['https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Cuánto cuesta en realidad la canastilla de un recién nacido?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Varía mucho según el país, la marca y lo que ya tengas en casa. Como referencia regional, los artículos grandes nuevos — cuna, coche, silla de auto — suelen costar entre US$500 y US$1.500 en total en América Latina, con diferencias importantes según impuestos de importación de cada país. Sumando ropa, pañales e higiene para los primeros meses, una canastilla funcional básica ronda entre US$800 y US$2.500. Comprar artículos usados puede bajar bastante ese costo.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué comprar primero para el bebé?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Compra primero lo que tiene tiempo de entrega y montaje largos: cuna, coche y silla de auto. Entre elegir, encargar, recibir y armar, cada uno puede tomar varias semanas. Pañales, ropa e higiene se compran con calma en las últimas semanas, porque no tienen espera.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Hay que comprar todo nuevo o se puede usar artículos de segunda mano?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Coche, ropa y cuna pueden ser de segunda mano si están en buen estado, sin piezas faltantes o rotas. En la cuna, revisa que cumpla las normas de seguridad vigentes. La silla de auto es la excepción: cómprala nueva, porque el plástico pierde resistencia con el tiempo y no hay forma de saber si una silla usada ya sufrió un impacto que comprometió su estructura.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánta ropa de bebé hay que comprar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Para recién nacido, 6-8 bodies de manga corta, 4-6 enteritos, 4-6 pantalones y 2-3 chaquetas livianas cubren los primeros dos meses — el bebé se cambia de ropa varias veces al día. Comprar poco en talla de recién nacido es a propósito: la mayoría pasa a la siguiente talla en 4-6 semanas.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué llevar en el bolso de la maternidad?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Para el bebé: body, enterito, pañal, toalla, manta y ropa para la salida. Para la mamá: ropa interior posparto, toallas específicas y camisón de lactancia. Los documentos y resultados del control prenatal van en una carpeta separada, a la mano. Prepara el bolso entre las semanas 30 y 35 — el parto no avisa con anticipación.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Se puede ahorrar en la canastilla sin que falte lo esencial?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí, y el mayor ahorro viene de comprar por etapas en vez de todo de una vez. La ropa de bebé dura poco tiempo puesta — compra lo justo para el primer mes y completa después. Pide artículos específicos en el baby shower en lugar de dinero, y revisa ferias de segunda mano antes de comprar coche y cuna nuevos.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuándo hay que armar la lista de compras del bebé?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Desde el quinto mes de embarazo ya se puede empezar, priorizando los artículos con mayor tiempo de entrega. Eso deja el tercer trimestre libre para ajustar detalles y preparar el bolso de la maternidad, en vez de salir a buscar una cuna de último momento.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Lista de compras para el bebé: qué comprar primero',
  description: 'Lista de compras para el bebé completa por categoría: cuarto, higiene, ropa y alimentación. Qué comprar primero, cuánto cuesta y cómo organizar antes del parto.',
  image: 'https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-bebe',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Lista de compras para el bebé', item: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-para-bebe' },
  ],
}

export default function ListaDeComprasParaBebeEs() {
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
            <li className="breadcrumb-current" aria-current="page">Lista de compras para el bebé</li>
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
            Llega el bebé: la lista de compras completa para no olvidar nada
          </h1>
          <p className="blog-desc">
            Todos avisan que "la vida cambia" y se olvidan de decir qué comprar primero. La cuna tiene tiempo de entrega. El pañal no. El coche necesita una elección sin apuro. El chupete no. Aquí está la lista organizada por categoría, con qué priorizar y cuánto cuesta en realidad.
          </p>

          <div className="answer-box">
            <p>
              Una <strong>lista de compras para el bebé</strong> completa cubre cinco frentes: cuarto, higiene, ropa, alimentación y salud/seguridad.
              Los artículos con tiempo de entrega largo — cuna, coche, silla de auto — entran primero en la lista, desde el segundo trimestre.
              El resto, como pañales y ropa, puede esperar a las últimas semanas porque tiene rotación rápida y no requiere armado.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/5427305/pexels-photo-5427305.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Mujer embarazada cortando verduras en la cocina mientras su pareja cocina al fondo"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Amina Filkins / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#por-donde-empezar">Por dónde empezar la lista</a></li>
              <li><a href="#canastilla-categoria">La canastilla por categoría</a></li>
              <li><a href="#comprar-primero">Qué comprar primero</a></li>
              <li><a href="#cuanto-cuesta">Cuánto cuesta en realidad</a></li>
              <li><a href="#bolso-maternidad">El bolso de la maternidad</a></li>
              <li><a href="#cocinar-antes">Cocinar antes de que llegue el bebé</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* POR DÓNDE EMPEZAR */}
          <h2 id="por-donde-empezar">Por dónde empezar la lista</h2>

          <p>
            La dificultad no es saber que hay que comprar cosas para el bebé. Es saber el orden correcto. Quien empieza por la parte divertida — la ropita, la decoración del cuarto — suele descubrir, a dos meses del parto, que la cuna elegida tarda seis semanas en llegar.
          </p>
          <p>
            Separar la lista por categoría evita dos errores comunes: comprar demasiada ropa en talla de recién nacido, que sirve por semanas y no por meses, y dejar para último momento lo que tiene tiempo de entrega largo. Cada categoría tiene su propio reloj, y la lista tiene que respetarlo.
          </p>
          <p>
            Desde el quinto mes de embarazo ya se puede empezar, priorizando lo que tiene mayor tiempo de espera. Así el tercer trimestre queda libre para ajustar detalles, no para salir corriendo a buscar un coche de último momento.
          </p>

          {/* CANASTILLA POR CATEGORÍA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/5191391/pexels-photo-5191391.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Manos escribiendo una lista de compras en un cuaderno sobre la mesada de la cocina"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: cottonbro studio / Pexels</p>
          </div>

          <h2 id="canastilla-categoria" className="img-above">La canastilla por categoría</h2>

          <p>
            <strong>Cuarto y mobiliario.</strong> La base para armar el espacio del bebé, aunque sea un rincón del cuarto principal.
          </p>
          <ul className="item-list">
            <li><strong>Cuna</strong> que cumpla las normas de seguridad vigentes, con colchón firme y a la medida</li>
              <li><strong>Sueño seguro:</strong> el bebé duerme boca arriba, sin almohada, protector de cuna, manta suelta ni peluches</li>
            <li><strong>Cambiador</strong> o cómoda con superficie para cambiar pañales</li>
            <li><strong>Lámpara</strong> de luz baja para el cambio nocturno</li>
            <li><strong>Monitor de bebé</strong> con audio o video</li>
            <li><strong>Basurero</strong> con tapa para pañales usados</li>
          </ul>

          <p>
            <strong>Higiene.</strong> Artículos de rotación rápida — se compran sin apuro en las últimas semanas.
          </p>
          <ul className="item-list">
            <li><strong>Pañales</strong> talla recién nacido y P (confirma el peso estimado con el pediatra)</li>
            <li><strong>Toallitas húmedas</strong> sin perfume</li>
            <li><strong>Jabón</strong> y <strong>shampoo</strong> neutros para recién nacido</li>
            <li><strong>Crema</strong> para la irritación del pañal</li>
            <li><strong>Bañera</strong> y toalla con capucha</li>
            <li><strong>Cortaúñas</strong> de seguridad y cepillo suave</li>
          </ul>

          <p>
            <strong>Ropa.</strong> Compra poco en talla de recién nacido — la mayoría de los bebés pasa a la siguiente talla en 4-6 semanas.
          </p>
          <ul className="item-list">
            <li><strong>Bodies</strong> de manga corta y manga larga (6-8 de cada uno)</li>
            <li><strong>Enteritos</strong> para dormir (4-6)</li>
            <li><strong>Pantalones</strong> (4-6)</li>
            <li><strong>Chaqueta liviana</strong> o manta (2-3)</li>
            <li><strong>Medias</strong> y guantes de recién nacido</li>
            <li><strong>Ropa de salida</strong></li>
          </ul>

          <p>
            <strong>Alimentación.</strong> Sin importar si es lactancia o fórmula, algunos artículos aplican para todos.
          </p>
          <ul className="item-list">
            <li><strong>Vasito o mamadera</strong> para leche extraída o fórmula, según indique el pediatra (con lactancia exclusiva el bebé no necesita agua)</li>
            <li><strong>Cepillo</strong> de limpieza, si vas a usar mamadera</li>
            <li><strong>Baberos</strong> y paños de tela</li>
            <li><strong>Fórmula infantil</strong>, si corresponde — confirma con el pediatra antes de comprar de más</li>
          </ul>

          <p>
            <strong>Salud y seguridad.</strong> Lo que no aparece en la foto linda del baby shower, pero resuelve el día a día.
          </p>
          <ul className="item-list">
            <li><strong>Termómetro digital</strong></li>
            <li><strong>Aspirador nasal</strong> infantil</li>
            <li><strong>Tijera de uñas</strong> para bebé</li>
            <li><strong>Protectores de tomacorriente</strong> y rejas de seguridad</li>
          </ul>

          {/* COMPRAR PRIMERO */}
          <h2 id="comprar-primero">Qué comprar primero</h2>

          <p>
            Cuna, coche y silla de auto comparten un problema: el tiempo. Entre elegir, encargar, recibir y armar, cada uno puede tomar entre dos y seis semanas — a veces más, según la marca y la tienda. Dejarlos para último momento significa decidir con apuro o pagar envío urgente.
          </p>
          <p>
            Estos tres entran en la lista desde el quinto o sexto mes de embarazo. El resto — pañales, ropa, higiene — tiene rotación rápida y no exige anticipación. Comprar pañales con tres meses de adelanto solo ocupa espacio en el placard, y el bebé puede nacer con un peso distinto al esperado.
          </p>
          <p>
            Una forma simple de organizarlo: divide la lista en "compra con tiempo" y "compra de última semana". La primera se resuelve temprano. La segunda espera — así nadie gasta energía decidiendo detalles de ropa cuando debería estar descansando antes del parto.
          </p>

          {/* CUÁNTO CUESTA */}
          <h2 id="cuanto-cuesta">Cuánto cuesta en realidad</h2>

          <p>
            El costo varía mucho de un país a otro de América Latina, pero existen rangos de referencia razonables. Los artículos grandes nuevos — cuna, coche, silla de auto — suelen sumar entre US$500 y US$1.500 en total, dependiendo de la marca y de los impuestos de importación de cada país.
          </p>
          <p>
            Sumando ropa para los primeros tres meses, pañales e higiene básica, una canastilla funcional ronda entre US$800 y US$2.500 en total como referencia regional. Esos mismos tres artículos grandes también cargan con la mayor parte del presupuesto — suelen representar más de la mitad del gasto total.
          </p>
          <p>
            Comprar la cuna y el coche de segunda mano puede bajar bastante ese costo, siempre que estén completos, sin daños y cumplan las normas de seguridad. La silla de auto es la excepción: cómprala nueva, porque el plástico pierde resistencia con el tiempo.
          </p>

          {/* BOLSO DE MATERNIDAD */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/21071800/pexels-photo-21071800.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Comidas congeladas envueltas y organizadas dentro del freezer"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Carsten Ruthemann / Pexels</p>
          </div>

          <h2 id="bolso-maternidad" className="img-above">El bolso de la maternidad: qué no puede faltar</h2>

          <p>
            El bolso suele quedar listo entre la semana 30 y la 35 — el parto no avisa con anticipación.
          </p>
          <ul className="item-list">
            <li><strong>Para el bebé:</strong> body, enterito, pañal, toalla, manta y ropa de salida</li>
            <li><strong>Para la mamá:</strong> ropa interior posparto, toallas específicas, camisón de lactancia</li>
            <li><strong>Documentos:</strong> identificación, carnet de salud y resultados del control prenatal en una carpeta separada</li>
            <li><strong>Higiene personal</strong> básica y ropa cómoda para la salida</li>
          </ul>

          {/* COCINAR ANTES */}
          <h2 id="cocinar-antes">Cocinar antes de que llegue el bebé: el freezer es tu aliado</h2>

          <p>
            Hay un artículo que casi ninguna lista de canastilla menciona y que hace una diferencia enorme en las primeras semanas: comida lista en el freezer. Nadie quiere pensar qué cocinar con el bebé llorando en brazos a las siete de la tarde.
          </p>
          <p>
            La recomendación práctica es simple — en las últimas semanas de embarazo, además de armar la lista del bebé, arma también un plan de comidas para congelar. Guiso, salsa de tomate, caldo y estofado se congelan bien y resuelven semanas de cena sin ninguna decisión de por medio.
          </p>
          <p>
            Aquí es donde el <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a> y la <a href="/es/funcionalidades/despensa">despensa</a> de Mise ayudan de verdad: planificas qué congelar, revisas qué tienes en casa y generas la <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> correcta para los ingredientes — sin abrir el freezer a adivinar qué falta a las dos de la madrugada. Si ya estás armando la <a href="/es/blog/lista-de-compras-para-casa-nova">lista de compras para la casa nueva</a>, el principio es el mismo: decides una vez, con calma, antes de que la rutina se dé vuelta por completo.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre la lista de compras para el bebé</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿Cuánto cuesta en realidad la canastilla de un recién nacido?</p>
              <p className="faq-a">
                Varía mucho según el país. Como referencia regional, los artículos grandes nuevos — cuna, coche, silla de auto — suelen costar entre US$500 y US$1.500, y sumando ropa, pañales e higiene, una canastilla funcional básica ronda entre US$800 y US$2.500. Los artículos usados pueden bajar bastante ese costo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué comprar primero para el bebé?</p>
              <p className="faq-a">
                Compra primero lo que tiene tiempo de entrega largo: cuna, coche y silla de auto. Cada uno puede tomar varias semanas entre encargo, entrega y armado. Pañales, ropa e higiene se compran con calma en las últimas semanas.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Hay que comprar todo nuevo o se puede usar artículos de segunda mano?</p>
              <p className="faq-a">
                Coche, ropa y cuna pueden ser de segunda mano si están en buen estado, sin piezas faltantes o rotas. En la cuna, revisa que cumpla las normas de seguridad vigentes. La silla de auto es la excepción: cómprala nueva, porque el plástico pierde resistencia con el tiempo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuánta ropa de bebé hay que comprar?</p>
              <p className="faq-a">
                6-8 bodies, 4-6 enteritos, 4-6 pantalones y 2-3 chaquetas livianas cubren los primeros dos meses. Comprar poco en talla de recién nacido es a propósito — la mayoría pasa a la siguiente talla en 4-6 semanas.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué llevar en el bolso de la maternidad?</p>
              <p className="faq-a">
                Para el bebé: body, enterito, pañal, toalla, manta y ropa de salida. Para la mamá: ropa interior posparto, toallas específicas y camisón de lactancia. Los documentos van en una carpeta separada. Prepáralo entre las semanas 30 y 35.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Se puede ahorrar en la canastilla sin que falte lo esencial?</p>
              <p className="faq-a">
                Sí — el mayor ahorro viene de comprar por etapas en vez de todo de una vez. Pide artículos específicos en el baby shower en lugar de dinero, y revisa ferias de segunda mano antes de comprar coche y cuna nuevos.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cuándo hay que armar la lista de compras del bebé?</p>
              <p className="faq-a">
                Desde el quinto mes de embarazo, priorizando los artículos con mayor tiempo de entrega. Eso deja el tercer trimestre libre para ajustar detalles y preparar el bolso de la maternidad.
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
                Fundador de Mise. Hace las compras todas las semanas y todavía se olvida de algún ingrediente.
                Construyó la app para resolver el problema que él mismo tenía en su cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Lista del bebé lista. La cena de la semana también.</h2>
            <p>
              Con Mise armas el <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a> y congelas con anticipación — y la{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sale correcta, sin decisiones de último momento.
            </p>
            <div className="actions">
              <a
                href="https://listinha-puce.vercel.app"
                className="btn btn-primary btn-lg"
                target="_blank"
                rel="noopener"
              >
                Empezar gratis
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
