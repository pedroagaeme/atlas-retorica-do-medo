// Figma: “Atlas da retórica do medo”, page 2.0.
import n36Participantes36a166Icon from '../../assets/icons/36-participantes-36a166.svg';
import inscritos137f40Icon from '../../assets/icons/inscritos-137f40.svg';
import s from './Mobile.module.css';

/** Figma layer “Gráfico · ESTUDO COM ELETROENCEFALOGRAFIA · NEUROSCIENCE, 2018” (411:718) */
function GraficoEstudoComEletroencefalografiaNeur() {
  return (
    <div className={s.graficoEstudoComEletroencefalografiaNeur} data-anim="reveal">
      <p className={s.text12}>
        ESTUDO COM ELETROENCEFALOGRAFIA · NEUROSCIENCE, 2018
      </p>
      <div className={s.amostra}>
        <div className={s.n36Participantes}>
          <img className={s.image} src={n36Participantes36a166Icon} alt="" />
        </div>
        <div className={s.numero} data-anim="item">
          <p className={s.text13}>
            36
          </p>
          <p className={s.text14}>
            participantes expostos à mesma narrativa com estilos de edição diferentes
          </p>
        </div>
      </div>
      <div className={s.box11} />
      <p className={s.text15}>
        MONTAGEM MAIS RÁPIDA E CAÓTICA
      </p>
      <div className={s.efeito1} data-anim="item">
        <div className={s.rotulo} data-layer="rotulo">
          <p className={s.text16}>
            Abrangência da atenção
          </p>
          <p className={s.text17}>
            MAIOR
          </p>
        </div>
        <div className={s.trilho} data-layer="trilho">
          <div className={s.valor} data-anim="grow" />
        </div>
      </div>
      <div className={s.efeito2} data-anim="item">
        <div className={s.rotulo} data-layer="rotulo">
          <p className={s.text16}>
            Processamento consciente
          </p>
          <p className={s.text18}>
            MENOR
          </p>
        </div>
        <div className={s.trilho} data-layer="trilho">
          <div className={s.valor2} data-anim="grow" />
        </div>
      </div>
      <p className={s.text19}>
        Comparação qualitativa, sem escala.
      </p>
      <p className={s.text19}>
        Fonte: Andreu-Sánchez et al., Neuroscience (2018)
      </p>
    </div>
  );
}

/** Figma layer “Linha do tempo” (406:1321) */
function LinhaDoTempo() {
  return (
    <div className={s.linhaDoTempo} data-layer="linha-do-tempo">
      <div className={s.corte1} />
      <div className={s.corte2} />
      <div className={s.corte3} />
      <div className={s.corte4} />
      <div className={s.corte5} />
      <div className={s.corte6} />
      <div className={s.corte7} />
      <div className={s.box14} />
      <div className={s.box15} />
      <p className={s.text23}>
        0s
      </p>
      <p className={s.text24}>
        3s
      </p>
      <p className={s.text25}>
        6s
      </p>
      <p className={s.text26}>
        9s
      </p>
      <p className={s.text27}>
        12s
      </p>
      <p className={s.text28}>
        15s
      </p>
      <div className={s.agulha} data-layer="agulha" />
    </div>
  );
}

/** Figma layer “Marcadores” (406:1338) */
function Marcadores() {
  return (
    <div className={s.marcadores} data-layer="marcadores">
      <div className={s.marcador1} data-anim="item" data-layer="marcador-1">
        <div className={s.box16}>
          <p className={s.text29}>
            1
          </p>
        </div>
        <p className={s.text30}>
          0–3 s — Spoiler / choque
        </p>
      </div>
      <div className={s.marcador2} data-anim="item" data-layer="marcador-2">
        <div className={s.box16}>
          <p className={s.text29}>
            2
          </p>
        </div>
        <p className={s.text30}>
          Cortes a cada 2 s — Saturação sensorial
        </p>
      </div>
      <div className={s.marcador3} data-anim="item" data-layer="marcador-3">
        <div className={s.box16}>
          <p className={s.text29}>
            3
          </p>
        </div>
        <p className={s.text30}>
          Legenda colorida + trilha viral
        </p>
      </div>
      <div className={s.marcador4} data-anim="item" data-layer="marcador-4">
        <div className={s.box16}>
          <p className={s.text29}>
            4
          </p>
        </div>
        <p className={s.text30}>
          Fechamento abrupto — sem contraditório
        </p>
      </div>
    </div>
  );
}

