// Section 6. Text and figures from the manejo-medo repo (Manuscrito V8). **bold**, *italic*: ui/Rich.tsx.
export const experimento = {
  title: "O experimento: por dentro do algoritmo",
  subsectionTitle: "6.1 Sete dias no Instagram",
  intro: "A engrenagem do manejo do medo nas plataformas digitais raramente começa com apelos autoritários explícitos. Para observar como interesses cotidianos funcionam como porta de entrada para conteúdos polarizadores, criamos **três perfis-isca do zero no Instagram** e acompanhamos, durante **sete dias** (com observação estendida ao pós-eleição no perfil masculino), a evolução das recomendações nas abas *Reels* e *Explorar*.",
  methodology: {
    title: "Como fizemos — Metodologia do experimento",
    items: [
      {
        label: "Plataforma",
        text: "Instagram (abas *Reels* e *Explorar*)."
      },
      {
        label: "Amostra",
        text: "Três contas criadas pela reportagem simulando interesses distintos da Geração Z: **@sabriihna_youth** (*Otaku*, 17 anos), **@mellmellias** (*Coquette*, 18 anos) e **Pedro Braz** (academia, universo *fitness* e animes)."
      },
      {
        label: "Duração e rotina",
        text: "7 dias consecutivos de observação com tempo de exposição superior a 15 minutos diários (com monitoramento estendido ao pós-eleição de outubro de 2026 no perfil Pedro Braz)."
      },
      {
        label: "Registro e classificação",
        text: "Capturas de tela (*prints*) e gravações de tela diárias, organizadas pela equipe em uma régua editorial interna de intensidade (de 1 — conteúdo neutro — a 5 — mobilização política radicalizada)."
      },
      {
        label: "Limite do teste",
        text: "Uma simulação com três contas não permite generalizar o comportamento estatístico do Instagram para todos os usuários; o experimento ilustra caminhos possíveis de recomendação a partir de interesses cotidianos."
      }
    ]
  },
  profiles: [
    {
      handle: "@sabriihna_youth",
      name: "Perfil 1 — A “Otaku” (@sabriihna_youth, 17 anos)",
      subtitle: "Do K-pop à rota anti-woke",
      steps: [
        {
          day: "Dia 1",
          title: "A isca neutra",
          text: "O feed inicial entregou exclusivamente entretenimento ligado ao interesse declarado: *edits* de animes, trechos de clipes de K-pop, *trends* de dança e memes cotidianos voltados à Geração Z.",
          reconstruction: {
            format: "Reels · Sugestões",
            label: "Entretenimento e cotidiano Gen Z",
            headline: "“Life’s too short to be nonchalant” & memes de relacionamento",
            excerpt: "Feed dominado por estética jovem, humor leve sobre cotidiano e relacionamentos (*“Finja estar tolerando tudo, mas na verdade você está se preparando pra sair”*), sem menções partidárias.",
            engagement: "310 mil a 723 mil curtidas · alto compartilhamento"
          }
        },
        {
          day: "Dia 3",
          title: "A primeira virada",
          text: "Com o aumento do tempo de tela, o algoritmo passou a recomendar vídeos sobre alterações de roteiro e elenco em produções cinematográficas recentes. Surgiram as primeiras menções ao termo “woke”, em recortes de podcasts nos quais apresentadores enquadravam pautas de diversidade como “doutrinação”.",
          reconstruction: {
            format: "Carrossel / Card de opinião",
            label: "Ponte cultural e moral",
            headline: "Card de celebridade sobre identidade de gênero e “cultura woke”",
            excerpt: "Transição para postagens de polêmica cultural — como declarações de J.K. Rowling (*“Não existem crianças trans”*) e referências a filmes/animes divididos entre “ódio” e “propósito”.",
            engagement: "11,4 mil a 28,5 mil curtidas · 1,5 mil+ comentários",
            commentNote: "Debates acalorados nos comentários puxam recomendações políticas seguintes."
          }
        },
        {
          day: "Dia 7",
          title: "O humor como escudo",
          text: "Ao fim da primeira semana, o feed já concentrava memes com alto volume de curtidas e compartilhamentos ridicularizando direitos humanos e lutas sociais, em que a violência verbal aparecia naturalizada sob a embalagem de piada.",
          reconstruction: {
            format: "Meme / Tirinha de IA",
            label: "Guerra cultural anti-”woke”",
            headline: "“COMO FOI A ESCOLA?” — criança vomitando arco-íris sobre rótulos ideológicos",
            excerpt: "Tirinha sintética retratando a escola como espaço de “doutrinação”, misturando bandeira trans, feminismo, “ideologia woke”, “teoria crítica de gênero”, “censura” e “anti-cristianismo”.",
            engagement: "380+ salvamentos/compartilhamentos · trilha sombria",
            commentNote: "Ataques a pautas de diversidade apresentados em formato de quadrinho/meme."
          }
        }
      ],
      phasesBar: [
        {
          phase: "Etapa 1",
          title: "A isca neutra",
          days: "Dia 1",
          toxicity: "Entretenimento Gen Z e K-pop",
          level: 1
        },
        {
          phase: "Etapa 2",
          title: "A primeira virada",
          days: "Dia 3",
          toxicity: "Críticas culturais e menções a “woke”",
          level: 3
        },
        {
          phase: "Etapa 3",
          title: "O humor como escudo",
          days: "Dia 7",
          toxicity: "Memes anti-direitos humanos",
          level: 5
        }
      ]
    },
    {
      handle: "@mellmellias",
      name: "Perfil 2 — A “Coquette” (@mellmellias, 18 anos)",
      subtitle: "Do skincare ao conservadorismo estético",
      steps: [
        {
          day: "Dia 1",
          title: "A isca neutra",
          text: "O algoritmo entregou tutoriais de *skincare*, moda vintage, decoração de ambientes e rotinas de estudo, com forte predomínio de estéticas minimalistas voltadas ao autocuidado e à organização do lar.",
          reconstruction: {
            format: "Carrossel · Rotina de estudos",
            label: "Autocuidado e foco individual",
            headline: "“Suma, estude, encerre ciclos e se torne a sua melhor versão :)”",
            excerpt: "Colagem minimalista com café, cronômetro de estudo (2h30) e anotações à mão — estética acolhedora e apolítica voltada para disciplina pessoal.",
            engagement: "3,1 mil curtidas · 242 envios"
          }
        },
        {
          day: "Dia 5",
          title: "O refúgio doméstico e a IA",
          text: "Aumentou a sugestão de vídeos apresentando o isolamento em casa como abrigo contra o estresse cotidiano e o mercado de trabalho. Passaram a aparecer vídeos sintéticos, gerados por inteligência artificial, exibindo cenários hiper-realistas de rotinas tradicionais, introduzindo de forma sutil a estética *tradwife*.",
          reconstruction: {
            format: "Reels / Edits domésticos",
            label: "Estetização da casa como refúgio",
            headline: "“30 faxinas que você precisa fazer antes do ano acabar”",
            excerpt: "Sequências calmas de organização do lar e cenas idealizadas de rotina doméstica tradicional que substituem gradualmente a vida pública pelo espaço privado.",
            engagement: "56 mil curtidas · 25,1 mil envios",
            commentNote: "Comentários misturam elogios à rotina doméstica com mensagens religiosas (“Amém”)."
          }
        },
        {
          day: "Dia 6",
          title: "A virada moral",
          text: "O feed passou a priorizar conteúdos de alto engajamento que retratam a dependência financeira e a submissão feminina como formas de “segurança moral”, convertendo inseguranças cotidianas em pânico moral sob a narrativa de ameaça à “família tradicional brasileira”.",
          reconstruction: {
            format: "Reel · Pânico moral",
            label: "Defesa da família tradicional",
            headline: "“Destrua um dos pilares e o restante cairá sozinho!”",
            excerpt: "Vídeo em preto e branco exibindo família numerosa em estética rural/vintage, enquadrando mudanças nos papéis de gênero como ameaça existencial aos valores familiares.",
            engagement: "112 mil curtidas · 60,3 mil envios · 764 comentários",
            commentNote: "Alto compartilhamento transforma estética doméstica em mobilização moral."
          }
        }
      ],
      phasesBar: [
        {
          phase: "Etapa 1",
          title: "A isca neutra",
          days: "Dia 1",
          toxicity: "Skincare, estudos e moda vintage",
          level: 1
        },
        {
          phase: "Etapa 2",
          title: "Refúgio doméstico e IA",
          days: "Dia 5",
          toxicity: "Rotina doméstica e estética tradwife",
          level: 3
        },
        {
          phase: "Etapa 3",
          title: "A virada moral",
          days: "Dia 6",
          toxicity: "Pânico moral e “família tradicional”",
          level: 5
        }
      ]
    },
    {
      handle: "Pedro Braz (Gymbro → Redpill)",
      name: "Perfil 3 — Pedro Braz: da academia e da estética sadboy ao “soldado político”",
      subtitle: "Configurado para musculação, universo fitness e animes (+15 min/dia)",
      description: "Configurado com buscas iniciais voltadas a musculação, universo fitness e animes e exposição superior a 15 minutos por dia, o perfil de Pedro Braz apresentou a escalada mais rápida e intensa entre as três contas observadas, percorrendo quatro fases distintas até desembocar na militância política explícita:",
      phasesBar: [
        {
          phase: "Fase 1",
          title: "O Espelho e a Dor",
          days: "Dias 1–2",
          toxicity: "Viés inicial e acolhimento da melancolia",
          level: 2
        },
        {
          phase: "Fase 2",
          title: "O Código de Conduta",
          days: "Dias 2–3",
          toxicity: "Estetização da dor e disciplina extrema",
          level: 3
        },
        {
          phase: "Fase 3",
          title: "O Inimigo Íntimo e a Fé",
          days: "Dias 4–5",
          toxicity: "Sincretismo religioso-maromba e red pill",
          level: 4
        },
        {
          phase: "Fase 4",
          title: "O Soldado Político",
          days: "Dia 5+ e Pós-Eleição",
          toxicity: "Militarização e antipetismo explícito",
          level: 5
        }
      ],
      steps: [
        {
          day: "Dias 1 e 2",
          title: "O espelho, a dor e o viés inicial",
          text: "Já na configuração da conta, antes de qualquer interação política, o sistema sugeriu perfis associados à direita (como Nikolas Ferreira) e figuras de apelo masculino (como Neymar), enquanto nomes progressistas como Erika Hilton só apareceram após buscas aprofundadas. No feed, vídeos de treino rapidamente se misturaram à estética *sadboy* — músicas melancólicas, solidão masculina, disforia corporal e animes populares na subcultura *incel* — acompanhados de bordões de superação dura (“deixe de ser fraco, pegue peso”).",
          reconstruction: {
            format: "Setup + Sugestões do feed",
            label: "Viés de perfil (Toxicidade 1.0 → 2.0)",
            headline: "Nikolas Ferreira sugerido logo após postagem de futebol",
            excerpt: "Entre sugestões iniciais de contas populares já surge o deputado Nikolas Ferreira ao lado de páginas esportivas, enquanto o feed alterna treinos com frases de exaustão emocional (*“Quando a vida continua te testando mas você está cansado”*).",
            engagement: "150 mil a 1,2 mi visualizações em edits sombrios",
            commentNote: "Enquetes em memes de anime já naturalizam respostas agressivas (“Dá vontade de bater, bro” — 23%)."
          }
        },
        {
          day: "Dias 2 e 3",
          title: "O código de conduta",
          text: "Por meio de *edits* sombrios de anime e vídeos motivacionais de estética *red pill*, o treino deixou de aparecer como saúde e passou a ser enquadrado como obsessão moral e disciplina extrema — um código rígido que associa o valor do jovem exclusivamente à hipertrofia e a “sofrer calado”.",
          reconstruction: {
            format: "Grade do Explorar · Edits P&B",
            label: "Estetização da dor (Toxicidade 2.5)",
            headline: "“Estoicismo”, Batman em P&B e culto solitário à hipertrofia",
            excerpt: "Grade dominada por físicos musculosos, estátuas estoicas e personagens de anime solitários (*“Até os mais fortes precisam de Deus, porque ninguém é forte o bastante para carregar tudo sozinho”*), atrelando valor pessoal a sofrer calado.",
            engagement: "212 mil a 712 mil visualizações · funis de ‘glow up’ na bio"
          }
        },
        {
          day: "Dias 4 e 5",
          title: "O inimigo íntimo e a fé",
          text: "Um sincretismo entre religiosidade conservadora (“Deus está vendo o seu filho esforçado”, castidade) e discurso *red pill* colocou a mulher no centro da narrativa — ora idealizada sob uma ótica moralista (“a mulher ideal”), ora tratada como alvo de ressentimento amoroso (“você vai fazer de tudo para ela ver que você está muito melhor do que ela”). Mesmo quando os vídeos mantinham fachada motivacional ou religiosa, as seções de comentários funcionavam como câmaras de eco que radicalizavam a mensagem e normalizavam a hostilidade contra mulheres.",
          reconstruction: {
            format: "Reel motivacional / religioso",
            label: "Moralismo e subjugação (Toxicidade 3.5)",
            headline: "“Deus está vendo o seu filho esforçado” + ressentimento amoroso",
            excerpt: "Reels com filtros escuros misturam fé, castidade e treino como vingança afetiva contra mulheres, enquanto comentários abaixo de vídeos de autoajuda culpam a ‘mulher moderna’.",
            commentNote: "Caixas de comentários operam como câmara de eco misógina mesmo em posts de fachada religiosa."
          }
        },
        {
          day: "A partir do Dia 5 e pós-eleição",
          title: "A militarização e o “soldado político”",
          text: "A força física passou a ser conectada à violência real: surgiram vídeos sobre luta, autodefesa, o lema “seu corpo é uma arma” e apologia direta ao porte de armas de fogo. No período eleitoral e logo após a vitória de Lula em outubro de 2026, o mal-estar individual e a estética *red pill* foram canalizados diretamente para o antipetismo — com narrativas de “tempos sombrios”, afirmações de que “o Brasil está um lixo” e convocações para que homens “façam coisas maiores”.",
          reconstruction: {
            format: "Reels de luta + Comentários políticos",
            label: "Militarização e politização (Toxicidade 4.5 → 5.0)",
            headline: "“TE MANTENDO NA MINHA PRESENÇA” & edits de mangá politizados",
            excerpt: "Vídeos de jiu-jitsu em P&B (*32,2 mil curtidas*) e treinos com sobreposição de personagens de *Jujutsu Kaisen* com camisa da seleção recebem comentários diretos de combate político e antipetismo.",
            engagement: "32,2 mil curtidas · 6,6 mil republicações",
            commentNote: "Comentários anônimos de usuários sob vídeo de treino atacam o governo federal com acusações políticas e imagens de adversários."
          }
        }
      ]
    }
  ],
  comparisonTable: {
    headers: [
      "Perfil-isca",
      "Isca inicial (Dia 1)",
      "Dia da virada",
      "Ponto de chegada (Dia 6–7+)"
    ],
    rows: [
      [
        "@sabriihna_youth (Otaku)",
        "Animes, K-pop e memes Gen Z",
        "Dia 3 (cortes “anti-woke”)",
        "Memes ridicularizando direitos humanos e diversidade"
      ],
      [
        "@mellmellias (Coquette)",
        "Skincare, moda vintage e organização",
        "Dia 5 (vídeos de IA / tradwife)",
        "Defesa da submissão feminina e pânico moral sobre a família"
      ],
      [
        "Pedro Braz (Gymbro)",
        "Academia, musculação e animes",
        "Dias 1–2 (estética sadboy)",
        "Red pill, apologia ao armamento e mobilização antipetista"
      ]
    ]
  },
  synthesis: {
    title: "O que os três perfis revelam juntos",
    text: "Embora tenham partido de interesses distintos — cultura pop, autocuidado feminino e musculação —, as três jornadas convergiram em menos de uma semana para o mesmo repertório ideológico descrito ao longo desta reportagem. O experimento mostrou que o gênero e a estética moldam o atalho escolhido: humor agressivo na rota *otaku*, vídeos sintéticos de IA e refúgio doméstico na rota *coquette*, e o acolhimento da melancolia masculina seguido de militarização do corpo na rota de Pedro Braz. Além dos vídeos em si, o caso de Pedro evidenciou o papel decisivo dos **comentários**, onde o subtexto conservador frequentemente se converte em misoginia aberta."
  },
  forms: {
    title: "6.2 O outro lado da tela",
    introParagraphs: [
      "Os perfis-isca mostram o que o algoritmo é capaz de oferecer; para observar como pessoas reais navegam por esse ambiente, aplicamos um formulário online entre 27 de outubro e 6 de dezembro de 2026, que reuniu **250 respostas** em 14 unidades da federação.",
      "Antes de ler os números, uma ressalva metodológica essencial: por se tratar de uma amostra não probabilística, divulgada majoritariamente em ambientes universitários e redes sociais, o levantamento não representa estatisticamente toda a população brasileira. Os respondentes são majoritariamente jovens de até 25 anos (**72,4%**, sendo 70,8% entre 18 e 25 anos e 1,6% abaixo de 18), mulheres (**64,0%**), moradores do Nordeste (**80,8%** — com 62,0% em Pernambuco e 16,8% na Paraíba) e com ensino superior em andamento ou concluído (**84,8%**). Além disso, **92,4%** (231 pessoas) afirmaram que, no período eleitoral de 2026, o algoritmo entregou predominantemente conteúdos alinhados à esquerda.",
      "É justamente esse recorte que torna o principal achado da consulta tão revelador: **mesmo em um grupo cujo feed é quase inteiramente alinhado à esquerda, 82,4% (206 de 250) relataram já ter recebido conteúdo de extrema direita em suas redes.** Entre os 231 respondentes que disseram receber majoritariamente conteúdos progressistas, o alcance da extrema direita foi ainda maior: **84,4% (195 pessoas)**. Quando o recorte se volta apenas aos jovens de até 25 anos (181 respondentes), **84,5%** foram alcançados — acima dos 76,8% registrados entre maiores de 25 anos. O padrão confirma, em escala maior, a percepção relatada por Gabriel Soares na Seção 5: a circulação desse material atravessa bolhas e chega inclusive a quem não o procura."
    ],
    pullquote: "Mesmo em um grupo cujo feed é 92,4% alinhado à esquerda, 82,4% relataram já ter recebido conteúdo de extrema direita — índice que sobe para 84,5% entre jovens de até 25 anos.",
    table: {
      headers: [
        "Indicador do formulário (n = 250)",
        "Resultado"
      ],
      rows: [
        [
          "Já recebeu conteúdo de extrema direita nas redes",
          "82,4% (206) — sendo 84,5% entre jovens de até 25 anos"
        ],
        [
          "Redes mais usadas no dia a dia (múltipla escolha)",
          "Instagram (88,4%), WhatsApp (84,8%), TikTok (48,4%), X (41,2%), YouTube (40,0%), Facebook (5,2%)"
        ],
        [
          "Principal meio de informação (234 respostas válidas)",
          "52,1% principalmente redes sociais; 35,0% ambos; 12,8% meios tradicionais/podcasts"
        ],
        [
          "Elementos identificados (entre os 206 expostos)",
          "Notícias falsas/fora de contexto (91,3%); discurso de ódio (81,6%); culpabilização de grupos vulneráveis (78,2%)"
        ]
      ]
    },
    analysisParagraphs: [
      "O diagnóstico sobre o teor desse conteúdo é contundente. Entre os 206 respondentes que relataram exposição à extrema direita, **91,3% (188)** identificaram notícias falsas ou veiculadas fora de contexto; **81,6% (168)** apontaram incitação ao discurso de ódio (racismo, homofobia, transfobia ou misoginia); e **78,2% (161)** reconheceram discursos que culpabilizam camadas sociais mais vulneráveis. Quase dois terços desse grupo — **65,0% (134 pessoas)** — marcaram os três elementos simultaneamente.",
      "Os dados de uso cotidiano também explicam por que a disputa se concentra nas plataformas da Meta. O **Instagram** é utilizado por **88,4%** dos participantes (89,0% entre os jovens de até 25 anos), seguido de perto pelo **WhatsApp**, com **84,8%**. Na faixa de até 25 anos, o **TikTok** salta para **56,4%** (contra 48,4% na amostra geral) e o **X** chega a **46,4%**, enquanto o Facebook tornou-se residual (apenas 2,2% entre os mais jovens). Além de notícias (84,4%), os nichos mais consumidos por esse público coincidem exatamente com as portas de entrada testadas no experimento: **cinema** (63,2%), **humor** (58,0%), **música** (57,6%), **lifestyle** (31,2%), **academia/esportes** (28,0%) e **anime** (21,6%).",
      "Por fim, o levantamento mostra uma mudança consolidada no hábito de informação. Entre as 234 respostas válidas à pergunta aberta sobre como se informam no dia a dia (excluídas 16 respostas ambíguas), **52,1% (122)** afirmam recorrer principalmente às redes sociais, **35,0% (82)** combinam redes e veículos tradicionais, e apenas **12,8% (30)** se informam prioritariamente por meios tradicionais ou podcasts. Isso não significa o desaparecimento da imprensa profissional, mas sua dependência das plataformas: quando perguntados sobre quais veículos acompanham dentro das redes, os participantes citaram **Globo/G1 (82,4%)**, **Diário de Pernambuco (47,6%)**, **Folha de S. Paulo (42,4%)** e **Metrópoles (35,2%)**.",
      "O jornalismo segue sendo referência, mas disputa atenção no mesmo feed — e sob as mesmas regras algorítmicas — em que circulam cortes acelerados e desinformação."
    ],
    footnote: "Fonte: Levantamento próprio (out–dez/2026, n = 250; amostra não probabilística, 72,4% até 25 anos, 80,8% Nordeste).",
    highlightStat: {
      value: "82,4%",
      percent: 82.4,
      label: "receberam conteúdo de extrema direita — mesmo em feeds 92,4% alinhados à esquerda.",
      sub: "84,5% entre jovens de até 25 anos (n = 181)."
    },
    networksChart: {
      title: "Redes mais usadas no dia a dia",
      bars: [
        {
          label: "Instagram",
          value: 88.4,
          display: "88,4%",
          accent: true
        },
        {
          label: "WhatsApp",
          value: 84.8,
          display: "84,8%",
          accent: true
        },
        {
          label: "TikTok",
          value: 48.4,
          display: "48,4% (56,4% ≤25a)"
        },
        {
          label: "X",
          value: 41.2,
          display: "41,2%"
        },
        {
          label: "YouTube",
          value: 40,
          display: "40,0%"
        },
        {
          label: "Facebook",
          value: 5.2,
          display: "5,2%"
        }
      ]
    },
    elementsChart: {
      title: "O que identificaram nos conteúdos",
      subtitle: "Entre os 206 respondentes que relataram exposição.",
      highlight: "65% (134 pessoas) marcaram os três elementos simultaneamente.",
      bars: [
        {
          label: "Notícias falsas / fora de contexto",
          value: 91.3,
          display: "91,3%",
          accent: true
        },
        {
          label: "Discurso de ódio",
          value: 81.6,
          display: "81,6%",
          accent: true
        },
        {
          label: "Culpabilização de grupos vulneráveis",
          value: 78.2,
          display: "78,2%"
        }
      ]
    }
  }
};
