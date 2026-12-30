// Figma: “Atlas da retórica do medo”, page 2.0.
import Accordion from './Accordion';
import trilhoA66b6dIcon from '../../assets/icons/trilho-a66b6d.svg';
import trilho658f00Icon from '../../assets/icons/trilho-658f00.svg';
import Sources from '../../ui/Sources';
import AudioMessage from '../../ui/AudioMessage';
import { AUDIOS } from '../../content/audios';
import s from './Tablet.module.css';

export default function Section07Tablet() {
  return (
    <div className={s.tela}>
      <div className={s.barraDoApp} data-layer="barra-do-app">
        <p className={s.text}>
          AJUSTES
        </p>
        <div className={s.box} />
      </div>
      <div className={s.inicio}>
        <p className={s.text2}>
          SEÇÃO 7
        </p>
        <h1 className={s.box2}>
          A vacina: contrapropostas e caminhos
        </h1>
        <p className={s.text3}>
          Não existe uma “vacina” única contra a radicalização digital porque o fenômeno não é apenas tecnológico. Ele nasce do encontro entre sistemas de recomendação opacos, um modelo de negócios que lucra com a indignação e frustrações materiais reais de uma geração. Por isso, pesquisadores de comunicação, direito digital e psicologia social convergem em um ponto: moderar postagens isoladas é enxugar gelo. O enfrentamento exige atuar ao mesmo tempo em quatro frentes — transparência algorítmica, dinheiro, repertório crítico e participação democrática fora das telas.
        </p>
      </div>
      <Accordion
        items={[
          { title: 'Transparência algorítmica', content: <TelaTransparenciaAlgoritmica /> },
          { title: 'Dinheiro', content: <TelaDinheiro /> },
          { title: 'Repertório crítico', content: <TelaRepertorioCritico /> },
          { title: 'Participação democrática fora das telas', content: <TelaParticipacaoDemocratica /> },
        ]}
      />
      <div className={s.fim}>
        <h2 className={s.box7}>
          7.4 Fechamento narrativo
        </h2>
        <p className={s.text3}>
          Quando perguntado sobre o que diria a um amigo mais novo que começa a cair nesse ciclo de vídeos curtos e indignação permanente, Gabriel Soares — o jovem que precisou seguir cem perfis para disputar espaço no próprio algoritmo — não aponta uma solução tecnológica. Ele sugere checar informações em fontes confiáveis, ler mais e, sobretudo, desconectar-se da bolha: “Eu aconselharia ele a sair de casa, a ter noção do mundo em que vivemos, da realidade. Porque muita gente vê sobre outra realidade na tela, mas por não viver aquilo nem ter contato com o outro, acha que nada faz sentido.”
        </p>
        <p className={s.text3}>
          De Budapeste a Buenos Aires, de San Salvador a Brasília, a retórica do medo provou que sabe se adaptar a qualquer crise — seja a inflação, a violência urbana ou a sensação difusa de perda de lugar no mundo. Ela funciona enquanto parece espontânea, engraçada ou inevitável. Mas, como mostram os bastidores dos algoritmos e as escolhas de quem decide sair da bolha, o medo perde parte de sua força no momento exato em que o mecanismo deixa de ser invisível.
        </p>
        <Sources />
      </div>
    </div>
  );
}

