import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Lista de compras en Excel: plantilla gratis para copiar',
  description: 'Lista de compras en Excel con columnas listas para copiar, cómo ordenarla por categoría y agregar casillas — y el momento en que la hoja da más trabajo que ayuda.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-excel',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-excel',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-excel',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-excel',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-excel',
    },
  },
  openGraph: {
    title: 'Lista de compras en Excel: plantilla gratis para copiar',
    description: 'Lista de compras en Excel con columnas listas para copiar, cómo ordenarla por categoría y agregar casillas — y el momento en que la hoja da más trabajo que ayuda.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-excel',
    images: [
      {
        url: 'https://images.pexels.com/photos/5191391/pexels-photo-5191391.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Manos escribiendo una lista de compras en una libreta antes de ir al supermercado',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lista de compras en Excel: plantilla gratis para copiar',
    description: 'Lista de compras en Excel con columnas listas para copiar, cómo ordenarla por categoría y agregar casillas — y el momento en que la hoja da más trabajo que ayuda.',
    images: ['https://images.pexels.com/photos/5191391/pexels-photo-5191391.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Se puede hacer una lista de compras en Excel gratis?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. Excel en su versión web es gratis con una cuenta de Microsoft, y Google Sheets es gratis con una cuenta de Google. Los dos cubren lo que necesita una lista de compras: columnas, suma automática y casillas de marcado, sin pagar licencia ni comprar ninguna plantilla.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué diferencia hay entre usar Excel o Google Sheets para la lista?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Para una lista de compras, casi ninguna. Google Sheets guarda todo automáticamente en la nube y se abre directo en el navegador del celular, sin instalar nada —algo que importa cuando estás en el pasillo del súper sin la laptop. Excel tiene ventaja en fórmulas avanzadas que una lista simple nunca llega a usar.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo pongo una casilla de verificación en la lista de compras de Excel?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'En Excel de escritorio: selecciona la columna, ve a la pestaña Programador > Insertar > Controles de formulario > Casilla. Si la pestaña Programador no aparece, actívala en Archivo > Opciones > Personalizar cinta de opciones. En Google Sheets: Insertar > Casilla de verificación, directo en el menú, sin pasos extra.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo organizo la lista de compras por categoría en Excel?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Crea una columna "categoría" (frutas y verduras, carnes, lácteos, limpieza, despensa) y usa Datos > Ordenar rango por esa columna. Esto agrupa los productos en el mismo orden en que recorres los pasillos del supermercado, en vez del orden en que los fuiste recordando.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Se puede compartir la hoja de cálculo con otra persona de la casa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'En Google Sheets, sí —con el botón Compartir, y las dos personas pueden editar al mismo tiempo desde dispositivos distintos. En Excel, solo funciona bien con OneDrive o SharePoint configurados; sin eso, cada persona termina con una copia desactualizada en su propio equipo.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Por qué la hoja de cálculo para la lista de compras deja de funcionar después de un tiempo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Porque organiza muy bien lo que ya sabes que necesitas, pero no sabe qué se acabó en tu cocina. Cada semana se vuelve reconstruir la lista de memoria, y es justo ahí donde la hoja de cálculo, igual que el papel, empieza a fallar.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Vale la pena comprar una plantilla de lista de compras?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Para una lista simple, no —la plantilla gratuita de este artículo ya cubre lo esencial. Una plantilla pagada suele valer la pena solo cuando promete automatización real, como armar la lista a partir de las comidas planeadas de la semana. Si ese es tu problema, conviene pensar en una app hecha para eso en vez de una hoja de cálculo más compleja.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Lista de compras en Excel: plantilla gratis para copiar',
  description: 'Lista de compras en Excel con columnas listas para copiar, cómo ordenarla por categoría y agregar casillas — y el momento en que la hoja da más trabajo que ayuda.',
  image: 'https://images.pexels.com/photos/5191391/pexels-photo-5191391.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-04',
  dateModified: '2026-12-04',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-excel',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Lista de compras en Excel', item: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-excel' },
  ],
}

export default function ListaExcelEs() {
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
            <li className="breadcrumb-current" aria-current="page">Lista de compras en Excel</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-04">4 dic. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">6 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Lista de compras en Excel: la plantilla y el momento en que deja de servir
          </h1>
          <p className="blog-desc">
            En toda casa ha existido, en algún momento, una hoja de cálculo para el súper. Funciona bien las primeras semanas, hasta que alguien olvida actualizar una celda y la "lista maestra" termina siendo tres archivos distintos en tres dispositivos distintos. Aquí está la plantilla lista para copiar —y el momento exacto en que conviene cambiar de herramienta.
          </p>

          <div className="answer-box">
            <p>
              Para armar una <strong>lista de compras en Excel</strong>, crea cuatro columnas —producto, cantidad, categoría y una casilla de "comprado"— y ordénala por categoría siguiendo el orden de los pasillos del supermercado.
              La plantilla de este artículo es gratuita y funciona igual en Google Sheets o en Excel.
              La limitación real no es la hoja de cálculo: es que ninguna hoja sabe qué queda realmente en tu despensa.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/5191391/pexels-photo-5191391.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Manos escribiendo una lista de compras en una libreta antes de ir al supermercado"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: cottonbro studio / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#por-que-excel">Por qué tanta gente todavía usa Excel para la lista</a></li>
              <li><a href="#como-armar">Cómo armar la hoja con 4 columnas</a></li>
              <li><a href="#plantilla">Plantilla lista para copiar, por categoría</a></li>
              <li><a href="#casilla">Cómo agregar una casilla y marcar lo comprado</a></li>
              <li><a href="#limites">Dónde la hoja de cálculo deja de ayudar</a></li>
              <li><a href="#alternativa">Cuándo vale la pena cambiar de herramienta</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* POR QUÉ EXCEL */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Mujer anotando productos en una libreta sobre la barra de la cocina antes de salir a comprar"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Yaroslav Shuraev / Pexels</p>
          </div>

          <h2 id="por-que-excel" className="img-above">Por qué tanta gente todavía usa Excel para la lista</h2>

          <p>
            Antes de que existiera cualquier app de listas, la hoja de cálculo ya resolvía lo básico: anotar en algún lugar qué falta antes de salir de casa. Es gratuita, ya está en cualquier cuenta de Google y no exige aprender nada nuevo —quien ya usó una hoja de cálculo en el trabajo sabe crear una columna y sumar un total.
          </p>
          <p>
            Tiene además una flexibilidad que ninguna app estandarizada ofrece. ¿Quieres una columna de precio para comparar dos supermercados? La agregas. ¿Quieres separar qué compra cada persona de la casa? Agregas otra columna. La hoja de cálculo no impone ninguna estructura —lo cual es bueno hasta el momento en que exige más mantenimiento del que debería ahorrarte.
          </p>
          <p>
            El problema casi nunca aparece en la primera semana. Aparece en la cuarta o quinta, cuando la pestaña que se llamaba "Lista de compras" ya tiene dos versiones dando vueltas —una en la laptop de alguien, otra en el celular— y ninguna de las dos está completamente al día.
          </p>

          {/* CÓMO ARMAR */}
          <h2 id="como-armar">Cómo armar la hoja con 4 columnas</h2>

          <p>
            La estructura más simple que funciona para cualquier casa tiene cuatro columnas. Agregar más que eso suele convertirse en trabajo de llenar celdas en vez de una herramienta que ahorra tiempo.
          </p>
          <ul className="item-list">
            <li><strong>Producto</strong> — el nombre completo, no una abreviación que solo tú entiendes</li>
            <li><strong>Cantidad</strong> — "2" o "1 kg", lo que tenga sentido para el producto</li>
            <li><strong>Categoría</strong> — frutas y verduras, carnes, lácteos, limpieza, despensa</li>
            <li><strong>Comprado</strong> — una casilla de verificación o una columna con "x"</li>
          </ul>
          <p>
            Para crearla: abre una hoja nueva en Google Sheets o Excel, escribe los cuatro títulos en la primera fila y pon esa fila en negrita —eso evita confundir el encabezado con un producto más al bajar la pantalla. Después usa <strong>Datos &gt; Ordenar rango</strong> (Google Sheets) o <strong>Datos &gt; Ordenar</strong> (Excel) por la columna de categoría, para agrupar los productos.
          </p>
          <p>
            Una columna extra de precio es opcional, pero útil si sueles comparar dos supermercados o quieres llevar la cuenta de cuánto gastas al mes. En ese caso, agrega una quinta columna y una fila de suma al final con la fórmula <strong>=SUMA()</strong> apuntando a ella.
          </p>

          {/* PLANTILLA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Carrito de compras en un pasillo de supermercado — listo para usar la lista terminada"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Christian Naccarato / Pexels</p>
          </div>

          <h2 id="plantilla" className="img-above">Plantilla lista para copiar, por categoría</h2>

          <p>
            Copia los productos de abajo directo en tu hoja, bajo las cuatro columnas de la sección anterior, y borra lo que no uses. Es la base que cubre a la mayoría de los hogares —ajusta cantidad y frecuencia según tu casa.
          </p>
          <ul className="item-list">
            <li><strong>Frutas y verduras</strong> — ajo, cebolla, tomate, papa, plátano, hoja verde de la semana</li>
            <li><strong>Carnes y huevo</strong> — pollo, carne molida, huevo, pescado si está en el menú de la semana</li>
            <li><strong>Lácteos</strong> — leche, queso, yogur, mantequilla</li>
            <li><strong>Despensa</strong> — arroz, frijoles, aceite, pasta, harina, café</li>
            <li><strong>Limpieza</strong> — jabón para platos, detergente, papel higiénico, esponjas</li>
          </ul>
          <p>
            El orden de las categorías importa más de lo que parece. Ordénalas igual que los pasillos de tu supermercado habitual, y la lista deja de ser solo un registro —empieza a ahorrarte de verdad las vueltas con el carrito por algo que olvidaste dos pasillos atrás.
          </p>

          {/* CASILLA */}
          <h2 id="casilla">Cómo agregar una casilla y marcar lo comprado</h2>

          <p>
            En Google Sheets: selecciona la columna "Comprado" y ve a <strong>Insertar &gt; Casilla de verificación</strong>. Cada celda de esa columna se convierte en un cuadrito que puedes marcar o desmarcar con un toque, también desde el celular.
          </p>
          <p>
            En Excel de escritorio: está en <strong>Programador &gt; Insertar &gt; Controles de formulario &gt; Casilla</strong>. Si la pestaña Programador no aparece en la cinta de opciones, actívala en Archivo &gt; Opciones &gt; Personalizar cinta de opciones. Es un paso extra que Google Sheets no pide, y por eso mucha gente prefiere armar ahí la lista de compras.
          </p>
          <p>
            Sin casilla, la opción más simple es escribir una "x" en la celda, o usar formato condicional para tachar la fila cuando la celda de al lado diga "sí" —funciona, pero exige un paso más de configuración antes de poder usarla.
          </p>

          {/* LÍMITES */}
          <h2 id="limites">Dónde la hoja de cálculo deja de ayudar</h2>

          <p>
            La hoja de cálculo organiza muy bien lo que ya sabes que necesitas comprar. El problema es averiguarlo primero —y justo ahí no ayuda para nada. No sabe que el ajo se acabó el martes. No recuerda que la semana pasada faltó salsa de tomate. No avisa que el arroz se está acabando antes de que abras la alacena y lo veas con tus propios ojos.
          </p>
          <p>
            Es la misma razón por la que una lista de papel arrugada en el bolsillo también falla: la herramienta registra bien, pero no reemplaza la memoria de quien tiene que recordar qué desapareció de la despensa durante toda la semana, no solo en el momento de escribir la lista.
          </p>
          <p>
            Compartirla es otro punto real de friction. Con papel, solo quien tiene la lista física sabe qué falta. Con una hoja de cálculo, dos personas editando al mismo tiempo sin la sincronización bien configurada es la receta perfecta para un producto duplicado o uno olvidado —cada persona recordando una parte distinta de la casa.
          </p>

          {/* ALTERNATIVA */}
          <h2 id="alternativa">Cuándo vale la pena cambiar de herramienta</h2>

          <p>
            Si la hoja de cálculo funciona bien en tu rutina —la actualizas sin fricción, la comparten sin conflictos y te acuerdas de abrirla antes de salir de casa— no hay motivo para cambiar. Una herramienta que funciona no necesita reemplazo.
          </p>
          <p>
            La señal real para cambiar suele ser otra: la lista llega terminada, pero siempre falta algo que estabas "seguro" de tener en casa. En ese caso el problema no es la hoja de cálculo, es que ninguna hoja sabe qué hay en tu despensa a menos que también lo escribas ahí —y entonces la herramienta se convierte en más trabajo manual, no en menos.
          </p>
          <p>
            Con <a href="/es/funcionalidades/despensa">Mise</a>, tu <a href="/es/funcionalidades/despensa">despensa</a> queda registrada y tu <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> se arma sola a partir de lo que realmente se acabó —sin reconstruir ninguna columna cada semana. Hacer las compras se volvió una hoja de cálculo. No debería ser así.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre la lista de compras en Excel</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿Se puede hacer una lista de compras en Excel gratis?</p>
              <p className="faq-a">
                Sí. Excel en su versión web es gratis con una cuenta de Microsoft, y Google Sheets es gratis con una cuenta de Google. Los dos cubren lo que necesita una lista de compras: columnas, suma automática y casillas, sin licencia pagada ni plantilla comprada.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Qué diferencia hay entre usar Excel o Google Sheets para la lista?</p>
              <p className="faq-a">
                Casi ninguna para una lista de compras. Google Sheets guarda todo automático en la nube y se abre directo en el navegador del celular, útil en el pasillo del súper. Excel tiene ventaja en fórmulas avanzadas que una lista simple no usa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cómo pongo una casilla de verificación en la lista de Excel?</p>
              <p className="faq-a">
                En Excel de escritorio: Programador &gt; Insertar &gt; Controles de formulario &gt; Casilla. En Google Sheets: Insertar &gt; Casilla de verificación, directo en el menú, sin activar ninguna pestaña extra antes.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Cómo organizo la lista por categoría en Excel?</p>
              <p className="faq-a">
                Crea una columna "categoría" (frutas y verduras, carnes, lácteos, limpieza, despensa) y usa Datos &gt; Ordenar por esa columna. Así agrupas los productos en el orden de los pasillos del súper, en vez del orden en que los recordaste.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Se puede compartir la hoja con otra persona de la casa?</p>
              <p className="faq-a">
                En Google Sheets sí, con el botón Compartir, con edición en tiempo real desde distintos dispositivos. En Excel solo funciona bien con OneDrive o SharePoint configurados; sin eso, cada persona termina con una copia desactualizada.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Por qué la hoja de cálculo deja de funcionar después de un tiempo?</p>
              <p className="faq-a">
                Porque organiza muy bien lo que ya sabes que necesitas, pero no sabe qué se acabó en la despensa. Cada semana se vuelve reconstruir la lista de memoria —justo donde la hoja, igual que el papel, empieza a fallar.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Vale la pena comprar una plantilla de lista de compras?</p>
              <p className="faq-a">
                Para una lista simple, no —la plantilla gratuita de este artículo ya cubre lo esencial. Una plantilla pagada solo suele valer la pena si promete automatización real, como armar la lista a partir de las comidas planeadas de la semana.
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
                Fundador de Mise. Tuvo tres hojas de cálculo distintas para la lista de compras, ninguna duró más de un mes.
                Construyó la app para resolver el problema que él mismo tenía en la cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>La hoja de cálculo organiza. La despensa recuerda.</h2>
            <p>
              Con Mise sabes qué tienes en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir al súper —y armas la{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sin reconstruir ninguna columna.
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