/** Figma layer “Widget · Raio-X de um vídeo de 15 s” (406:1319) */
function WidgetRaioXDeUmVideoDe15S() {
  return (
    <div className={s.widgetRaioXDeUmVideoDe15S} data-anim="reveal" data-layer="widget-raio-x-de-um-video-de-15-s">
      <p className={s.text22}>
        RAIO-X DE UM VÍDEO DE 15 S
      </p>
      <LinhaDoTempo />
      <Marcadores />
    </div>
  );
}

/** Figma layer “Gráfico · CANAL CENTRAL NO YOUTUBE” (411:1189) */
function GraficoCanalCentralNoYoutube() {
  return (
    <div className={s.graficoCanalCentralNoYoutube} data-anim="reveal">
      <p className={s.text31}>
        CANAL CENTRAL NO YOUTUBE
      </p>
      <div className={s.numero2} data-anim="item">
        <p className={s.text32}>
          875 mil
        </p>
        <p className={s.text33}>
          inscritos
        </p>
      </div>
      <div className={s.inscritos}>
        <img className={s.image} src={inscritos137f40Icon} alt="" />
      </div>
      <p className={s.text34}>
        Cada ponto = 25 mil inscritos. O número, por si só, não prova adesão às ideias.
      </p>
      <p className={s.text34}>
        Fonte: pesquisa acadêmica sobre o canal Central
      </p>
    </div>
  );
}

/** Figma layer “Widget · Card flip · Tradwife (“esposa tradicional”)” (406:1358) */
function WidgetCardFlipTradwifeEsposaTradicional() {
  return (
    <div className={s.widgetCardFlipTradwifeEsposaTradicional} data-anim="reveal" data-layer="widget-card-flip-tradwife-esposa-tradicional">
      <div className={s.frente} data-layer="frente">
        <p className={s.text35}>
          O QUE PARECE NA SUPERFÍCIE
        </p>
        <h2 className={s.box17}>
          Tradwife (“esposa tradicional”)
        </h2>
        <p className={s.text36}>
          Descreve criadoras de conteúdo que mostram a rotina doméstica impecável — cozinha organizada, comida feita do zero, roupas de inspiração vintage. A estética é leve e acolhedora,
        </p>
      </div>
      <div className={s.verso} data-anim="flip" data-layer="verso">
        <p className={s.text37}>
          O SUBTEXTO IDEOLÓGICO
        </p>
        <h2 className={s.box18}>
          Tradwife (“esposa tradicional”)
        </h2>
        <p className={s.text38}>
          mas parte do movimento tem ligação com pautas conservadoras e religiosas que defendem papéis rígidos de gênero e a submissão da mulher ao marido.
        </p>
      </div>
    </div>
  );
}

/** Figma layer “Widget · Card flip · Looksmaxxing (“maximizar a aparência”)” (406:1367) */
function WidgetCardFlipLooksmaxxingMaximizarAApar() {
  return (
    <div className={s.widgetCardFlipLooksmaxxingMaximizarAApar} data-anim="reveal" data-layer="widget-card-flip-looksmaxxing-maximizar-a-aparencia">
      <div className={s.frente2} data-layer="frente">
        <p className={s.text35}>
          O QUE PARECE NA SUPERFÍCIE
        </p>
        <h2 className={s.box17}>
          Looksmaxxing (“maximizar a aparência”)
        </h2>
        <p className={s.text36}>
          Reúne dicas para alterar o rosto e o corpo, de técnicas para marcar a mandíbula a procedimentos estéticos e hormônios. Parece apenas autocuidado,
        </p>
      </div>
      <div className={s.verso2} data-anim="flip" data-layer="verso">
        <p className={s.text37}>
          O SUBTEXTO IDEOLÓGICO
        </p>
        <h2 className={s.box18}>
          Looksmaxxing (“maximizar a aparência”)
        </h2>
        <p className={s.text38}>
          mas o conteúdo nasceu na subcultura incel (celibatários involuntários). No Brasil, uma pesquisa da PUC-Minas sobre grupos incels no Telegram mostra que a trajetória costuma partir da frustração e da baixa autoestima até desaguar no ódio contra mulheres.
        </p>
      </div>
    </div>
  );
}

