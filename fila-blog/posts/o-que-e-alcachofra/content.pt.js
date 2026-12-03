import RevealObserver from '../../../../components/RevealObserver'
import { BrandIcon } from '../../../../components/Icon'
import SiteNav from '../../../../components/SiteNav'

export const metadata = {
  title: 'O que é alcachofra: benefícios, como preparar e guardar',
  description: 'Alcachofra é a flor comestível que vira coração, conserva e chá. Saiba o que é, para que serve a cinarina, como preparar sem errar e onde comprar no Brasil.',
  alternates: {
    canonical: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-alcachofra',
    languages: {
      pt: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-alcachofra',
      en: 'https://www.miseemcasa.com.br/en/blog/o-que-e-alcachofra',
      es: 'https://www.miseemcasa.com.br/es/blog/o-que-e-alcachofra',
      'x-default': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-alcachofra',
    },
  },
  openGraph: {
    title: 'O que é alcachofra: benefícios, como preparar e guardar',
    description: 'Alcachofra é a flor comestível que vira coração, conserva e chá. Saiba o que é, para que serve a cinarina, como preparar sem errar e onde comprar no Brasil.',
    type: 'article',
    url: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-alcachofra',
    images: [
      {
        url: 'https://images.pexels.com/photos/7511806/pexels-photo-7511806.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
        width: 1200,
        height: 630,
        alt: 'Alcachofras frescas empilhadas em bandeja de feira — legume verde com folhas pontudas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'O que é alcachofra: benefícios, como preparar e guardar',
    description: 'Alcachofra é a flor comestível que vira coração, conserva e chá. Saiba o que é, para que serve a cinarina, como preparar sem errar e onde comprar no Brasil.',
    images: ['https://images.pexels.com/photos/7511806/pexels-photo-7511806.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630'],
  },
}

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Alcachofra é fruta, verdura ou legume?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nenhuma das três, tecnicamente. Alcachofra é o botão floral de uma planta da família dos cardos, colhido antes de abrir. Na cozinha e no mercado ela entra na categoria de legume ou hortaliça, junto com brócolis e couve-flor — que também são inflorescências comestíveis. Botanicamente, é flor. No açougue mental de todo mundo, é legume.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que é o coração de alcachofra?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'É a base carnuda do botão floral, a parte mais macia e sem fibra. Fica por baixo das folhas externas e acima do choke — a penugem fibrosa que precisa ser raspada antes de comer. O coração é o que vem pronto nas conservas de vidro ou lata, já limpo. É também a parte mais cara e mais procurada da alcachofra.',
      },
    },
    {
      '@type': 'Question',
      name: 'Dá pra comer alcachofra crua?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Dá, mas é incomum. Fatiada bem fina, em carpaccio ou salada, com limão e azeite, a alcachofra crua tem textura firme e sabor mais herbáceo. O problema é que ela oxida rápido — escurece em minutos assim que cortada, então precisa de limão na hora. Cozida, o sabor fica mais suave e a textura mais macia, por isso é a forma mais comum de preparo.',
      },
    },
    {
      '@type': 'Question',
      name: 'Chá de alcachofra emagrece?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não existe evidência de que o chá de alcachofra emagreça por conta própria. O que a cinarina faz é estimular a produção de bile, o que ajuda na digestão de gordura — efeito diferente de queimar caloria. O chá pode entrar numa rotina de alimentação equilibrada como apoio digestivo, mas sozinho não derrete gordura nem substitui déficit calórico.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre alcachofra e alcachofra-de-jerusalém?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'São plantas completamente diferentes que só dividem o nome popular. A alcachofra-de-jerusalém (também chamada topinambo ou tupinambo) é um tubérculo parecido com gengibre, da família do girassol — não tem nada de flor, folha ou coração. O sabor lembra batata e alcachofra ao mesmo tempo, mas a planta e a forma de uso são diferentes.',
      },
    },
    {
      '@type': 'Question',
      name: 'Alcachofra engorda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Alcachofra cozida tem cerca de 50 kcal por 100g, é rica em fibra e praticamente livre de gordura. O que engorda é o acompanhamento — manteiga derretida, maionese ou molhos pesados que costumam vir junto. A alcachofra em si é um dos legumes mais leves que existem.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como saber se a alcachofra está fresca no mercado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Aperte as folhas: alcachofra fresca range um pouco e as folhas ficam bem fechadas, sem abrir sozinhas. O peso importa — deve parecer pesada para o tamanho, sinal de que está hidratada por dentro. Folhas murchas, abertas ou com pontas marrons indicam alcachofra velha, que vai cozinhar seca e sem sabor.',
      },
    },
  ],
}

