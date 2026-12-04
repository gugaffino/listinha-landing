import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'Lista de compras em Excel: modelo grátis pra copiar',
  description: 'Lista de compras em Excel com colunas prontas pra copiar, como organizar por categoria e checkbox — e o momento em que a planilha dá mais trabalho do que ajuda.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-excel',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-excel',
      en: 'https://www.miseemcasa.com.br/en/blog/lista-de-compras-excel',
      es: 'https://www.miseemcasa.com.br/es/blog/lista-de-compras-excel',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-excel',
    },
  },
  openGraph: {
    title: 'Lista de compras em Excel: modelo grátis pra copiar',
    description: 'Lista de compras em Excel com colunas prontas pra copiar, como organizar por categoria e checkbox — e o momento em que a planilha dá mais trabalho do que ajuda.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-excel',
    images: [
      {
        url: 'https://images.pexels.com/photos/5191391/pexels-photo-5191391.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Mãos escrevendo em bloco de notas uma lista de compras antes de ir ao mercado',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lista de compras em Excel: modelo grátis pra copiar',
    description: 'Lista de compras em Excel com colunas prontas pra copiar, como organizar por categoria e checkbox — e o momento em que a planilha dá mais trabalho do que ajuda.',
    images: ['https://images.pexels.com/photos/5191391/pexels-photo-5191391.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Dá pra fazer lista de compras no Excel de graça?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. O Excel do Microsoft 365 web é gratuito com conta Microsoft, e o Google Sheets é gratuito com conta Google — os dois fazem o que uma lista de compras precisa: colunas, soma automática e checkbox. Não precisa comprar licença nem baixar modelo pago pra isso.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre fazer no Excel e no Google Sheets?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pra lista de compras, praticamente nenhuma. O Google Sheets tem a vantagem de salvar automático na nuvem e abrir direto no navegador do celular, sem instalar nada — o que importa quando você está no corredor do mercado sem o notebook. O Excel ganha em recursos avançados de fórmula, que uma lista de compras simples não usa.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como colocar checkbox na lista de compras do Excel?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Selecione a coluna onde quer o checkbox, vá em Inserir > Controles de Formulário > Caixa de Seleção (no Excel desktop) ou use Inserir > Caixas de seleção no Google Sheets. Cada clique marca ou desmarca o item. É mais rápido de configurar no Google Sheets, que já tem a opção pronta no menu.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como organizar a lista de compras por categoria no Excel?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Crie uma coluna "categoria" (hortifruti, carnes, laticínios, limpeza, despensa) e use a função Ordenar e Filtrar pra agrupar os itens. Isso faz a lista seguir a ordem dos corredores do mercado, em vez da ordem em que você foi lembrando dos itens — o que economiza voltas no carrinho.',
      },
    },
    {
      '@type': 'Question',
      name: 'Dá pra compartilhar a planilha de lista de compras com outra pessoa da casa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No Google Sheets sim, com o botão Compartilhar — as duas pessoas editam a mesma lista em tempo real, mesmo em dispositivos diferentes. No Excel, só funciona bem com OneDrive ou SharePoint configurados; sem isso, cada pessoa acaba com uma cópia desatualizada no próprio computador.',
      },
    },
    {
      '@type': 'Question',
      name: 'Por que a planilha de lista de compras para de funcionar depois de um tempo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Porque ela não sabe o que já tem em casa. Toda semana você reconstrói a lista do zero ou edita a mesma aba lembrando de cabeça o que falta — e é exatamente nesse ponto, de memória, que a lista em papel ou planilha falha. Ela organiza bem o que você já sabe que precisa, mas não avisa o que acabou.',
      },
    },
    {
      '@type': 'Question',
      name: 'Vale a pena comprar um modelo de lista de compras pronto?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pra uma lista simples, não — o modelo deste artigo já cobre o essencial sem custo. Modelos pagos costumam valer a pena só quando prometem automação real, como gerar a lista a partir de receitas da semana. Se é esse o problema, vale considerar um app feito pra isso em vez de uma planilha mais complexa.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Lista de compras em Excel: modelo grátis pra copiar',
  description: 'Lista de compras em Excel com colunas prontas pra copiar, como organizar por categoria e checkbox — e o momento em que a planilha dá mais trabalho do que ajuda.',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-excel',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'Lista de compras em Excel', item: 'https://www.miseemcasa.com.br/pt/blog/lista-de-compras-excel' },
  ],
}