/** Figma layer “Widget · Card flip · Dog whistle (“apito de cachorro”)” (406:1378) */
function WidgetCardFlipDogWhistleApitoDeCachorro() {
  return (
    <div className={s.widgetCardFlipDogWhistleApitoDeCachorro} data-anim="reveal" data-layer="widget-card-flip-dog-whistle-apito-de-cachorro">
      <div className={s.frente3} data-layer="frente">
        <p className={s.text35}>
          O QUE PARECE NA SUPERFÍCIE
        </p>
        <h2 className={s.box17}>
          Dog whistle (“apito de cachorro”)
        </h2>
        <p className={s.text36}>
          uma inocente, dirigida ao público geral,
        </p>
      </div>
      <div className={s.verso3} data-anim="flip" data-layer="verso">
        <p className={s.text37}>
          O SUBTEXTO IDEOLÓGICO
        </p>
        <h2 className={s.box18}>
          Dog whistle (“apito de cachorro”)
        </h2>
        <p className={s.text38}>
          e outra privada, dirigida a iniciados — garantindo negação plausível ao autor.
        </p>
      </div>
    </div>
  );
}

/** Figma layer “Conteúdo” (406:1303) */
export default function Section04Mobile() {
  return (
    <div className={s.conteudo} data-layer="conteudo">
      <p className={s.text10}>
        SEÇÃO 4
      </p>
      <h1 className={s.box9}>
        A autópsia da isca: semiótica, edição acelerada e influenciadores
      </h1>
      <p className={s.text11}>
        Um vídeo de 15 segundos, com edição acelerada e música animada. No meio da graça, entra uma frase sobre um determinado grupo, dita em tom de piada. Alguém comenta que aquilo é ofensivo. A resposta já está pronta: “Relaxa, é só zoeira. Você não entendeu a piada”.
      </p>
      <p className={s.text11}>
        Quem estuda signos usa o conceito de “mito”, do pensador francês Roland Barthes: uma fala que coloca um segundo significado dentro de um símbolo que já existia. Na prática, algo familiar e agradável, como um super-herói, um personagem de anime ou um estilo de vida, passa a carregar outro recado.
      </p>
      <p className={s.text11}>
        O mesmo mecanismo apareceu na política brasileira. Na eleição de 2018, o projeto de Bolsonaro usou memes nas redes sociais, sobretudo no WhatsApp, para transformar discursos violentos contra opositores, feminismo, pessoas racializadas e pobreza em mensagens legitimadas pelo humor e pela ironia. É o que aponta o estudo “Legitimação do ódio e da violência política por meio de imagens meméticas: a campanha de Bolsonaro”, baseado em uma etnografia digital de grupos de apoiadores durante o período pré-eleitoral. Um relatório da Rede de Conscientização sobre Radicalização (RAN), ligada à Comissão Europeia, descreve a tática: extremistas escondem mensagens de ódio sob a ironia — linguagem nativa da internet — para dificultar a reflexão crítica, criar separação entre “nós” e “eles” e preservar a possibilidade de negar intenção maldosa.
      </p>
      <h2 className={s.box10}>
        A engenharia do vídeo curto: cortes a cada dois segundos
      </h2>
      <p className={s.text11}>
        A eficácia dessa retórica não depende apenas do que é dito, mas de como o vídeo é montado. Nos Reels do Instagram e no TikTok, influenciadores de extrema direita recorrem a uma gramática audiovisual desenhada para prender o espectador nos primeiros três segundos: cortes rápidos a cada dois ou três segundos, mudanças bruscas de ângulo, efeitos sonoros, legendas coloridas que piscam na tela e um “spoiler” sensacionalista logo na abertura — geralmente extraído de cortes de podcasts.
      </p>
      <p className={s.text11}>
        Essa aceleração tem efeito mensurável sobre a atenção. Em um estudo publicado em 2018 na revista científica Neuroscience, a pesquisadora Celia Andreu-Sánchez e colegas analisaram, por meio de eletroencefalografia, as respostas cerebrais de 36 participantes expostos à mesma narrativa com estilos de edição diferentes. Os resultados associaram a montagem mais rápida e caótica a uma maior abrangência da atenção, mas a um menor processamento consciente. Na prática, quando o vídeo muda de cena freneticamente, o espectador absorve o choque e a revolta antes de ter tempo para verificar se uma fala foi tirada de contexto.
      </p>
      <GraficoEstudoComEletroencefalografiaNeur />
      <p className={s.text11}>
        A análise de Reels publicados por dois influenciadores brasileiros de grande alcance ajuda a enxergar essa mecânica em operação:
      </p>
      <div className={s.item} data-layer="item">
        <p className={s.text20} style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}>
          ●
        </p>
        <p className={s.text21}>
          <span className={s.box12}>
            Renato 38tão (machosfera e pavor patrimonial/religioso):
          </span>
          <span className={s.box13}>
            {" Associado ao universo red pill — investigado em reportagens da Folha de S.Paulo —, seus cortes de podcast combinam legendas chamativas e trilhas virais ligadas à expressão “farmar aura” (que enaltece posturas de dominação inabalável). Em um dos Reels analisados pela reportagem, o influenciador ataca mecanismos de proteção às mulheres, como a criminalização do estupro marital e a Lei Maria da Penha, afirmando que o homem no casamento civil “não tem direito nenhum”, enquanto a montagem interrompe as falas da interlocutora e apresenta o Bitcoin como saída para esconder patrimônio de decisões judiciais. Em outro vídeo, resgata um corte descontextualizado de uma fala de Lula sobre a “romantização da pobreza” para acusá-lo de “zombar das igrejas evangélicas”, acionando a revolta religiosa antes de qualquer checagem."}
          </span>
        </p>
      </div>
      <div className={s.item} data-layer="item">
        <p className={s.text20} style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}>
          ●
        </p>
        <p className={s.text21}>
          <span className={s.box12}>
            Pietra Bertolazzi (antifeminismo e reenquadramento radical):
          </span>
          <span className={s.box13}>
            {" Influenciadora que se posiciona contra o feminismo e defende uma monarquia confessional católica — fenômeno também abordado pela BBC News Brasil sobre redes que atacam direitos políticos das mulheres —, Bertolazzi combina edição acelerada com perguntas curtas que inviabilizam a contextualização de dados. Em um corte do debate “1 conservadora vs. 30 feministas”, interrompe uma explicação sobre estatísticas do IBGE com “Qual é o dado desse dado?” e reduz a desigualdade salarial a uma comparação simplista entre um CEO e uma empregada doméstica, encerrando abruptamente com “Não tem nada a ver com sexo”. Em outro corte de podcast, ao ser questionada sobre o voto feminino, recorre ao humor descontraído (“sonhar é de graça”) e às risadas da bancada para declarar-se contra a própria democracia e o Estado moderno — embalando uma pauta abertamente autoritária como provocação inofensiva."}
          </span>
        </p>
      </div>
      <WidgetRaioXDeUmVideoDe15S />
      <h2 className={s.box10}>
        Entretenimento, estilo de vida e códigos ocultos
      </h2>
      <p className={s.text11}>
        O fenômeno transborda a política eleitoral e ocupa o entretenimento. Com 875 mil inscritos no YouTube, o canal Central foi analisado em uma pesquisa acadêmica por seus discursos sobre diversidade nos videogames. Em vários vídeos, os apresentadores falam em “agenda woke” e “lacração” nos games, criticam iniciativas de inclusão e usam humor, ironia e sarcasmo para ridicularizar quem defende a representatividade, enquanto valorizam uma identidade gamer tradicionalmente associada ao homem heterossexual e cisgênero. Mas é preciso cautela: o número de inscritos e visualizações não prova, por si só, que os espectadores concordem com essas ideias ou se radicalizem. O que se observa é a circulação de discursos que podem tornar certos ambientes hostis a determinados grupos.
      </p>
      <GraficoCanalCentralNoYoutube />
      <p className={s.text11}>
        O estilo de vida também funciona como embalagem para ideologias. Duas tendências recentes ilustram essa lógica:
      </p>
      <WidgetCardFlipTradwifeEsposaTradicional />
      <WidgetCardFlipLooksmaxxingMaximizarAApar />
      <p className={s.text11}>
        As duas tendências lidam com inseguranças reais, como o medo da rejeição, de ser invisível e de perder o lugar no mundo. A ideologia se oferece como solução para o medo que o próprio conteúdo ajuda a alimentar.
      </p>
      <p className={s.text11}>
        Outra forma de disfarçar essas ideologias é o dog whistle (“apito de cachorro”). A filósofa Jennifer Saul define o recurso como uma fala construída de propósito para permitir duas interpretações plausíveis: uma inocente, dirigida ao público geral, e outra privada, dirigida a iniciados — garantindo negação plausível ao autor. Em junho de 2024, o youtuber infantil Gato Galáctico foi acusado por internautas de usar um dog whistle ao publicar uma foto bebendo leite cru — bebida associada por críticos a símbolos supremacistas brancos — com a legenda “Podemos descriminalizar o leite cru também?”, logo após o STF formar maioria pela descriminalização do porte de maconha para uso pessoal. Em outra publicação, respondeu com um emoji de continência a um seguidor que o chamou de “salvador da raça”. O influenciador negou qualquer ligação com o nazismo, afirmou que as acusações eram falsas e apagou a postagem. O episódio mostra como é difícil lidar com mensagens ambíguas: o significado depende do repertório de quem lê e pode ser negado por quem publica.
      </p>
      <WidgetCardFlipDogWhistleApitoDeCachorro />
    </div>
  );
}

