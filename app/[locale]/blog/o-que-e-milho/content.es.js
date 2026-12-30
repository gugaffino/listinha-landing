import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: '¿El maíz es fruta, verdura o cereal? La respuesta directa',
  description: 'El maíz es una fruta según la botánica, se trata como verdura cuando está fresco y como cereal cuando se seca y se muele. La clasificación real, sus nutrientes y cómo usarlo.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/es/blog/o-que-e-milho',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-milho',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-milho',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-milho',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-milho',
    },
  },
  openGraph: {
    title: '¿El maíz es fruta, verdura o cereal? La respuesta directa',
    description: 'El maíz es una fruta según la botánica, se trata como verdura cuando está fresco y como cereal cuando se seca y se muele. La clasificación real, sus nutrientes y cómo usarlo.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/es/blog/o-que-e-milho',
    images: [
      {
        url: 'https://images.pexels.com/photos/21287734/pexels-photo-21287734.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Mazorcas de maíz amarillo fresco, todavía con su hoja, en primer plano',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '¿El maíz es fruta, verdura o cereal? La respuesta directa',
    description: 'El maíz es una fruta según la botánica, se trata como verdura cuando está fresco y como cereal cuando se seca y se muele. La clasificación real, sus nutrientes y cómo usarlo.',
    images: ['https://images.pexels.com/photos/21287734/pexels-photo-21287734.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿El maíz es fruta, verdura o cereal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende de quién pregunte. En botánica, cada grano es una fruta seca llamada cariopsis. En agricultura y en las tablas nutricionales, el maíz entra en la categoría de cereal, junto con el trigo y el arroz. En la cocina, el maíz fresco se trata como verdura, y el grano seco y molido es el que se convierte en cereal de despensa.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El maíz tiene gluten?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. El maíz es naturalmente libre de gluten, igual que el arroz y la papa. El riesgo aparece en productos procesados que mezclan maíz con trigo, o que se producen en líneas que también procesan gluten —en ese caso, conviene revisar la etiqueta antes de darlo por seguro para alguien con enfermedad celíaca.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El maíz engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Una mazorca de maíz hervido tiene menos de 100 kcal —no es un alimento calórico por naturaleza. Lo que engorda es el exceso: palomitas ahogadas en mantequilla, o una porción grande de arepa frita. En una cantidad normal, el maíz entra en una alimentación equilibrada sin problema, en parte gracias a su fibra.',
      },
    },
    {
      '@type': 'Question',
      name: '¿El maíz es carbohidrato o proteína?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Es mayormente carbohidrato. Tiene una fracción pequeña pero real de proteína —unos 3g por cada 100g en la versión hervida— pero no es una fuente completa. No sustituye al frijol, la carne o el huevo cuando el objetivo es proteína; entra en el plato como acompañante energético.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Es mejor el maíz enlatado o el fresco?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El valor nutricional base es parecido, pero el enlatado suele llevar mucho más sodio por la salmuera. El fresco, en mazorca, conserva más fibra intacta y no lleva conservantes, aunque dura poco en el refrigerador. Ninguno de los dos está mal —la elección es de conveniencia y de cuánto sodio te conviene ese día.',
      },
    },
    {
      '@type': 'Question',
      name: '¿La harina de maíz engorda más que el maíz fresco?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Por peso, sí: la harina de maíz cruda tiene unas 370 kcal por cada 100g, frente a menos de 100 kcal en el maíz hervido, porque el secado concentra todo en menos volumen. Pero nadie come 100g de harina cruda —la porción real de una arepa o un pan de maíz ya cocido diluye bastante esa diferencia.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: '¿El maíz es fruta, verdura o cereal? La respuesta directa',
  description: 'El maíz es una fruta según la botánica, se trata como verdura cuando está fresco y como cereal cuando se seca y se muele. La clasificación real, sus nutrientes y cómo usarlo.',
  image: 'https://images.pexels.com/photos/21287734/pexels-photo-21287734.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
  datePublished: '2026-12-30',
  dateModified: '2026-12-30',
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
    '@id': 'https://www.miseemcasa.com.br/es/blog/o-que-e-milho',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/es/blog' },
    { '@type': 'ListItem', position: 3, name: 'Maíz', item: 'https://www.miseemcasa.com.br/es/blog/o-que-e-milho' },
  ],
}