/** Figma layer “Tela · TRANSPARÊNCIA ALGORÍTMICA” (454:1587) */
export function TelaTransparenciaAlgoritmica() {
  return (
    <div className={s.telaTransparenciaAlgoritmica} data-layer="tela-transparencia-algoritmica">
      <div className={s.coluna} data-layer="coluna">
        <div className={s.conteudo2} data-layer="conteudo">
          <h3 className={s.box7}>
            7.1 Transparência algorítmica e regulação das plataformas
          </h3>
          <p className={s.text3}>
            O fato de jornalistas e pesquisadores precisarem criar perfis-isca, como fizemos neste projeto, expõe o primeiro gargalo: os sistemas de recomendação das grandes plataformas operam como caixas-pretas. Na União Europeia, o Digital Services Act (DSA) tentou responder a esse problema obrigando grandes empresas de tecnologia a realizar auditorias de riscos sistêmicos, abrir dados para pesquisadores independentes e oferecer opções de feed cronológico, sem ranqueamento algorítmico.
          </p>
          <p className={s.text3}>
            No Brasil, o debate avançou pela via judicial diante da paralisia no Congresso. Em junho de 2025, o Supremo Tribunal Federal (STF) considerou parcialmente inconstitucional o artigo 19 do Marco Civil da Internet e fixou novos parâmetros para a responsabilização das plataformas por conteúdos de terceiros — redação consolidada pelo plenário em junho de 2026 e ainda alvo de ajustes na Corte. Pelas regras definidas até que o Legislativo aprove uma nova lei, empresas como Meta, X e YouTube passam a responder civilmente por “falha sistêmica” caso não atuem para prevenir ou remover em larga escala crimes graves, como tentativa de golpe de Estado, racismo, homofobia e violência contra mulheres e crianças. O tribunal também determinou a publicação de relatórios anuais de transparência sobre notificações, anúncios e impulsionamentos.
          </p>
          <div className={s.graficoOArtigo19NoStf} data-anim="reveal">
            <p className={s.text7}>
              O ARTIGO 19 NO STF
            </p>
            <div className={s.linhaDoTempo} data-layer="linha-do-tempo">
              <div className={s.marco1} data-anim="item">
                <div className={s.trilho} data-layer="trilho">
                  <img className={s.image} src={trilhoA66b6dIcon} alt="" />
                </div>
                <div className={s.texto} data-layer="texto">
                  <p className={s.text8}>
                    JUN./2025
                  </p>
                  <p className={s.text9}>
                    STF considera parcialmente inconstitucional o artigo 19 do Marco Civil da Internet
                  </p>
                </div>
              </div>
              <div className={s.marco2} data-anim="item">
                <div className={s.trilho} data-layer="trilho">
                  <img className={s.image} src={trilhoA66b6dIcon} alt="" />
                </div>
                <div className={s.texto} data-layer="texto">
                  <p className={s.text8}>
                    JUN./2026
                  </p>
                  <p className={s.text9}>
                    Plenário consolida a redação; ajustes seguem na Corte
                  </p>
                </div>
              </div>
              <div className={s.marco3} data-anim="item">
                <div className={s.trilho2} data-layer="trilho">
                  <img className={s.image} src={trilho658f00Icon} alt="" />
                </div>
                <div className={s.texto} data-layer="texto">
                  <p className={s.text8}>
                    ATÉ UMA NOVA LEI
                  </p>
                  <p className={s.text9}>
                    Plataformas respondem por “falha sistêmica”; relatórios anuais de transparência
                  </p>
                </div>
              </div>
            </div>
            <p className={s.text10}>
              Fonte: STF
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Figma layer “Tela · DINHEIRO” (454:1638) */
export function TelaDinheiro() {
  return (
    <div className={s.telaDinheiro} data-layer="tela-dinheiro">
      <div className={s.coluna} data-layer="coluna">
        <div className={s.conteudo2} data-layer="conteudo">
          <h3 className={s.box7}>
            7.2 Seguir o dinheiro: desmonetização do ódio
          </h3>
          <p className={s.text3}>
            Se a radicalização rende audiência, ela também rende faturamento. Como mostrou o relatório “Aprenda a evitar ‘esse tipo’ de mulher”, publicado em dezembro de 2024 pelo NetLab/UFRJ em parceria com o Ministério das Mulheres, 80% dos canais misóginos analisados no YouTube brasileiro utilizam mecanismos de monetização — de anúncios programáticos e superchats a pedidos de doação e venda de cursos. Em resposta ao levantamento, o YouTube informou ter removido mais de 511 mil vídeos entre janeiro e setembro de 2024 por violação de suas diretrizes contra discurso de ódio.
          </p>
          <div className={s.graficoMonetizacaoRemocaoNoYoutube} data-anim="reveal">
            <p className={s.text7}>
              MONETIZAÇÃO × REMOÇÃO NO YOUTUBE
            </p>
            <div className={s.dados}>
              <div className={s.waffle80}>
                <div className={s.grade}>
                  <div className={s.box10} />
                  <div className={s.box11} />
                  <div className={s.box12} />
                  <div className={s.box13} />
                  <div className={s.box14} />
                  <div className={s.box15} />
                  <div className={s.box16} />
                  <div className={s.box17} />
                  <div className={s.box18} />
                  <div className={s.box19} />
                  <div className={s.box20} />
                  <div className={s.box21} />
                  <div className={s.box22} />
                  <div className={s.box23} />
                  <div className={s.box24} />
                  <div className={s.box25} />
                  <div className={s.box26} />
                  <div className={s.box27} />
                  <div className={s.box28} />
                  <div className={s.box29} />
                  <div className={s.box30} />
                  <div className={s.box31} />
                  <div className={s.box32} />
                  <div className={s.box33} />
                  <div className={s.box34} />
                  <div className={s.box35} />
                  <div className={s.box36} />
                  <div className={s.box37} />
                  <div className={s.box38} />
                  <div className={s.box39} />
                  <div className={s.box40} />
                  <div className={s.box41} />
                  <div className={s.box42} />
                  <div className={s.box43} />
                  <div className={s.box44} />
                  <div className={s.box45} />
                  <div className={s.box46} />
                  <div className={s.box47} />
                  <div className={s.box48} />
                  <div className={s.box49} />
                  <div className={s.box50} />
                  <div className={s.box51} />
                  <div className={s.box52} />
                  <div className={s.box53} />
                  <div className={s.box54} />
                  <div className={s.box55} />
                  <div className={s.box56} />
                  <div className={s.box57} />
                  <div className={s.box58} />
                  <div className={s.box59} />
                  <div className={s.box60} />
                  <div className={s.box61} />
                  <div className={s.box62} />
                  <div className={s.box63} />
                  <div className={s.box64} />
                  <div className={s.box65} />
                  <div className={s.box66} />
                  <div className={s.box67} />
                  <div className={s.box68} />
                  <div className={s.box69} />
                  <div className={s.box70} />
                  <div className={s.box71} />
                  <div className={s.box72} />
                  <div className={s.box73} />
                  <div className={s.box74} />
                  <div className={s.box75} />
                  <div className={s.box76} />
                  <div className={s.box77} />
                  <div className={s.box78} />
                  <div className={s.box79} />
                  <div className={s.box80} />
                  <div className={s.box81} />
                  <div className={s.box82} />
                  <div className={s.box83} />
                  <div className={s.box84} />
                  <div className={s.box85} />
                  <div className={s.box86} />
                  <div className={s.box87} />
                  <div className={s.box88} />
                  <div className={s.box89} />
                  <div className={s.box90} />
                  <div className={s.box91} />
                  <div className={s.box92} />
                  <div className={s.box93} />
                  <div className={s.box94} />
                  <div className={s.box95} />
                  <div className={s.box96} />
                  <div className={s.box97} />
                  <div className={s.box98} />
                  <div className={s.box99} />
                  <div className={s.box100} />
                  <div className={s.box101} />
                  <div className={s.box102} />
                  <div className={s.box103} />
                  <div className={s.box104} />
                  <div className={s.box105} />
                  <div className={s.box106} />
                  <div className={s.box107} />
                  <div className={s.box108} />
                  <div className={s.box109} />
                  <div className={s.preenchido} data-anim="grow">
                    <div className={s.box110} />
                    <div className={s.box111} />
                    <div className={s.box112} />
                    <div className={s.box113} />
                    <div className={s.box114} />
                    <div className={s.box115} />
                    <div className={s.box116} />
                    <div className={s.box117} />
                    <div className={s.box118} />
                    <div className={s.box119} />
                    <div className={s.box120} />
                    <div className={s.box121} />
                    <div className={s.box122} />
                    <div className={s.box123} />
                    <div className={s.box124} />
                    <div className={s.box125} />
                    <div className={s.box126} />
                    <div className={s.box127} />
                    <div className={s.box128} />
                    <div className={s.box129} />
                    <div className={s.box130} />
                    <div className={s.box131} />
                    <div className={s.box132} />
                    <div className={s.box133} />
                    <div className={s.box134} />
                    <div className={s.box135} />
                    <div className={s.box136} />
                    <div className={s.box137} />
                    <div className={s.box138} />
                    <div className={s.box139} />
                    <div className={s.box140} />
                    <div className={s.box141} />
                    <div className={s.box142} />
                    <div className={s.box143} />
                    <div className={s.box144} />
                    <div className={s.box145} />
                    <div className={s.box146} />
                    <div className={s.box147} />
                    <div className={s.box148} />
                    <div className={s.box149} />
                    <div className={s.box150} />
                    <div className={s.box151} />
                    <div className={s.box152} />
                    <div className={s.box153} />
                    <div className={s.box154} />
                    <div className={s.box155} />
                    <div className={s.box156} />
                    <div className={s.box157} />
                    <div className={s.box158} />
                    <div className={s.box159} />
                    <div className={s.box160} />
                    <div className={s.box161} />
                    <div className={s.box162} />
                    <div className={s.box163} />
                    <div className={s.box164} />
                    <div className={s.box165} />
                    <div className={s.box166} />
                    <div className={s.box167} />
                    <div className={s.box168} />
                    <div className={s.box169} />
                    <div className={s.box170} />
                    <div className={s.box171} />
                    <div className={s.box172} />
                    <div className={s.box173} />
                    <div className={s.box174} />
                    <div className={s.box175} />
                    <div className={s.box176} />
                    <div className={s.box177} />
                    <div className={s.box178} />
                    <div className={s.box179} />
                    <div className={s.box180} />
                    <div className={s.box181} />
                    <div className={s.box182} />
                    <div className={s.box183} />
                    <div className={s.box184} />
                    <div className={s.box185} />
                    <div className={s.box186} />
                    <div className={s.box187} />
                    <div className={s.box188} />
                    <div className={s.box189} />
                  </div>
                </div>
                <p className={s.text11}>
                  80%
                </p>
                <p className={s.text12}>
                  dos canais misóginos analisados monetizam
                </p>
              </div>
              <div className={s.numero} data-anim="item">
                <p className={s.text13}>
                  511 mil+
                </p>
                <p className={s.text14}>
                  vídeos removidos entre jan. e set./2024 por discurso de ódio
                </p>
              </div>
            </div>
            <p className={s.text10}>
              Fonte: NetLab/UFRJ e Ministério das Mulheres (dez./2024); YouTube
            </p>
          </div>
          <p className={s.text3}>
            Para pesquisadores do ecossistema digital, porém, a remoção pontual não resolve o incentivo estrutural. Cortar o fluxo financeiro exige maior transparência sobre publicidade paga e impulsionamento político — tema que a própria decisão do STF buscou endereçar —, além de mecanismos que impeçam marcas e anunciantes de financiar, ainda que involuntariamente, canais que lucram com a hostilidade contra minorias.
          </p>
        </div>
      </div>
    </div>
  );
}

/** Figma layer “Tela · REPERTÓRIO CRÍTICO” (454:1857) */
export function TelaRepertorioCritico() {
  return (
    <div className={s.telaRepertorioCritico} data-layer="tela-repertorio-critico">
      <div className={s.coluna} data-layer="coluna">
        <div className={s.conteudo2} data-layer="conteudo">
          <h3 className={s.box7}>
            7.3 Educação midiática, pré-bunking e participação democrática na prática
          </h3>
          <p className={s.text3}>
            Dizer a um jovem de 17 anos para “checar a fonte no jornal” tem efeito limitado quando a mensagem extremista chega embalada em memes, dicas de academia ou dog whistles. É nesse ponto que entra a estratégia de pré-bunking (ou “inoculação psicológica”). Liderado pelo psicólogo social Sander van der Linden, diretor do Social Decision-Making Lab da Universidade de Cambridge, um conjunto de experimentos com vídeos curtos inseridos no próprio espaço de anúncios do YouTube mostrou que ensinar o usuário a reconhecer táticas de manipulação antes do contato — como o uso de bodes expiatórios e linguagem emocional — aumenta significativamente sua capacidade de identificar desinformação e reduz o compartilhamento de conteúdos enganosos. Segundo van der Linden, o efeito foi consistente tanto entre eleitores liberais quanto conservadores, a um custo médio de cinco centavos de dólar por visualização relevante.
          </p>
          <div className={s.graficoPreBunkingEmAnunciosDoYoutube} data-anim="reveal">
            <p className={s.text15}>
              PRÉ-BUNKING EM ANÚNCIOS DO YOUTUBE
            </p>
            <div className={s.dados}>
              <div className={s.numero2} data-anim="item">
                <p className={s.text13}>
                  US$ 0,05
                </p>
                <p className={s.text14}>
                  custo médio por visualização relevante
                </p>
              </div>
              <div className={s.numero2} data-anim="item">
                <p className={s.text13}>
                  =
                </p>
                <p className={s.text14}>
                  efeito consistente entre eleitores liberais e conservadores
                </p>
              </div>
            </div>
            <p className={s.text16}>
              Fonte: Social Decision-Making Lab, Universidade de Cambridge
            </p>
          </div>
          <p className={s.text3}>
            No Brasil, iniciativas de educação midiática tentam levar esse repertório para dentro e fora das escolas. O programa EducaMídia, desenvolvido pelo Instituto Palavra Aberta em parceria com redes estaduais e municipais de ensino em todo o país, trabalha com três competências centrais: ler (consumo crítico de informações), escrever (produção ativa) e participar (exercício da cidadania).
          </p>
        </div>
      </div>
    </div>
  );
}

/** Figma layer “Tela · PARTICIPAÇÃO DEMOCRÁTICA” (454:1894) */
export function TelaParticipacaoDemocratica() {
  return (
    <div className={s.telaParticipacaoDemocratica} data-layer="tela-participacao-democratica">
      <div className={s.coluna} data-layer="coluna">
        <div className={s.conteudo2} data-layer="conteudo">
          <p className={s.text3}>
            Além do que acontece nas telas, a ciência política aponta um antídoto fora delas: a participação institucional concreta. Gustavo César Ribeiro cita estudos conduzidos pelo cientista político Mário Fuks (ex-professor da UFMG) sobre programas como os Parlamentos Jovens. Segundo essa literatura, há uma diferença clara entre jovens da mesma faixa etária que passam por essas experiências e os que ficam de fora: “Os que não participaram tendem a ter mais desconfiança nas instituições, e aquele sentimento antissistema tende a vigorar mais. Enquanto os jovens que participam desse tipo de iniciativa saem com mais confiança nas instituições e nas regras democráticas”, resume Ribeiro.
          </p>
          <AudioMessage audio={AUDIOS.parlamentosJovens} />
        </div>
      </div>
    </div>
  );
}
