import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Alimentos alcalinos: lista completa e o que a ciência diz',
  description: 'Alimentos alcalinos aparecem em toda dieta da moda. Veja a lista completa por categoria, a diferença pros alimentos ácidos e o que a ciência realmente comprova.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/alimentos-alcalinos',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/alimentos-alcalinos',
      en: 'https://www.miseemcasa.com.br/en/blog/alimentos-alcalinos',
      es: 'https://www.miseemcasa.com.br/es/blog/alimentos-alcalinos',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/alimentos-alcalinos',
    },
  },
  openGraph: {
    title: 'Alimentos alcalinos: lista completa e o que a ciência diz',
    description: 'Alimentos alcalinos aparecem em toda dieta da moda. Veja a lista completa por categoria, a diferença pros alimentos ácidos e o que a ciência realmente comprova.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/alimentos-alcalinos',
    images: [
      {
        url: 'https://images.pexels.com/photos/10289306/pexels-photo-10289306.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Variedade colorida de vegetais frescos em feira — folhas, legumes e raízes alcalinas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alimentos alcalinos: lista completa e o que a ciência diz',
    description: 'Alimentos alcalinos aparecem em toda dieta da moda. Veja a lista completa por categoria, a diferença pros alimentos ácidos e o que a ciência realmente comprova.',
    images: ['https://images.pexels.com/photos/10289306/pexels-photo-10289306.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Alimentos alcalinos realmente mudam o pH do sangue?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. O pH do sangue fica travado entre 7,35 e 7,45 o tempo todo, regulado pelos pulmões e pelos rins — nenhuma comida muda isso, nem pra mais nem pra menos. O que a dieta pode alterar é o pH da urina, temporariamente, o que não tem relação direta com o pH do sangue nem com "desintoxicar" o corpo.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual é a diferença entre alimento ácido e alimento alcalino?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A classificação não vem do sabor do alimento, vem do resíduo mineral que ele deixa depois de metabolizado. Alimentos com mais potássio, magnésio e cálcio (a maioria das verduras e frutas) são chamados de alcalinos. Alimentos com mais fósforo e enxofre (carne, laticínio, grão refinado) são chamados de ácidos. Por isso o limão, que é ácido no copo, entra na lista dos alcalinos.',
      },
    },
    {
      '@type': 'Question',
      name: 'A dieta alcalina emagrece?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não existe mecanismo de pH que faça alguém emagrecer. O que costuma acontecer é outra coisa: quem adota a dieta alcalina corta refrigerante, embutido e comida ultraprocessada, e passa a comer mais verdura, fruta e grão integral. Esse déficit calórico e essa mudança de padrão alimentar é que emagrece — não o pH do prato.',
      },
    },
    {
      '@type': 'Question',
      name: 'Limão é ácido ou alcalino?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Os dois, dependendo do critério. No copo, o limão tem pH baixo, é ácido de verdade. Depois de digerido e metabolizado, o resíduo mineral que ele deixa no corpo é alcalino — rico em potássio e pobre em fósforo. Por isso aparece nas duas listas dependendo de qual pergunta você está fazendo.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quais são os alimentos mais alcalinos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No topo da lista costumam aparecer espinafre, couve, pepino, aipo, brócolis, melancia, limão e abacate. Todos têm em comum a mesma coisa: pouco processamento e bastante potássio e magnésio. Vegetais crus de folha verde-escura tendem a liderar qualquer versão dessa lista.',
      },
    },
    {
      '@type': 'Question',
      name: 'A dieta alcalina tem algum risco?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O risco principal não é o que você come, é o que você corta sem necessidade. Versões mais radicais da dieta eliminam carne, laticínio e grão por serem "ácidos", o que pode gerar falta de proteína, cálcio, ferro e vitamina B12 se não houver substituição planejada. Consultar um nutricionista antes de cortar grupos inteiros de alimento evita esse problema.',
      },
    },
    {
      '@type': 'Question',
      name: 'Preciso testar o pH da urina pra saber se estou "alcalino"?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não é necessário, e o número também não significa o que promete significar. O pH da urina varia ao longo do dia conforme a última refeição, hidratação e horário, sem relação direta com o pH do sangue ou com estar mais ou menos saudável. É um teste que existe, mas não mede o que as fitas de venda avulsa prometem.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Alimentos alcalinos: lista completa e o que a ciência diz',
  description: 'Alimentos alcalinos aparecem em toda dieta da moda. Veja a lista completa por categoria, a diferença pros alimentos ácidos e o que a ciência realmente comprova.',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/alimentos-alcalinos',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Alimentos alcalinos', item: 'https://www.miseemcasa.com.br/pt/blog/alimentos-alcalinos' },
  ],
}