export default function ListaExcelPt() {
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
            <li className="breadcrumb-current" aria-current="page">Lista de compras em Excel</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="2026-12-04">4 dez. 2026</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">6 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Lista de compras no Excel: o modelo e o ponto em que ele para de ajudar
          </h1>
          <p className="blog-desc">
            Toda casa já teve uma planilha de mercado em algum momento. Funciona bem nas primeiras semanas, até alguém esquecer de atualizar uma célula e a lista virar um arquivo desatualizado no computador de outra pessoa. Aqui está o modelo pronto pra copiar — e o momento exato em que vale trocar de ferramenta.
          </p>

          <div className="answer-box">
            <p>
              Pra fazer uma <strong>lista de compras no Excel</strong>, crie quatro colunas — item, quantidade, categoria e um checkbox de "comprado" — e agrupe por categoria na ordem dos corredores do mercado.
              O modelo deste artigo é gratuito e pode ser copiado direto pro Google Sheets ou pro Excel.
              A limitação real não é a planilha: é que ela não sabe o que já tem na sua despensa.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/5191391/pexels-photo-5191391.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Mãos escrevendo em bloco de notas uma lista de compras antes de ir ao mercado"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: cottonbro studio / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#por-que-excel">Por que gente ainda usa Excel pra lista de compras</a></li>
              <li><a href="#como-montar">Como montar a planilha em 4 colunas</a></li>
              <li><a href="#modelo">Modelo pronto pra copiar, por categoria</a></li>
              <li><a href="#checkbox">Como adicionar checkbox e marcar item comprado</a></li>
              <li><a href="#limites">Onde a planilha para de ajudar</a></li>
              <li><a href="#alternativa">Quando vale trocar de ferramenta</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* POR QUE EXCEL */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/8845104/pexels-photo-8845104.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Mulher anotando itens em caderno na bancada da cozinha antes de sair pro mercado"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Yaroslav Shuraev / Pexels</p>
          </div>

          <h2 id="por-que-excel" className="img-above">Por que gente ainda usa Excel pra lista de compras</h2>

          <p>
            Antes de qualquer app de lista, a planilha já resolvia o problema básico: colocar o que falta em algum lugar antes de sair de casa. Ela é gratuita, já está instalada ou disponível em qualquer conta Google, e não exige aprender nada novo — todo mundo que já usou Excel no trabalho sabe criar uma coluna e somar um total.
          </p>
          <p>
            Tem também a vantagem de ser flexível de um jeito que nenhum app padronizado é. Quer uma coluna de preço pra comparar dois mercados? Cria. Quer separar por quem vai comprar o quê? Cria outra coluna. A planilha não impõe estrutura — o que é bom até o momento em que ela exige manutenção demais pra algo que devia ser rápido.
          </p>
          <p>
            O problema raramente aparece na primeira semana. Aparece na quarta ou quinta, quando a aba que era "Lista de compras" já tem duas versões — uma no notebook de alguém, outra no celular — e nenhuma das duas está completamente certa.
          </p>

          {/* COMO MONTAR */}
          <h2 id="como-montar">Como montar a planilha em 4 colunas</h2>

          <p>
            A estrutura mais simples que funciona pra qualquer família tem quatro colunas. Mais do que isso tende a virar trabalho de preencher em vez de ferramenta de economizar tempo.
          </p>
          <ul className="item-list">
            <li><strong>Item</strong> — o nome do produto, sem abreviação que só você entende</li>
            <li><strong>Quantidade</strong> — "2" ou "1kg", o que fizer sentido pro item</li>
            <li><strong>Categoria</strong> — hortifruti, carnes, laticínios, limpeza, despensa</li>
            <li><strong>Comprado</strong> — checkbox ou coluna com "x" pra marcar</li>
          </ul>
          <p>
            Pra criar: abra uma planilha nova no Google Sheets ou Excel, escreva os quatro títulos na primeira linha e selecione a linha toda pra deixar em negrito — isso sozinho já evita confundir cabeçalho com item de lista depois de rolar a tela. Depois, use <strong>Dados &gt; Ordenar intervalo</strong> (Google Sheets) ou <strong>Dados &gt; Ordenar</strong> (Excel) pela coluna de categoria, pra agrupar os itens.
          </p>
          <p>
            Uma coluna extra de preço é opcional, mas útil se você costuma comparar dois mercados ou acompanhar quanto está gastando por mês. Nesse caso, adicione uma quinta coluna e uma linha de soma no final com a fórmula <strong>=SOMA()</strong> apontando pra ela.
          </p>

          {/* MODELO */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Carrinho de compras em corredor de supermercado — hora de usar a lista pronta"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Christian Naccarato / Pexels</p>
          </div>

          <h2 id="modelo" className="img-above">Modelo pronto pra copiar, por categoria</h2>

          <p>
            Copie os itens abaixo direto pra sua planilha, nas quatro colunas da seção anterior, e apague o que não usa. É a base que cobre a maioria das casas — ajuste quantidade e frequência pro seu perfil.
          </p>
          <ul className="item-list">
            <li><strong>Hortifruti</strong> — alho, cebola, tomate, batata, banana, folha verde da semana</li>
            <li><strong>Carnes e ovos</strong> — frango, carne moída, ovos, peixe (se consumir na semana)</li>
            <li><strong>Laticínios</strong> — leite, queijo, iogurte, manteiga</li>
            <li><strong>Despensa</strong> — arroz, feijão, óleo, macarrão, farinha, café</li>
            <li><strong>Limpeza</strong> — detergente, sabão em pó, papel higiênico, esponja</li>
          </ul>
          <p>
            A ordem das categorias importa mais do que parece. Organize na mesma sequência dos corredores do seu mercado de costume, e a lista para de ser só um registro — ela passa a economizar voltas de carrinho de verdade.
          </p>

          {/* CHECKBOX */}
          <h2 id="checkbox">Como adicionar checkbox e marcar item comprado</h2>

          <p>
            No Google Sheets: selecione a coluna "Comprado", vá em <strong>Inserir &gt; Caixa de seleção</strong>. Cada célula da coluna ganha um quadradinho clicável — marca ou desmarca com um toque, inclusive no celular.
          </p>
          <p>
            No Excel desktop: a opção fica em <strong>Desenvolvedor &gt; Inserir &gt; Controles de Formulário &gt; Caixa de Seleção</strong>. Se a guia Desenvolvedor não aparecer na barra superior, ative em Arquivo &gt; Opções &gt; Personalizar Faixa de Opções. É um passo extra que o Google Sheets não exige, e é por isso que muita gente prefere montar a lista de compras ali.
          </p>
          <p>
            Sem checkbox, o jeito mais simples é digitar um "x" na célula ou aplicar formatação condicional pra riscar a linha do item quando a célula ao lado marcar "sim" — funciona, mas dá mais um passo de configuração antes de usar.
          </p>

          {/* LIMITES */}
          <h2 id="limites">Onde a planilha para de ajudar</h2>

          <p>
            A planilha organiza muito bem o que você já sabe que precisa comprar. O problema é descobrir isso — e é aí que ela não ajuda nada. Ela não sabe que o alho acabou terça-feira. Não lembra que a semana passada faltou molho de tomate. Não avisa quando o arroz está acabando antes de você abrir o armário e ver.
          </p>
          <p>
            É o mesmo motivo pelo qual a lista em papel amassado no bolso também falha: a ferramenta registra bem, mas não substitui a memória de quem precisa lembrar o que sumiu da despensa durante a semana inteira, não só no momento de escrever a lista.
          </p>
          <p>
            Compartilhamento é outro ponto de atrito real. No papel, só quem está com a lista física vê o que falta. Na planilha, duas pessoas editando ao mesmo tempo sem o arquivo sincronizado corretamente é receita pronta pra item duplicado ou esquecido — cada um lembrando de uma parte diferente da casa.
          </p>

          {/* ALTERNATIVA */}
          <h2 id="alternativa">Quando vale trocar de ferramenta</h2>

          <p>
            Se a planilha resolve sua rotina — você atualiza sem fricção, compartilha sem conflito, e lembra de abrir o arquivo antes de sair de casa — não tem motivo pra trocar. Ferramenta que funciona não precisa de solução nova.
          </p>
          <p>
            O sinal pra trocar costuma ser outro: a lista chega pronta, mas sempre falta alguma coisa que "você tinha certeza" que tinha em casa. Nesse caso o problema não é a planilha, é que nenhuma planilha sabe o que está na sua despensa sem você digitar isso também — e aí a ferramenta vira mais trabalho manual, não menos.
          </p>
          <p>
            Com o <a href="/pt/funcionalidades/despensa">Mise</a>, a <a href="/pt/funcionalidades/despensa">despensa</a> fica registrada e a <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> se monta a partir do que realmente acabou — sem recriar coluna nenhuma toda semana. Comprar mercado virou planilha. Não devia.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre lista de compras no Excel</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Dá pra fazer lista de compras no Excel de graça?</p>
              <p className="faq-a">
                Sim. O Excel do Microsoft 365 web é gratuito com conta Microsoft, e o Google Sheets é gratuito com conta Google. Os dois cobrem o que uma lista de compras precisa: colunas, soma automática e checkbox, sem licença paga nem modelo comprado.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual a diferença entre fazer no Excel e no Google Sheets?</p>
              <p className="faq-a">
                Pra lista de compras, quase nenhuma. O Google Sheets salva automático na nuvem e abre direto no navegador do celular, sem instalar nada — útil no corredor do mercado. O Excel ganha em fórmulas avançadas, que uma lista simples não usa.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como colocar checkbox na lista de compras do Excel?</p>
              <p className="faq-a">
                No Excel desktop: Desenvolvedor &gt; Inserir &gt; Controles de Formulário &gt; Caixa de Seleção. No Google Sheets: Inserir &gt; Caixa de seleção, direto no menu, sem precisar ativar nenhuma guia extra antes.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como organizar a lista de compras por categoria no Excel?</p>
              <p className="faq-a">
                Crie uma coluna "categoria" (hortifruti, carnes, laticínios, limpeza, despensa) e use Dados &gt; Ordenar pela coluna de categoria. Isso agrupa os itens na ordem dos corredores do mercado, em vez da ordem em que você foi lembrando deles.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Dá pra compartilhar a planilha com outra pessoa da casa?</p>
              <p className="faq-a">
                No Google Sheets, sim — pelo botão Compartilhar, com edição em tempo real nos dois dispositivos. No Excel, só funciona bem com OneDrive ou SharePoint configurados; sem isso, cada pessoa acaba com uma cópia desatualizada.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Por que a planilha de lista de compras para de funcionar depois de um tempo?</p>
              <p className="faq-a">
                Porque ela organiza bem o que você já sabe que precisa, mas não sabe o que acabou na despensa. Toda semana vira reconstruir a lista de memória — e é exatamente nesse ponto que a planilha, assim como o papel, começa a falhar.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Vale a pena comprar um modelo de lista de compras pronto?</p>
              <p className="faq-a">
                Pra uma lista simples, não — o modelo deste artigo já cobre o essencial sem custo. Modelo pago só costuma valer quando promete automação real, como montar a lista a partir das receitas da semana.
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
                Fundador do Mise. Já teve três planilhas de lista de compras diferentes, nenhuma usada por mais de um mês.
                Construiu o app pra resolver a dor que ele mesmo tinha na cozinha.
              </p>
            </div>
          </div>

          <div className="blog-cta reveal">
            <h2>A planilha organiza. A despensa lembra.</h2>
            <p>
              Com o Mise, você sabe o que tem na <a href="/pt/funcionalidades/despensa">despensa</a> antes de ir ao mercado — e monta a{' '}
              <a href="/pt/funcionalidades/lista-de-compras">lista de compras</a> sem recriar coluna nenhuma.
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