export const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'O que é alcachofra: benefícios, como preparar e guardar',
  description: 'Alcachofra é a flor comestível que vira coração, conserva e chá. Saiba o que é, para que serve a cinarina, como preparar sem errar e onde comprar no Brasil.',
  image: 'https://images.pexels.com/photos/7511806/pexels-photo-7511806.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630',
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
    '@id': 'https://www.miseemcasa.com.br/pt/blog/o-que-e-alcachofra',
  },
}

export const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.miseemcasa.com.br' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.miseemcasa.com.br/pt/blog' },
    { '@type': 'ListItem', position: 3, name: 'O que é alcachofra', item: 'https://www.miseemcasa.com.br/pt/blog/o-que-e-alcachofra' },
  ],
}

export default function AlcachofraPt() {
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
            <li className="breadcrumb-current" aria-current="page">O que é alcachofra</li>
          </ol>
        </nav>

        <div className="blog-header reveal">
          <div className="blog-meta">
            <span className="blog-meta-author">Gus</span>
            <span className="blog-meta-sep">·</span>
            <time className="blog-date" dateTime="__DATE_ISO__">__DATE_PT__</time>
            <span className="blog-meta-sep">·</span>
            <span className="blog-read">7 min de leitura</span>
            <span className="blog-meta-sep">·</span>
            <a href="/pt/blog" className="blog-meta-link">Blog</a>
          </div>

          <h1 className="blog-h1">
            Alcachofra: o que é, o coração, e por que ela dá tanto trabalho
          </h1>
          <p className="blog-desc">
            Ninguém compra alcachofra por acidente. Ela aparece na feira com cara de planta alienígena, ocupa espaço na panela por quase uma hora e no fim você come uma fração do que comprou. Mesmo assim, tem gente que jura por ela. Aqui está o porquê — e como preparar sem se arrepender no meio do processo.
          </p>

          <div className="answer-box">
            <p>
              <strong>Alcachofra</strong> (<em>Cynara cardunculus</em> var. <em>scolymus</em>) é o botão floral comestível de uma planta da família dos cardos, originária do Mediterrâneo, colhido antes que a flor abra.
              Seu composto mais estudado é a <strong>cinarina</strong>, associada a estímulo da produção de bile e ação sobre o fígado.
              A parte mais macia e procurada é o <strong>coração</strong> — a base carnuda escondida sob as folhas e o choke fibroso.
            </p>
          </div>

          <img
            src="https://images.pexels.com/photos/7511806/pexels-photo-7511806.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
            alt="Alcachofras frescas empilhadas em bandeja de feira — legume verde com folhas pontudas"
            className="blog-hero-img"
            width="1200"
            height="630"
            loading="eager"
          />
          <p className="blog-img-credit">Foto: Polina Kovaleva / Pexels</p>
        </div>

        <article className="prose">

          <nav className="toc" aria-label="Índice do artigo">
            <p className="toc-title">Neste artigo</p>
            <ol className="toc-list">
              <li><a href="#o-que-e">O que é alcachofra</a></li>
              <li><a href="#fruta-ou-legume">Alcachofra é fruta, legume ou flor</a></li>
              <li><a href="#cinarina">O que é a cinarina</a></li>
              <li><a href="#beneficios">Benefícios com evidência</a></li>
              <li><a href="#como-preparar">Como preparar e comer</a></li>
              <li><a href="#conserva">Alcachofra em conserva vale a pena</a></li>
              <li><a href="#comprar-guardar">Como comprar e guardar</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ol>
          </nav>

          {/* O QUE É */}
          <h2 id="o-que-e">O que é alcachofra</h2>

          <p>
            Alcachofra (<em>Cynara cardunculus</em> var. <em>scolymus</em>) é uma planta perene da família dos cardos (<em>Asteraceae</em>), nativa da região do Mediterrâneo. A parte comestível é a inflorescência — o botão de flor colhido antes de abrir, ainda fechado e compacto. Se deixada na planta, essa mesma estrutura vira uma flor roxa enorme, parecida com um cardo gigante. Ninguém come a flor aberta.
          </p>
          <p>
            No Brasil, a maior parte da produção vem do interior de São Paulo, principalmente de Piedade, conhecida como a capital nacional da alcachofra, com clima ameno que favorece o cultivo. Fora dali, ela aparece principalmente em feiras maiores e supermercados de bairros com forte tradição italiana, já que faz parte da cozinha mediterrânea clássica.
          </p>
          <p>
            O sabor é vegetal, levemente amargo, com um travo doce quase imperceptível — algumas pessoas descrevem como parecido com aspargo ou palmito. A textura muda bastante entre as partes: as folhas externas são fibrosas e você só come a base raspando com os dentes, enquanto o coração é macio como batata cozida.
          </p>
          <p>
            No mercado brasileiro, ela aparece em três formas: fresca inteira (mais trabalhosa, sabor mais completo), em conserva — coração já limpo em vidro ou lata — e, com menos frequência, como chá de folhas secas vendido em ervanarias.
          </p>

          {/* FRUTA OU LEGUME */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/3647046/pexels-photo-3647046.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Duas alcachofras verdes inteiras sobre prato cinza — botões florais prontos para cozinhar"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Andie / Pexels</p>
          </div>

          <h2 id="fruta-ou-legume" className="img-above">Alcachofra é fruta, legume ou flor</h2>

          <p>
            Nenhuma das três respostas está totalmente certa, e é por isso que a pergunta aparece tanto. Botanicamente, alcachofra é uma flor — mais especificamente, o botão de uma inflorescência antes de abrir. Não é fruta, porque fruta vem do desenvolvimento de um ovário fertilizado depois da flor, e a alcachofra é colhida antes disso acontecer.
          </p>
          <p>
            Na prática culinária e no supermercado, ela entra na gôndola de legumes e hortaliças, junto com brócolis e couve-flor — que também são, tecnicamente, inflorescências comestíveis. Ninguém pede "flores" na feira. A classificação de mercado segue o uso na cozinha, não a botânica.
          </p>
          <p>
            Regra prática: se a pergunta é científica, alcachofra é flor. Se a pergunta é "em que corredor do mercado eu encontro", é legume. As duas respostas convivem sem problema.
          </p>

          {/* CINARINA */}
          <h2 id="cinarina">O que é a cinarina</h2>

          <p>
            Cinarina é o principal composto bioativo da alcachofra, presente principalmente nas folhas externas e no caule. É um composto fenólico que contribui para o sabor levemente amargo do legume.
          </p>
          <p>
            O efeito mais estudado da cinarina é sobre a produção de bile no fígado. Ela estimula a secreção biliar, o que ajuda na digestão de gorduras e é a base do uso tradicional da alcachofra — e do seu chá — como apoio digestivo depois de refeições pesadas.
          </p>
          <p>
            Curiosidade sensorial: a cinarina também é responsável por um efeito conhecido como "água doce" — depois de comer alcachofra, muita gente sente um gosto adocicado ao beber água em seguida. A explicação mais aceita é que compostos da alcachofra inibem por um momento os receptores de sabor doce; quando a água lava a língua, eles voltam a responder e ela parece adocicada. Não é imaginação.
          </p>
          <p>
            A concentração de cinarina é maior nas folhas externas — que a maioria das pessoas descarta — do que no coração, que é a parte mais consumida. Isso significa que quem come só o coração está perdendo boa parte do composto ativo, ainda que ganhe em praticidade.
          </p>

          {/* BENEFÍCIOS */}
          <div className="h2-img-block">
            <img
              src="https://images.pexels.com/photos/6215483/pexels-photo-6215483.jpeg?auto=compress&cs=tinysrgb&w=760&h=380"
              alt="Alcachofra cortada ao meio sobre mesa, mostrando as camadas internas de folhas e o choke"
              className="blog-inline-img"
              width="760"
              height="380"
              loading="lazy"
            />
            <p className="blog-img-credit">Foto: Eva Bronzini / Pexels</p>
          </div>

          <h2 id="beneficios" className="img-above">Benefícios com evidência</h2>

          <p>
            A lista de benefícios que circula por aí costuma exagerar. Aqui ficam os que têm base em estudo publicado, com a ressalva de que boa parte da pesquisa usa extrato concentrado de folha, não a quantidade que se come numa refeição normal.
          </p>
          <p>
            <strong>Digestão e fígado.</strong> É o uso mais tradicional e o mais estudado. A cinarina estimula produção de bile, o que ajuda a digerir gordura e é associado a alívio de sintomas de indigestão, como estufamento e desconforto após refeição pesada. Extratos de alcachofra são vendidos como suplemento hepático em vários países com base nesse mecanismo. Quem tem problema no fígado ou nas vias biliares, pedra na vesícula ou alergia a plantas da família das margaridas deve falar com um médico antes de usar chá ou extrato.
          </p>
          <p>
            <strong>Colesterol.</strong> Alguns estudos clínicos associam extrato de folha de alcachofra a redução modesta de colesterol total e LDL. O efeito é real, mas pequeno — não substitui tratamento nem dieta quando o colesterol está alto de verdade.
          </p>
          <p>
            <strong>Fibra e saciedade.</strong> Aqui o benefício não depende de extrato nenhum — é só comer a alcachofra mesmo. Uma unidade cozida entrega cerca de 5-7g de fibra, mais do que a maioria dos legumes comuns. Isso ajuda no trânsito intestinal e prolonga a saciedade depois da refeição.
          </p>
          <p>
            A ressalva honesta: os estudos com resultado mais forte usam extrato padronizado em cápsula, em dose bem maior do que qualquer alcachofra inteira entrega. Comer o legume é bom pela fibra, pelos micronutrientes e pelo efeito digestivo leve — não é tratamento pra colesterol alto nem substitui remédio.
          </p>

          {/* COMO PREPARAR */}
          <h2 id="como-preparar">Como preparar e comer alcachofra fresca</h2>

          <p>
            O primeiro contato com alcachofra inteira costuma gerar a pergunta "e agora, como eu como isso?". O processo tem etapas, mas nenhuma é difícil — só exige um pouco de paciência.
          </p>
          <p>
            <strong>Limpeza.</strong> Corte cerca de 2cm do topo com uma faca, remova as folhas mais duras da base e apare as pontas espinhosas das folhas restantes com tesoura. Corte o talo, deixando uns 2-3cm — ele também é comestível depois de descascado. Esfregue limão em todos os cortes: a alcachofra oxida e escurece rápido.
          </p>
          <p>
            <strong>Cozimento.</strong> Cozinhe inteira, de cabeça para baixo, em água fervente com sal e limão, por 25-40 minutos dependendo do tamanho — está pronta quando uma folha externa solta fácil ao puxar. Também dá pra fazer no vapor ou na pressão, o que corta o tempo pela metade.
          </p>
          <p>
            <strong>Como comer.</strong> Puxe as folhas uma a uma, mergulhe a base em manteiga derretida, azeite com limão ou maionese, e raspe com os dentes — só a parte macia da base sai, o resto da folha é descartado. Depois das folhas, chega o choke: a penugem fibrosa no centro, que não se come. Raspe com uma colher até expor o coração, que aí sim se come inteiro, de garfo e faca.
          </p>
          <p>
            Regra de expectativa: de uma alcachofra inteira, você come uma fração pequena — a base das folhas e o coração. O resto vira descarte. É por isso que ela costuma ser prato de entrada ou acompanhamento, raramente prato principal sozinha.
          </p>

          {/* CONSERVA */}
          <h2 id="conserva">Alcachofra em conserva vale a pena</h2>

          <p>
            Para quem quer o sabor sem o trabalho, a conserva resolve. São corações de alcachofra já limpos, cozidos e conservados em salmoura, azeite ou vinagrete, vendidos em vidro ou lata no corredor de enlatados do supermercado.
          </p>
          <p>
            A vantagem é clara: zero preparo, uso direto em salada, pizza, massa, torta ou como aperitivo com um fio de azeite. A desvantagem é o sabor mais suave e a textura levemente diferente — a conserva perde parte do amargor característico e ganha o sabor do líquido de conservação.
          </p>
          <p>
            Para o dia a dia, a conserva é a opção mais prática e a mais comum nas cozinhas brasileiras — a alcachofra fresca costuma ficar reservada para ocasiões em que vale o tempo extra de preparo. Depois de aberto o vidro, guarde o coração na geladeira, imerso no próprio líquido, e consuma em até 4-5 dias.
          </p>

          {/* COMPRAR E GUARDAR */}
          <h2 id="comprar-guardar">Como comprar e guardar alcachofra</h2>

          <p>
            Alcachofra fresca costuma custar entre R$ 6-12 por unidade em feiras e supermercados, variando por tamanho e época — no Brasil a safra costuma ir de julho a novembro, quando o preço cai e a qualidade sobe. Fora de safra, fica mais cara e menos comum nas gôndolas.
          </p>
          <p>
            Na hora de escolher, aperte levemente as folhas: devem estar bem fechadas e fazer um leve ruído, quase um range. O peso importa mais que o tamanho — prefira a que parece pesada para o volume, sinal de que está hidratada por dentro. Folhas abertas, murchas ou com pontas escurecidas indicam alcachofra que já perdeu frescor.
          </p>
          <p>
            Como guardar: na geladeira, sem lavar, dentro de saco plástico perfurado ou envolta em pano úmido, na gaveta de vegetais. Dura cerca de 5-7 dias assim. Não lave antes de guardar — a umidade acelera o apodrecimento. Na <a href="/pt/funcionalidades/despensa">despensa</a>, ela não entra: alcachofra fresca é item de geladeira, não de prateleira seca.
          </p>
          <p>
            Já a conserva em vidro fechado dura meses fora da geladeira, como qualquer enlatado — só precisa gelar depois de aberta. É a versão que sobra mais tempo esperando na despensa sem estragar.
          </p>

          {/* FAQ */}
          <h2 id="faq">Perguntas frequentes sobre alcachofra</h2>
          <ul className="faq-list">
            <li className="faq-item">
              <p className="faq-q">Alcachofra é fruta, verdura ou legume?</p>
              <p className="faq-a">
                Nenhuma das três, tecnicamente. É o botão floral de uma planta da família dos cardos, colhido antes de abrir. No mercado e na cozinha, entra como legume — junto com brócolis e couve-flor, que também são inflorescências comestíveis.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">O que é o coração de alcachofra?</p>
              <p className="faq-a">
                É a base carnuda do botão floral, a parte mais macia e sem fibra, escondida sob as folhas e acima do choke fibroso. É o que vem pronto nas conservas — e também a parte mais procurada e mais cara.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Dá pra comer alcachofra crua?</p>
              <p className="faq-a">
                Dá, fatiada bem fina em carpaccio ou salada com limão e azeite, mas é incomum. Ela oxida e escurece rápido depois de cortada, precisando de limão na hora. Cozida, o sabor fica mais suave e é a forma mais comum de preparo.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Chá de alcachofra emagrece?</p>
              <p className="faq-a">
                Não existe evidência de que emagreça sozinho. A cinarina estimula produção de bile, ajudando na digestão de gordura — efeito diferente de queimar caloria. Pode apoiar uma rotina equilibrada, mas não substitui déficit calórico.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Qual a diferença entre alcachofra e alcachofra-de-jerusalém?</p>
              <p className="faq-a">
                São plantas diferentes que só dividem o nome popular. A alcachofra-de-jerusalém (topinambo) é um tubérculo da família do girassol, e o que se come é a raiz engrossada, sem botão de flor nem coração — sabor entre batata e alcachofra, mas planta e uso completamente distintos.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Alcachofra engorda?</p>
              <p className="faq-a">
                Não. Alcachofra cozida tem cerca de 50 kcal por 100g, rica em fibra e quase sem gordura. O que engorda é o acompanhamento — manteiga, maionese ou molho pesado que costuma vir junto.
              </p>
            </li>
            <li className="faq-item">
              <p className="faq-q">Como saber se a alcachofra está fresca no mercado?</p>
              <p className="faq-a">
                Aperte as folhas: devem estar bem fechadas e range um pouco. O peso importa — deve parecer pesada para o tamanho. Folhas murchas, abertas ou com pontas marrons indicam alcachofra velha.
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
            <h2>Alcachofra na lista. Coração no prato. Sem esquecer o limão.</h2>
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
