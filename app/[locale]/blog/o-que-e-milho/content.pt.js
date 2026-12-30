import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Milho é fruta, verdura ou cereal? A resposta direta',
  description: 'Milho é fruto na botânica, vira verdura quando colhido verde e cereal quando seco e moído. Entenda a classificação, os nutrientes e como usar na cozinha.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-milho',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-milho',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-milho',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-milho',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-milho',
    },
  },
  openGraph: {
    title: 'Milho é fruta, verdura ou cereal? A resposta direta',
    description: 'Milho é fruto na botânica, vira verdura quando colhido verde e cereal quando seco e moído. Entenda a classificação, os nutrientes e como usar na cozinha.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-milho',
    images: [
      {
        url: 'https://images.pexels.com/photos/21287734/pexels-photo-21287734.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Espigas de milho amarelas frescas, ainda com palha, em close-up',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Milho é fruta, verdura ou cereal? A resposta direta',
    description: 'Milho é fruto na botânica, vira verdura quando colhido verde e cereal quando seco e moído. Entenda a classificação, os nutrientes e como usar na cozinha.',
    images: ['https://images.pexels.com/photos/21287734/pexels-photo-21287734.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Milho é fruta, verdura ou cereal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende de quem pergunta. Na botânica, cada grão é um fruto seco chamado cariopse. Na agricultura e no comércio, o milho entra na categoria de cereal, junto com trigo e arroz. Na cozinha, o milho verde fresco é tratado como verdura, e o grão seco e moído vira cereal na despensa.',
      },
    },
    {
      '@type': 'Question',
      name: 'Milho tem glúten?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Milho é naturalmente livre de glúten, assim como arroz e batata. O risco aparece em produtos processados que misturam milho com trigo ou são produzidos em linhas que também processam glúten — nesse caso, vale checar o rótulo antes de considerar seguro para quem tem doença celíaca.',
      },
    },
    {
      '@type': 'Question',
      name: 'Milho engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Uma espiga de milho verde cozida tem menos de 100 kcal — não é um alimento calórico por natureza. O que engorda é o excesso: pipoca afogada em manteiga, ou porção grande de fubá frito. Em quantidade normal, o milho entra numa dieta equilibrada sem problema, inclusive por causa da fibra.',
      },
    },
    {
      '@type': 'Question',
      name: 'Milho é carboidrato ou proteína?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'É majoritariamente carboidrato. Tem uma fração pequena porém real de proteína — cerca de 3g por 100g na versão verde cozida — mas não é uma fonte completa. Não substitui feijão, carne ou ovo quando o objetivo é proteína; entra no prato como acompanhamento energético.',
      },
    },
    {
      '@type': 'Question',
      name: 'Milho enlatado ou fresco: qual é melhor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O valor nutricional de base é parecido, mas o enlatado costuma levar bem mais sódio na conserva. O fresco, na espiga, chega com mais fibra intacta e sem conservante, só que dura pouco na geladeira. Na prática, nenhum dos dois está errado — a escolha é de conveniência e de quanto sódio cabe no seu dia.',
      },
    },
    {
      '@type': 'Question',
      name: 'Farinha de milho (fubá) engorda mais que o milho fresco?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Por peso, sim: o fubá cru tem cerca de 370 kcal por 100g, contra menos de 100 kcal no milho verde cozido, porque a secagem concentra tudo num volume menor. Mas ninguém come 100g de fubá cru — a porção real de polenta ou broa pronta dilui bastante essa diferença.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Milho é fruta, verdura ou cereal? A resposta direta',
  description: 'Milho é fruto na botânica, vira verdura quando colhido verde e cereal quando seco e moído. Entenda a classificação, os nutrientes e como usar na cozinha.',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-milho',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Milho', item: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-milho' },
  ],
}