export default function AlimentosAlcalinosPt() {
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

      <a href="#main-content" className="skip-link">Pular para o conteúdo</a>

      <SiteNav />

      <main id="main-content" className="blog-page">

        <nav className="breadcrumb" aria-label="Você está aqui">
          <ol className="breadcrumb-nav">
            <li><a href="/">Home</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li><a href="/pt/blog">Blog</a></li>
            <li aria-hidden="true" className="breadcrumb-sep">/</li>
            <li className="breadcrumb-current" aria-current="page">Alimentos alcalinos</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="__DATE_ISO__">__DATE_PT__</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">8 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Alimentos alcalinos: a lista completa (e o que muda de verdade)
          </h1>
          <p className="blog-desc">
            Toda dieta da moda dos últimos vinte anos passou por aqui. A promessa é sempre a mesma: comer "alcalino" equilibra o pH do corpo e resolve tudo, do peso à energia. A lista de alimentos por trás disso é real e é boa. A parte do pH é outra história.
          </p>

          <div className="answer-box">
            <p>
              <strong>Alimentos alcalinos</strong> são frutas, verduras, legumes e oleaginosas que, segundo a teoria da dieta alcalina, deixam um resíduo mineral menos ácido no corpo depois de digeridos.
              O pH do sangue não muda com dieta — ele é regulado pelos pulmões e pelos rins, ponto final.
              Mas a lista de alimentos alcalinos, na prática, é uma lista de comida de verdade: verdura, fruta, grão inteiro, pouco processamento.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/10289306/pexels-photo-10289306.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Frutas e vegetais frescos variados sobre mesa de madeira, vistos de cima"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Yelena / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-sao">O que são alimentos alcalinos</a></li>
              <li><a href="#ciencia">O que a ciência realmente diz</a></li>
              <li><a href="#verduras-frutas">Lista de verduras e frutas alcalinas</a></li>
              <li><a href="#outros-alcalinos">Grãos, oleaginosas e outros alcalinos</a></li>
              <li><a href="#acidos">Alimentos considerados ácidos</a></li>
              <li><a href="#como-incluir">Como incluir mais na rotina</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE SÃO */}
          <h2 id="o-que-sao">O que são alimentos alcalinos</h2>

          <p>
            A classificação vem da hipótese do resíduo ácido-alcalino. O índice mais usado pra estimar isso é o PRAL (carga ácida renal potencial, na sigla em inglês). Depois que um alimento é digerido e metabolizado, ele deixa para trás um resíduo mineral. Se esse resíduo é rico em potássio, magnésio e cálcio, o alimento entra na lista dos alcalinos. Se é rico em fósforo e enxofre, entra na lista dos ácidos.
          </p>
          <p>
            Verduras, frutas e a maior parte dos legumes caem no primeiro grupo. Carne, ovo, laticínio, grão refinado e açúcar caem no segundo. É por isso que o limão — ácido no copo, sem dúvida — aparece do lado alcalino da lista: o que importa não é o pH do alimento cru, é o resíduo que ele deixa depois.
          </p>
          <p>
            A dieta alcalina, popularizada nos anos 2000, parte de uma promessa maior: se o corpo fica mais "ácido" por causa da alimentação moderna, isso favoreceria inflamação, perda óssea e até doença. Comer alcalino corrigiria esse desequilíbrio. É uma teoria fácil de entender e difícil de comprovar — e é aí que a ciência entra.
          </p>

          {/* CIÊNCIA */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/36285423/pexels-photo-36285423.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Folhas verdes frescas de alface em close-up — vegetal de folha alcalino"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Victoria Bowers / Pexels</p>
          </div>

          <h2 id="ciencia" className="img-above">O que a ciência realmente diz</h2>

          <p>
            O pH do sangue humano fica entre 7,35 e 7,45. Sair muito dessa faixa, pra qualquer lado, é uma emergência médica — não uma consequência da última refeição. O sangue tem sistemas tampão, e pulmões e rins regulam esse equilíbrio o tempo todo, independente do que está no prato. Nenhum alimento, por mais alcalino que seja no papel, muda esse número.
          </p>
          <p>
            O que a dieta pode alterar é o pH da urina, e só temporariamente. Isso mede o que o rim está descartando naquele momento, não o estado geral do corpo. Uma fita de teste de urina alcalina não significa que você "desintoxicou" nada — significa que você comeu verdura no almoço.
          </p>
          <p>
            A relação com osteoporose, um dos argumentos mais repetidos a favor da dieta, também não se sustenta em revisões maiores. A ideia era que o corpo "roubaria" cálcio dos ossos pra neutralizar ácido da dieta. Estudos mais recentes não confirmam esse mecanismo como causa relevante de perda óssea.
          </p>
          <p>
            Isso não quer dizer que a lista de alimentos alcalinos seja inútil. Ela é, coincidentemente, quase idêntica a qualquer recomendação nutricional séria: mais verdura, mais fruta, menos ultraprocessado. Quem troca refrigerante e salgadinho por brócolis e abacate sente diferença — só que não é o pH que está fazendo esse trabalho.
          </p>

          {/* LISTA VERDURAS E FRUTAS */}
          <h2 id="verduras-frutas">Lista de verduras e frutas alcalinas</h2>

          <p>
            Aqui está a lista prática, sem a promessa de que ela vai mudar seu pH sanguíneo. É a parte que vale a pena levar da dieta alcalina: comida de verdade, sem processamento, rica em potássio e magnésio.
          </p>

          <h3>Verduras e folhas</h3>
          <ul className="item-list">
            <li><strong>Espinafre</strong> cru ou levemente refogado</li>
            <li><strong>Couve</strong>, crua em suco ou refogada</li>
            <li><strong>Rúcula</strong> e agrião</li>
            <li><strong>Alface</strong>, qualquer variedade</li>
            <li><strong>Brócolis</strong> e couve-flor</li>
            <li><strong>Pepino</strong> e aipo</li>
          </ul>

          <h3>Legumes, raízes e frutas</h3>
          <ul className="item-list">
            <li><strong>Cenoura</strong> e beterraba</li>
            <li><strong>Abobrinha</strong></li>
            <li><strong>Alho</strong> e gengibre</li>
            <li><strong>Limão</strong>, apesar de ácido no copo</li>
            <li><strong>Melancia</strong> e mamão</li>
            <li><strong>Abacate</strong></li>
          </ul>

          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/30740199/pexels-photo-30740199.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Arranjo colorido de frutas tropicais frescas — banana, maçã, abacaxi e cítricos"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Th2city Santana / Pexels</p>
          </div>

          <h2 id="outros-alcalinos" className="img-above">Grãos, oleaginosas e outros alcalinos</h2>

          <p>
            Fora da seção de hortifruti, a lista fica mais curta. A maioria dos grãos e proteínas é classificada como neutra ou ácida — mas alguns nomes específicos aparecem do lado alcalino:
          </p>
          <ul className="item-list">
            <li><strong>Amêndoas</strong>, muito citadas como alcalinas, embora algumas tabelas as coloquem do lado ácido</li>
            <li><strong>Quinoa</strong>, entre os poucos grãos considerados neutros a alcalinos</li>
            <li><strong>Lentilha</strong> aparece em algumas listas, mas pelo cálculo PRAL tende ao lado ácido</li>
            <li><strong>Azeite de oliva</strong>, usado como gordura de base nas versões da dieta</li>
          </ul>
          <p>
            Vale um parêntese: diferentes fontes divergem bastante nessa parte da lista, porque o método de cálculo do resíduo ácido-alcalino não é padronizado entre pesquisadores. Na dúvida, a regra prática de "mais perto da natureza, mais alcalino" resolve a maioria dos casos.
          </p>

          {/* ÁCIDOS */}
          <h2 id="acidos">Alimentos considerados ácidos</h2>

          <p>
            Do outro lado da lista ficam os alimentos ricos em fósforo, enxofre e proteína animal. Não significa que devam ser cortados — significa apenas que entram na coluna oposta da tabela.
          </p>
          <ul className="item-list">
            <li><strong>Carnes</strong> vermelha e branca</li>
            <li><strong>Ovo</strong></li>
            <li><strong>Laticínios</strong>, como leite e queijo</li>
            <li><strong>Grãos refinados</strong>, como arroz branco e farinha branca</li>
            <li><strong>Açúcar refinado</strong> e doces</li>
            <li><strong>Café</strong> e álcool, nas listas populares da dieta (as tabelas divergem)</li>
          </ul>
          <p>
            Uma dieta que elimina esse grupo inteiro sem substituição planejada corre risco real de faltar proteína, ferro, cálcio e vitamina B12. O ponto não é abolir esses alimentos — é equilibrar o prato com mais verdura e fruta ao redor deles.
          </p>

          {/* COMO INCLUIR */}
          <h2 id="como-incluir">Como incluir mais alimentos alcalinos na rotina</h2>

          <p>
            Esquecer que tem espinafre na geladeira até ele murchar é o destino mais comum de qualquer verdura comprada com boa intenção. O problema raramente é falta de vontade — é falta de visibilidade do que já tem em casa.
          </p>
          <p>
            Três ajustes práticos resolvem a maior parte do caminho: primeiro, metade do prato em verdura ou legume, cru ou cozido, em toda refeição principal — sem precisar contar caloria nem decorar tabela de pH. Segundo, trocar uma refeição ultraprocessada por semana por uma com grão inteiro e vegetal fresco. Terceiro, manter sempre uma opção de verdura de folha e uma fruta ácida-mas-alcalina, tipo limão, à mão na despensa — assim ela entra na receita antes de estragar.
          </p>
          <p>
            É exatamente esse terceiro ponto que costuma travar. Com a <a href="/pt/funcionalidades/despensa">despensa</a> organizada e visível, fica mais fácil lembrar do que tem antes de ir ao mercado comprar mais do mesmo. E quando o <a href="/pt/funcionalidades/cardapio-semanal">cardápio da semana</a> já inclui os vegetais certos, a <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sai pronta — sem depender de lembrar na hora.
          </p>
          <p>
            Se a ideia é organizar isso por categoria antes de sair de casa, vale conferir também o guia de <a href="/pt/blog/lista-de-compras-saudavel">lista de compras saudável</a> — separa verdura, proteína e grão de um jeito que sobra menos item esquecido no fundo da sacola.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre alimentos alcalinos</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Alimentos alcalinos realmente mudam o pH do sangue?</p>
              <p className="faq-a">
                Não. O pH do sangue fica travado entre 7,35 e 7,45, regulado pelos pulmões e rins. Nenhuma comida muda isso. O que pode mudar, temporariamente, é o pH da urina — sem relação com "desintoxicar" o corpo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual é a diferença entre alimento ácido e alimento alcalino?</p>
              <p className="faq-a">
                A classificação vem do resíduo mineral deixado depois da digestão, não do sabor. Mais potássio, magnésio e cálcio: alcalino. Mais fósforo e enxofre: ácido. Por isso o limão, ácido no copo, entra do lado alcalino.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">A dieta alcalina emagrece?</p>
              <p className="faq-a">
                Não existe mecanismo de pH que emagreça. Quem segue a dieta costuma cortar ultraprocessado e comer mais verdura e fruta — é essa mudança, não o pH do prato, que gera o resultado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Limão é ácido ou alcalino?</p>
              <p className="faq-a">
                Os dois. No copo, tem pH baixo e é ácido de verdade. Depois de metabolizado, o resíduo mineral que deixa no corpo é alcalino, rico em potássio.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Quais são os alimentos mais alcalinos?</p>
              <p className="faq-a">
                Espinafre, couve, pepino, aipo, brócolis, melancia, limão e abacate lideram a maioria das listas. Todos têm em comum pouco processamento e bastante potássio e magnésio.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">A dieta alcalina tem algum risco?</p>
              <p className="faq-a">
                O risco está em cortar grupos inteiros — carne, laticínio, grão — sem substituição planejada, o que pode faltar proteína, cálcio e vitamina B12. Vale consultar um nutricionista antes de eliminar categorias de alimento.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Preciso testar o pH da urina pra saber se estou "alcalino"?</p>
              <p className="faq-a">
                Não é necessário. O pH da urina varia ao longo do dia conforme a última refeição e a hidratação, sem relação direta com estar mais ou menos saudável.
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
                Fundador do Mise. Faz mercado toda semana e ainda esquece ingrediente às vezes.
                Construiu o app pra resolver a dor que ele mesmo tinha na cozinha.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>Verdura na despensa. Cardápio pronto. Lista sem esforço.</h2>
            <p>
              Com o Mise, você sabe o que tem na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir ao mercado — e monta a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sem esquecer o que acabou.
            </p>
            <div className="actions">
              <a
                href="https://listinha-puce.vercel.app"
                className="btn btn-primary btn-lg"
                target="_blank"
                rel="noopener"
              >
                Comece grátis
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          <a href="#top" className="back-to-top" aria-label="Voltar ao topo">Voltar ao topo ↑</a>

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
          <p className="footer-copy">© 2026 Mise. Feito com cuidado no Brasil.</p>
          <a href="/pt/blog" className="footer-link">Blog</a>
          <a href="/pt/funcionalidades" className="footer-link">Funcionalidades</a>
        </div>
      </footer>
    </>
  )
}