export default function MaizEs() {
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
            <li className="breadcrumb-current" aria-current="page">Maíz</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-30">30 dic. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de lectura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/es/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Fruta, verdura o cereal: qué es el maíz en realidad
          </h1>
          <p className="blog-desc">
            Seguro comiste maíz de cuatro formas distintas en la misma semana —en mazorca, enlatado, en palomitas y en una arepa— sin pararte a pensar que era siempre la misma planta. La respuesta de la clasificación cambia según quién pregunte, y ninguna versión está equivocada.
          </p>

          <div className="answer-box">
            <p>
              <strong>El maíz</strong> es, según la botánica, una <strong>fruta</strong> seca llamada cariopsis. En la agricultura y en las etiquetas nutricionales, se trata como <strong>cereal</strong>, junto al trigo y al arroz.
              En la cocina, el maíz fresco funciona como <strong>verdura</strong> —y solo se convierte en cereal de despensa cuando se seca y se muele.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/21287734/pexels-photo-21287734.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Mazorcas de maíz amarillo fresco, todavía con su hoja, en primer plano"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Simão Moreira / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice del artículo">
            <p className="toc-title">En este artículo</p>
            <ol className="toc-list">
              <li><a href="#que-es">Qué es el maíz</a></li>
              <li><a href="#fruta-verdura-cereal">¿Fruta, verdura o cereal?</a></li>
              <li><a href="#gluten">¿El maíz tiene gluten?</a></li>
              <li><a href="#nutrientes">Valor nutricional del maíz</a></li>
              <li><a href="#engorda">¿Engorda? ¿Es carbohidrato o proteína?</a></li>
              <li><a href="#enlatado-fresco">Maíz enlatado o fresco</a></li>
              <li><a href="#como-usar">Cómo usarlo en la cocina</a></li>
              <li><a href="#comprar-guardar">Cómo comprarlo y guardarlo</a></li>
              <li><a href="#faq">Preguntas frecuentes</a></li>
            </ol>
          </nav>

          {/* QUÉ ES */}
          <h2 id="que-es">Qué es el maíz</h2>

          <p>
            El maíz (<em>Zea mays</em>) es una planta de la familia de las gramíneas, domesticada hace unos 9.000 años por pueblos indígenas de lo que hoy es México, a partir de una planta silvestre llamada teosinte. Hoy es uno de los tres cereales más cultivados del planeta, junto al trigo y al arroz.
          </p>
          <p>
            La mazorca que compras en el mercado es la parte femenina de la planta. Cada grano, apretado en una hilera alrededor del olote, es técnicamente una semilla —y es justo esa semilla la que cambia de categoría según quién la esté clasificando.
          </p>
          <p>
            En Latinoamérica, el maíz aparece bajo casi una decena de formas: en mazorca, enlatado, en harina (masa, harina precocida), en palomitas y en almidón. La mayoría de la gente nunca se detiene a notar que todas vienen de la misma planta.
          </p>

          {/* FRUTA, VERDURA O CEREAL */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Variedad colorida de verduras frescas expuestas en un puesto de mercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Muhamad Guruh Budi Hartono / Pexels</p>
          </div>

          <h2 id="fruta-verdura-cereal" className="img-above">¿Fruta, verdura o cereal?</h2>

          <p>
            La respuesta cambia según la regla que uses. En botánica, cada grano de maíz es una fruta seca llamada cariopsis —la cáscara (pericarpio) está pegada a la semilla, sin pulpa carnosa que las separe. Eso clasifica al maíz como fruta, igual que el arroz y el trigo.
          </p>
          <p>
            En la agricultura y en el comercio, el maíz se trata como cereal. Forma parte del grupo de granos que, secos y molidos, se convierten en harina, masa y alimento para animales —esa es la clasificación que aparece en las tablas nutricionales y en las estadísticas de cosecha.
          </p>
          <p>
            En la cocina, la regla cambia otra vez. El maíz fresco, cosechado todavía suave y dulce, entra en la categoría de verdura —junto a la arveja y la vainita, que también son frutas botánicas tratadas como verdura en el plato. El grano seco y molido es el que de verdad se convierte en cereal, en la despensa.
          </p>
          <p>
            Respuesta directa: fruta en la botánica, verdura cuando está fresco, cereal cuando está seco. Las tres son correctas —solo dependen del contexto.
          </p>

          {/* GLUTEN */}
          <h2 id="gluten">¿El maíz tiene gluten?</h2>

          <p>
            No. El maíz es naturalmente libre de gluten, en la misma categoría que el arroz y la papa. El problema aparece en productos procesados que mezclan maíz con trigo —algunos cereales de desayuno y snacks lo hacen— o que se producen en líneas que también procesan gluten.
          </p>
          <p>
            Si cocinas para alguien celíaco, revisa la etiqueta antes de asumir que todo derivado de maíz es automáticamente seguro. El grano en sí nunca fue el problema.
          </p>

          {/* VALOR NUTRICIONAL */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8963981/pexels-photo-8963981.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Tazón de cereal integral multigrano con leche, en primer plano"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: RDNE Stock project / Pexels</p>
          </div>

          <h2 id="nutrientes" className="img-above">Valor nutricional del maíz</h2>

          <p>
            El grano se divide en tres capas, cada una con una función nutricional distinta. El pericarpio, la cáscara exterior, concentra la mayor parte de la fibra. El endospermo, la porción más grande del grano, es mayormente carbohidrato. El germen, la parte más interna, guarda la proteína, las vitaminas y los minerales.
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Forma del maíz (100g)</th>
                <th>Calorías</th>
                <th>Lo que destaca</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Maíz hervido</td>
                <td>~98 kcal</td>
                <td>3,2g proteína · 2,4g grasa</td>
              </tr>
              <tr>
                <td>Harina de maíz cruda</td>
                <td>~370 kcal</td>
                <td>79,5g carbohidrato · 3,9g fibra</td>
              </tr>
            </tbody>
          </table>

          <p>
            El grano también aporta vitaminas del complejo B (tiamina, niacina, folato), además de fósforo, potasio, zinc y vitamina E. Lo menos comentado son la luteína y la zeaxantina —carotenoides que parecen ayudar a proteger la retina frente a la degeneración macular con la edad.
          </p>

          {/* ENGORDA / CARBOHIDRATO O PROTEÍNA */}
          <h2 id="engorda">¿Engorda? ¿Es carbohidrato o proteína?</h2>

          <p>
            El maíz es mayormente carbohidrato. Tiene una fracción pequeña pero real de proteína —unos 3g por cada 100g en la versión hervida— pero no es una fuente completa. No sustituye al frijol, la carne o el huevo en esa función; entra en el plato como acompañante energético, no proteico.
          </p>
          <p>
            ¿Engorda? Pregunta equivocada. La correcta es cuánto comes y con qué lo acompañas. Una mazorca de maíz hervido tiene menos de 100 kcal. Un plato de palomitas ahogadas en mantequilla es otra conversación completamente distinta.
          </p>
          <p>
            Quien tiene diabetes o cuida el peso debería controlar la porción, no eliminar el alimento por completo —la fibra del maíz ayuda a frenar el pico de glucosa que el carbohidrato solo causaría por su cuenta.
          </p>

          {/* ENLATADO O FRESCO */}
          <h2 id="enlatado-fresco">Maíz enlatado o fresco</h2>

          <p>
            El valor nutricional base es parecido entre los dos. La diferencia real está en el sodio: el enlatado suele llevar bastante sal en la salmuera, a veces azúcar también —vale la pena revisar la etiqueta si eso te importa.
          </p>
          <p>
            El maíz fresco, en mazorca, llega con más fibra intacta y sin conservantes, pero dura pocos días en el refrigerador antes de perder su dulzura —el azúcar natural del grano se convierte en almidón con el paso del tiempo. En la práctica, ninguna opción está mal. La elección es de conveniencia, tiempo de preparación y cuánto sodio te conviene ese día.
          </p>

          {/* CÓMO USAR */}
          <h2 id="como-usar">Cómo usar el maíz en la cocina</h2>

          <p>
            La misma planta se convierte en cosas completamente distintas según cómo se procese. Vale la pena tener más de una forma en la despensa, porque cada una resuelve una comida distinta dentro de tu <a href="/es/funcionalidades/cardapio-semanal">menú semanal</a>.
          </p>

          <ul className="item-list">
            <li><strong>En mazorca:</strong> hervido o a la parrilla, solo o con mantequilla y limón</li>
            <li><strong>Enlatado:</strong> ensaladas, arroz frito, una tortilla rápida</li>
            <li><strong>Harina precocida o masa:</strong> arepas, tortillas, tamales</li>
            <li><strong>Harina de maíz fina:</strong> polenta, pan de maíz, base de algunas sopas</li>
            <li><strong>Cuscús de maíz brasileño:</strong> la misma <a href="/es/blog/beneficios-do-cuscuz">harina molida cocida al vapor</a>, no horneada</li>
            <li><strong>Palomitas:</strong> el grano entero reventado, un snack integral si no abusas de la mantequilla</li>
            <li><strong>Almidón de maíz (maicena):</strong> extraído del grano, sirve para espesar salsas y rellenos</li>
          </ul>

          {/* COMPRAR Y GUARDAR */}
          <h2 id="comprar-guardar">Cómo comprar y guardar el maíz</h2>

          <p>
            En mazorca, busca hojas verdes y firmes, sin manchas oscuras, y granos bien apretados cuando presionas con los dedos. Las hojas secas o amarillentas suelen indicar un maíz que ya pasó su mejor punto.
          </p>
          <p>
            Las formas secas como la harina, la masa y el almidón van en un recipiente cerrado en la <a href="/es/funcionalidades/despensa">despensa</a>, lejos de la humedad. La harina de maíz abierta dura entre 3 y 6 meses a temperatura ambiente antes de perder frescura; en el congelador, dura bastante más.
          </p>
          <p>
            El maíz fresco en mazorca es el más perecedero de la lista: cómelo dentro de 2 a 3 días en el refrigerador, porque su dulzura baja rápido conforme el almidón avanza sobre el azúcar natural del grano.
          </p>

          {/* FAQ */}
          <h2 id="faq">Preguntas frecuentes sobre el maíz</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">¿El maíz es fruta, verdura o cereal?</p>
              <p className="faq-a">
                Depende de quién pregunte. En botánica, cada grano es una fruta seca llamada cariopsis. En agricultura y en las tablas nutricionales, el maíz entra en la categoría de cereal, junto con el trigo y el arroz. En la cocina, el maíz fresco se trata como verdura, y el grano seco y molido es el que se convierte en cereal.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El maíz tiene gluten?</p>
              <p className="faq-a">
                No. El maíz es naturalmente libre de gluten, igual que el arroz y la papa. El riesgo aparece en productos procesados que mezclan maíz con trigo o que se producen en líneas que también procesan gluten —conviene revisar la etiqueta.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El maíz engorda?</p>
              <p className="faq-a">
                Una mazorca de maíz hervido tiene menos de 100 kcal —no es un alimento calórico por naturaleza. Lo que engorda es el exceso: palomitas ahogadas en mantequilla, o una porción grande de algo frito con maíz. En cantidad normal, entra en una alimentación equilibrada sin problema.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿El maíz es carbohidrato o proteína?</p>
              <p className="faq-a">
                Es mayormente carbohidrato. Tiene una fracción pequeña pero real de proteína —unos 3g por cada 100g en la versión hervida— pero no es una fuente completa. No sustituye al frijol, la carne o el huevo cuando el objetivo es proteína.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿Es mejor el maíz enlatado o el fresco?</p>
              <p className="faq-a">
                El valor nutricional base es parecido, pero el enlatado suele llevar mucho más sodio por la salmuera. El fresco conserva más fibra intacta y no lleva conservantes, aunque dura poco en el refrigerador. Ninguno está mal —es cuestión de conveniencia.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">¿La harina de maíz engorda más que el maíz fresco?</p>
              <p className="faq-a">
                Por peso, sí: la harina cruda tiene unas 370 kcal por cada 100g, frente a menos de 100 kcal en el maíz hervido, porque el secado concentra todo en menos volumen. Pero nadie come 100g de harina cruda —la porción real de una arepa o un pan ya cocido diluye bastante esa diferencia.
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
                Fundador de Mise. Hace las compras cada semana y todavía se le olvida algún ingrediente.
                Construyó la app para resolver el problema que él mismo tenía en la cocina.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Harina de maíz en la despensa. Mazorca en el refrigerador. La lista sabe cuál es cuál.</h2>
            <p>
              Con Mise sabes qué tienes en la <a href="/es/funcionalidades/despensa">despensa</a> antes de ir al súper —y armas la{' '}
              <a href="/es/funcionalidades/lista-de-compras">lista de compras</a> sin comprar otra lata de maíz que ya tenías.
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