export default function MilhoPt() {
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
            <li className="breadcrumb-current" aria-current="page">Milho</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-30">30 dez. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Fruta, verdura ou cereal: o que é o milho de verdade
          </h1>
          <p className="blog-desc">
            Você já comeu milho de quatro formas diferentes na mesma semana — na espiga, na lata, na pipoca e no fubá da broa — sem parar pra pensar que era sempre o mesmo grão. A resposta da classificação muda dependendo de quem pergunta, e nenhuma delas está errada.
          </p>

          <div className="answer-box">
            <p>
              <strong>Milho</strong> é, na botânica, um <strong>fruto</strong> seco chamado cariopse. Na agricultura e nas tabelas nutricionais, é tratado como <strong>cereal</strong>, ao lado de trigo e arroz.
              Já na cozinha, o milho verde fresco funciona como <strong>verdura</strong> — e só vira cereal de fato quando seca e vai pro moinho.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/21287734/pexels-photo-21287734.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Espigas de milho amarelas frescas, ainda com palha, em close-up"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Simão Moreira / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-e">O que é o milho</a></li>
              <li><a href="#fruta-verdura-cereal">Milho é fruta, verdura ou cereal</a></li>
              <li><a href="#gluten">Milho tem glúten</a></li>
              <li><a href="#nutrientes">Valor nutricional do milho</a></li>
              <li><a href="#engorda">Engorda? É carboidrato ou proteína</a></li>
              <li><a href="#enlatado-fresco">Milho enlatado ou fresco</a></li>
              <li><a href="#como-usar">Como usar na cozinha</a></li>
              <li><a href="#comprar-guardar">Como comprar e guardar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <h2 id="o-que-e">O que é o milho</h2>

          <p>
            Milho (<em>Zea mays</em>) é uma planta da família das gramíneas, domesticada há cerca de 9.000 anos por povos indígenas do México, a partir de uma planta selvagem chamada teosinto. Hoje é um dos três cereais mais cultivados do planeta, ao lado do trigo e do arroz.
          </p>
          <p>
            A espiga que você compra no mercado é a parte feminina da planta. Cada grão individual, preso numa fileira apertada em volta do sabugo, é tecnicamente uma semente — e é justamente essa semente que muda de categoria dependendo de quem está classificando.
          </p>
          <p>
            No Brasil, o milho aparece sob quase uma dezena de formas: na espiga, enlatado, em canjica, fubá, pipoca e amido. A maioria das pessoas nunca parou pra notar que todas vêm do mesmo grão.
          </p>

          {/* FRUTA, VERDURA OU CEREAL */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/37321079/pexels-photo-37321079.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Variedade colorida de vegetais frescos expostos em barraca de mercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Muhamad Guruh Budi Hartono / Pexels</p>
          </div>

          <h2 id="fruta-verdura-cereal" className="img-above">Milho é fruta, verdura ou cereal</h2>

          <p>
            A resposta muda conforme a régua que você usa. Na botânica, cada grão de milho é um fruto seco chamado cariopse — a casca (pericarpo) está colada à semente, sem polpa carnuda separando as duas. Isso classifica o milho como fruto, do mesmo jeito que o arroz e o trigo.
          </p>
          <p>
            Na agricultura e no comércio, o milho é tratado como cereal. Faz parte do grupo de grãos que, secos e moídos, viram farinha, fubá e ração animal — é essa a classificação que aparece em tabelas nutricionais e estatísticas de safra.
          </p>
          <p>
            Na cozinha, a régua muda de novo. O milho verde, colhido ainda macio e doce, entra na categoria de verdura — ao lado de ervilha e vagem, que também são frutos botânicos tratados como hortaliça no prato. O grão seco e moído é que vira cereal de fato, na despensa.
          </p>
          <p>
            Resposta direta: fruto na botânica, verdura quando fresco, cereal quando seco. As três estão certas — só dependem do contexto.
          </p>

          {/* GLÚTEN */}
          <h2 id="gluten">Milho tem glúten</h2>

          <p>
            Não. Milho é naturalmente livre de glúten, na mesma lista do <a href="/pt/blog/alimentos-sem-gluten">arroz e da batata</a>. O problema aparece em produtos processados que misturam milho com trigo — alguns cereais matinais e snacks fazem isso — ou em linhas de produção que também processam glúten.
          </p>
          <p>
            Se você cozinha celíaco em casa, confira o rótulo antes de assumir que todo derivado de milho é automaticamente seguro. O grão em si nunca foi o problema.
          </p>

          {/* VALOR NUTRICIONAL */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8963981/pexels-photo-8963981.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Tigela de cereais integrais multigrãos com leite, vista de perto"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: RDNE Stock project / Pexels</p>
          </div>

          <h2 id="nutrientes" className="img-above">Valor nutricional do milho</h2>

          <p>
            A composição do grão se divide em três camadas, cada uma com um papel diferente. O pericarpo, a casca externa, concentra a maior parte da fibra. O endosperma, que é a maior fatia do grão, é majoritariamente carboidrato. O embrião, a parte mais interna, guarda proteína, vitaminas e minerais.
          </p>

          <table className="cost-table">
            <thead>
              <tr>
                <th>Forma do milho (100g)</th>
                <th>Calorias</th>
                <th>Destaque</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Milho verde cozido</td>
                <td>~98 kcal</td>
                <td>3,2g proteína · 2,4g gordura</td>
              </tr>
              <tr>
                <td>Fubá de milho cru</td>
                <td>~370 kcal</td>
                <td>79,5g carboidrato · 3,9g fibra</td>
              </tr>
            </tbody>
          </table>

          <p>
            O grão também carrega vitaminas do complexo B (tiamina, niacina, folato), além de fósforo, potássio, zinco e vitamina E. O destaque menos falado são a luteína e a zeaxantina — carotenoides que parecem ajudar a proteger a retina contra degeneração macular com a idade.
          </p>

          {/* ENGORDA / CARBOIDRATO OU PROTEÍNA */}
          <h2 id="engorda">Milho engorda? É carboidrato ou proteína</h2>

          <p>
            Milho é majoritariamente carboidrato. Tem uma fração pequena porém real de proteína — cerca de 3g por 100g na versão verde cozida — mas não é fonte completa. Não substitui feijão, carne ou ovo nessa função; entra no prato como acompanhamento energético, não proteico.
          </p>
          <p>
            Engorda? Pergunta errada. A certa é quanto você come e com o quê. Uma espiga de milho verde cozida tem menos de 100 kcal. Um prato de pipoca afogada em manteiga já é outra conversa inteiramente diferente.
          </p>
          <p>
            Quem tem diabetes ou está de olho na balança deve controlar a porção, não cortar o alimento inteiro — a fibra do milho ajuda a segurar o pico de glicose que o carboidrato puro causaria sozinho.
          </p>

          {/* ENLATADO OU FRESCO */}
          <h2 id="enlatado-fresco">Milho enlatado ou fresco: qual é melhor</h2>

          <p>
            O valor nutricional de base é parecido entre os dois. A diferença real está no sódio: o enlatado costuma levar bastante sal na conserva, às vezes açúcar também — vale conferir o rótulo se isso importa pra você.
          </p>
          <p>
            O milho fresco, na espiga, chega com mais fibra intacta e sem conservante, mas dura poucos dias na geladeira antes de perder a doçura — o açúcar natural do grão vira amido conforme o tempo passa. Na prática, nenhum dos dois está errado. A escolha é de conveniência, tempo de preparo e quanto sódio cabe no seu dia.
          </p>

          {/* COMO USAR */}
          <h2 id="como-usar">Como usar o milho na cozinha</h2>

          <p>
            O mesmo grão vira coisas completamente diferentes dependendo de como você o processa. Vale ter mais de uma forma na despensa, porque cada uma resolve uma refeição distinta no seu <a href="/pt/funcionalidades/cardapio-semanal">cardápio semanal</a>.
          </p>

          <ul className="item-list">
            <li><strong>Na espiga:</strong> cozido ou grelhado, puro ou com manteiga e limão</li>
            <li><strong>Enlatado:</strong> salada, risoto, omelete rápida</li>
            <li><strong>Canjica:</strong> doce ou salgada, clássico de festa junina</li>
            <li><strong>Fubá:</strong> polenta, broa, base do <a href="/pt/blog/beneficios-do-cuscuz">cuscuz nordestino</a></li>
            <li><strong>Sêmola de milho:</strong> versão mais fina que o fubá, boa em polenta cremosa</li>
            <li><strong>Pipoca:</strong> grão inteiro estourado, lanche integral se feito sem excesso</li>
            <li><strong>Amido de milho:</strong> extraído do grão, serve pra engrossar molhos e recheios</li>
          </ul>

          {/* COMPRAR E GUARDAR */}
          <h2 id="comprar-guardar">Como comprar e guardar na despensa</h2>

          <p>
            Na espiga, procure palha verde e firme, sem manchas escuras, e grãos bem presos quando você aperta de leve com os dedos. Palha ressecada ou amarelada costuma indicar milho que já passou do ponto.
          </p>
          <p>
            Grãos secos como fubá, canjica e sêmola vão em pote fechado na <a href="/pt/funcionalidades/despensa">despensa</a>, longe de umidade. Fubá aberto dura cerca de 3-6 meses em temperatura ambiente antes de perder frescor; no freezer, estende bem mais do que isso.
          </p>
          <p>
            Milho fresco na espiga é o mais perecível da lista: coma em até 2-3 dias na geladeira, porque a doçura cai rápido conforme o amido avança sobre o açúcar natural do grão.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre o milho</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Milho é fruta, verdura ou cereal?</p>
              <p className="faq-a">
                Depende de quem pergunta. Na botânica, cada grão é um fruto seco chamado cariopse. Na agricultura e no comércio, o milho entra na categoria de cereal, junto com trigo e arroz. Na cozinha, o milho verde fresco é tratado como verdura, e o grão seco e moído vira cereal na despensa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Milho tem glúten?</p>
              <p className="faq-a">
                Não. Milho é naturalmente livre de glúten, assim como arroz e batata. O risco aparece em produtos processados que misturam milho com trigo ou são produzidos em linhas que também processam glúten — nesse caso, vale checar o rótulo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Milho engorda?</p>
              <p className="faq-a">
                Uma espiga de milho verde cozida tem menos de 100 kcal — não é um alimento calórico por natureza. O que engorda é o excesso: pipoca afogada em manteiga, ou porção grande de fubá frito. Em quantidade normal, entra numa dieta equilibrada sem problema.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Milho é carboidrato ou proteína?</p>
              <p className="faq-a">
                É majoritariamente carboidrato. Tem uma fração pequena porém real de proteína — cerca de 3g por 100g na versão verde cozida — mas não é fonte completa. Não substitui feijão, carne ou ovo quando o objetivo é proteína.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Milho enlatado ou fresco: qual é melhor?</p>
              <p className="faq-a">
                O valor nutricional de base é parecido, mas o enlatado costuma levar bem mais sódio na conserva. O fresco chega com mais fibra intacta e sem conservante, só que dura pouco na geladeira. Nenhum dos dois está errado — é questão de conveniência.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Farinha de milho (fubá) engorda mais que o milho fresco?</p>
              <p className="faq-a">
                Por peso, sim: o fubá cru tem cerca de 370 kcal por 100g, contra menos de 100 kcal no milho verde cozido, porque a secagem concentra tudo num volume menor. Mas ninguém come 100g de fubá cru — a porção real de polenta ou broa dilui bastante essa diferença.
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
            <h2>Fubá na despensa. Milho na geladeira. A lista sabe a diferença.</h2>
            <p>
              Com o Mise, você sabe o que tem na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir ao mercado — e monta a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sem comprar mais uma lata de milho que você já tinha.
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
