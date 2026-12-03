/**
 * PROVA SIMULADA COMPLETA — GCM SALVADOR 2026 (70 QUESTÕES EM PÁGINA ÚNICA)
 * - Divisão rigorosa por módulos e disciplinas conforme o Edital nº 002/2026 (Item 9.4):
 *   Módulo I (28 questões): Língua Portuguesa (10), Raciocínio Lógico-Matemático (10), Informática (8)
 *   Módulo II (42 questões): Direito Constitucional e Civil (10), Direito Penal e Processual Penal (7),
 *   Administração e Políticas Públicas (5), Conhecimentos na Área de Atuação (10), Legislação (10)
 * - Página única sem menu de navegação superior.
 * - Cronômetro, Monitor de Desempenho, Correção Comentada e Painel de Aprovação Oficial.
 */

/* ==========================================================================
   1. METADADOS OFICIAIS DO EDITAL Nº 002/2026 (Item 9.4 e Item 9.13)
   ========================================================================== */
const EDITAL_2026 = {
  totalQuestoes: 70,
  modulos: {
    M1: {
      id: "M1",
      title: "Módulo I — Conhecimentos Básicos",
      totalQuestoes: 28,
      minimoAcertos: 14,
      desc: "28 questões (Língua Portuguesa, Raciocínio Lógico-Matemático e Informática). Mínimo eliminatório: 14 acertos (Item 9.13, alínea a)."
    },
    M2: {
      id: "M2",
      title: "Módulo II — Conhecimentos Específicos",
      totalQuestoes: 42,
      minimoAcertos: 21,
      desc: "42 questões distribuídas em 5 blocos temáticos. Mínimo eliminatório: 21 acertos (Item 9.13, alínea b) e 1º critério de desempate (Item 14.1, alínea a)."
    }
  },
  minimoTotal: 35,
  corteTafTotal: 500,
  tempoOficialTexto: "4 horas e 30 minutos (08h00 às 12h30)"
};

const DISCIPLINES_META = [
  {
    id: "portugues",
    code: "01",
    module: "M1",
    title: "Língua Portuguesa",
    expectedCount: 10,
    anchor: "sec-portugues"
  },
  {
    id: "raciocinioLogico",
    code: "02",
    module: "M1",
    title: "Raciocínio Lógico-Matemático",
    expectedCount: 10,
    anchor: "sec-rlm"
  },
  {
    id: "informatica",
    code: "03",
    module: "M1",
    title: "Informática",
    expectedCount: 8,
    anchor: "sec-informatica"
  },
  {
    id: "constitucionalCivil",
    code: "04",
    module: "M2",
    title: "Noções de Direito Constitucional e Direito Civil",
    expectedCount: 10,
    anchor: "sec-const-civil"
  },
  {
    id: "penalProcessual",
    code: "05",
    module: "M2",
    title: "Noções de Direito Penal e Direito Processual Penal",
    expectedCount: 7,
    anchor: "sec-penal"
  },
  {
    id: "administracaoPoliticas",
    code: "06",
    module: "M2",
    title: "Noções de Administração e Políticas Públicas",
    expectedCount: 5,
    anchor: "sec-adm-pp"
  },
  {
    id: "areaAtuacao",
    code: "07",
    module: "M2",
    title: "Conhecimentos na Área de Atuação",
    expectedCount: 10,
    anchor: "sec-atuacao"
  },
  {
    id: "legislacao",
    code: "08",
    module: "M2",
    title: "Legislação",
    expectedCount: 10,
    anchor: "sec-legislacao"
  }
];

/* ==========================================================================
   2. BANCO COMPLETO DAS 70 QUESTÕES (MESMA QUANTIDADE DO EDITAL POR TEMA/MÓDULO)
   ========================================================================== */
const questionsData = [
  /* ------------------------------------------------------------------------
     MÓDULO I · 01. LÍNGUA PORTUGUESA (10 QUESTÕES: Q01 a Q10)
     ------------------------------------------------------------------------ */
  {
    id: 1,
    module: "M1",
    disciplineId: "portugues",
    topic: "Interpretação de textos argumentativos e métodos de raciocínio",
    reviewConcept: "Em textos argumentativos, a FGV avalia se o candidato distingue a tese central (ideia defendida pelo autor) de distorções por exagero, inversão ou generalização indevida.",
    reviewTip: "Desconfie de alternativas com termos absolutizantes ('sempre', 'exclusivamente', 'nunca') quando o texto apresenta ponderação.",
    contextHtml: "Leia o trecho a seguir:<br><br><em>“A segurança pública municipal não se constrói apenas com resposta imediata a ocorrências já consumadas. Quando a presença preventiva nos espaços públicos se soma ao diálogo constante com escolas, associações de moradores e comerciantes, reduz-se a sensação de abandono e fortalecem-se os vínculos comunitários. O policiamento preventivo, portanto, não substitui a repressão qualificada, mas amplia a eficácia da proteção cidadã.”</em>",
    prompt: "De acordo com a argumentação apresentada no texto, é correto afirmar que",
    options: {
      A: "a atuação preventiva elimina integralmente a necessidade de repressão qualificada.",
      B: "a presença preventiva associada à integração comunitária fortalece a proteção cidadã sem dispensar a repressão qualificada.",
      C: "o diálogo com escolas e comerciantes impede a ocorrência de qualquer conflito urbano.",
      D: "a segurança municipal deve concentrar-se exclusivamente no atendimento posterior às ocorrências.",
      E: "a sensação de abandono aumenta quando há articulação entre poder público e moradores."
    },
    correct: "B",
    wrongFeedback: {
      A: "O texto afirma explicitamente que o policiamento preventivo 'não substitui a repressão qualificada'.",
      C: "O texto fala em reduzir a sensação de abandono e ampliar a eficácia, não em impedir qualquer conflito.",
      D: "O primeiro período critica justamente a visão restrita à resposta posterior a ocorrências.",
      E: "O argumento do texto sustenta o oposto: a presença integrada reduz a sensação de abandono."
    },
    correctExplanation: "O período conclusivo sintetiza a tese central: a atuação preventiva somada ao diálogo comunitário complementa a repressão qualificada e torna a proteção cidadã mais eficaz."
  },
  {
    id: 2,
    module: "M1",
    disciplineId: "portugues",
    topic: "Processos de construção textual e progressão referencial",
    reviewConcept: "Pronomes relativos ('que', 'o qual', 'cujo', 'onde') e pronomes demonstrativos retomam termos anteriores (anáfora) garantindo continuidade e evitando repetições.",
    reviewTip: "Substitua o pronome relativo pelo termo que você suspeita ser o antecedente e releia a oração para testar o encaixe lógico e sintático.",
    contextHtml: "<em>“Durante a vistoria no parque municipal, os agentes identificaram falhas na iluminação da passarela central, <strong>cujo acesso</strong> precisou ser temporariamente isolado para garantir a integridade dos frequentadores.”</em>",
    prompt: "No trecho acima, a expressão destacada “cujo acesso” estabelece relação de posse/pertinência referindo-se diretamente a",
    options: {
      A: "os agentes.",
      B: "a integridade.",
      C: "falhas na iluminação.",
      D: "passarela central.",
      E: "os frequentadores."
    },
    correct: "D",
    wrongFeedback: {
      A: "Não se trata do acesso dos agentes, mas da estrutura física interditada ('o acesso da passarela central').",
      B: "Integridade aparece posteriormente na oração final; 'cujo' retoma termo anterior.",
      C: "O acesso isolado é o da passarela, e não o acesso das falhas.",
      E: "Frequentadores aparece apenas no final do período, após a oração adjetiva."
    },
    correctExplanation: "O pronome relativo 'cujo' liga dois substantivos indicando posse ('o acesso da passarela central'). Concorda em gênero e número com o termo seguinte ('acesso') e retoma o antecedente imediato compatível ('passarela central')."
  },
  {
    id: 3,
    module: "M1",
    disciplineId: "portugues",
    topic: "Marcas de textualidade: coesão, coerência e conectivos",
    reviewConcept: "Conectivos articulam relações lógicas entre orações: causa ('já que', 'visto que'), concessão ('embora', 'conquanto', 'apesar de'), condição ('caso') e finalidade ('para que').",
    reviewTip: "'Embora' + subjuntivo expressa concessão (fato contrário que não impede o principal); 'já que' / 'porque' expressa causa.",
    contextHtml: "<em>“______ o sistema de videomonitoramento estivesse operando em capacidade reduzida durante a madrugada, a equipe de plantão conseguiu localizar o veículo suspeito em poucos minutos.”</em>",
    prompt: "Para manter a coerência lógica e a correção gramatical do período, a lacuna deve ser preenchida por",
    options: {
      A: "Portanto",
      B: "Visto que",
      C: "Embora",
      D: "À medida que",
      E: "Caso"
    },
    correct: "C",
    wrongFeedback: {
      A: "'Portanto' indica conclusão e não cabe no início de oração subordinada com verbo no pretérito imperfeito do subjuntivo ('estivesse').",
      B: "'Visto que' indica causa; operar em capacidade reduzida é um obstáculo, não a causa da localização rápida.",
      D: "'À medida que' indica proporcionalidade simultânea, incompatível com a oposição entre obstáculo e êxito.",
      E: "'Caso' introduz hipótese futura ou eventual, enquanto o enunciado narra um fato já ocorrido ('conseguiu')."
    },
    correctExplanation: "Há clara relação de concessão (expectativa frustrada / obstáculo superado): mesmo com capacidade reduzida ('Embora... estivesse'), a equipe obteve êxito."
  },
  {
    id: 4,
    module: "M1",
    disciplineId: "portugues",
    topic: "Reescritura de frases e manutenção do sentido original",
    reviewConcept: "Na reescritura, a FGV cobra equivalência semântica, respeito à voz verbal (ativa/passiva), regência e pontuação sem alterar sujeito ou tempo verbal indevidamente.",
    reviewTip: "Na passagem da voz ativa para a voz passiva analítica, o objeto direto vira sujeito paciente e o verbo principal assume particípio com auxiliar no mesmo tempo verbal.",
    contextHtml: "Considere a frase original: <em>“A Coordenadoria de Operações encaminhou o relatório detalhado ao comando geral na manhã de segunda-feira.”</em>",
    prompt: "Assinale a reescritura que preserva integralmente o sentido original e a correção gramatical.",
    options: {
      A: "O comando geral encaminhou o relatório detalhado à Coordenadoria de Operações na manhã de segunda-feira.",
      B: "Na manhã de segunda-feira, o relatório detalhado foi encaminhado ao comando geral pela Coordenadoria de Operações.",
      C: "O relatório detalhado será encaminhado pela Coordenadoria de Operações ao comando geral na segunda-feira.",
      D: "Encaminhou-se à Coordenadoria de Operações, na manhã de segunda-feira, o comando geral do relatório detalhado.",
      E: "Na manhã de segunda-feira, foi encaminhando ao comando geral o relatório detalhado pela Coordenadoria."
    },
    correct: "B",
    wrongFeedback: {
      A: "Inverte o agente da ação: o comando geral recebeu o relatório, não o encaminhou.",
      C: "Altera o tempo verbal do pretérito perfeito ('encaminhou') para o futuro do presente ('será encaminhado').",
      D: "Distorce completamente o sentido e a sintaxe da frase original.",
      E: "Usa incorretamente o gerúndio ('foi encaminhando') em vez do particípio ('foi encaminhado') exigido na voz passiva."
    },
    correctExplanation: "A opção B realiza corretamente a transposição para a voz passiva analítica no pretérito perfeito ('foi encaminhado'), mantendo intactos o agente da passiva, o destinatário e a referência temporal."
  },
  {
    id: 5,
    module: "M1",
    disciplineId: "portugues",
    topic: "Domínio vocabular e sentido contextual",
    reviewConcept: "O significado de uma palavra depende do contexto em que aparece. A substituição lexical só é correta quando preserva tanto o sentido quanto a compatibilidade sintática.",
    reviewTip: "Teste a substituição dentro da frase inteira, verificando se a regência (com ou sem preposição) continua válida.",
    contextHtml: "<em>“A postura <strong>ponderada</strong> do agente durante o atendimento evitou que o desentendimento entre os comerciantes tomasse proporções mais graves.”</em>",
    prompt: "Considerando o contexto em que é empregado, o vocábulo destacado “ponderada” tem sentido equivalente a",
    options: {
      A: "impulsiva.",
      B: "equilibrada.",
      C: "omissa.",
      D: "autoritária.",
      E: "hesitante."
    },
    correct: "B",
    wrongFeedback: {
      A: "'Impulsiva' tem sentido oposto ao de calma e reflexão exigidas no controle de conflitos.",
      C: "'Omissa' significa negligente ou ausente, o que não se coaduna com quem evitou o agravamento do conflito.",
      D: "'Autoritária' remete a imposição abusiva, incompatível com 'ponderada'.",
      E: "'Hesitante' indica indecisão ou insegurança, enquanto ponderação indica sensatez e comedimento."
    },
    correctExplanation: "'Ponderada' significa refletida, equilibrada, sensata — característica essencial na atuação preventiva e mediadora de conflitos."
  },
  {
    id: 6,
    module: "M1",
    disciplineId: "portugues",
    topic: "Presença de estrangeirismos e adequação lexical",
    reviewConcept: "Estrangeirismos ainda não aportuguesados costumam ser grafados em itálico ou entre aspas na escrita formal, devendo ser compreendidos pelo uso consagrado sem confusão semântica.",
    reviewTip: "Observe a diferença entre termos estrangeiros incorporados com sentido técnico ('briefing', 'feedback', 'layout', 'checklist') e o contexto da frase.",
    contextHtml: "Leia o período:<br><br><em>“Antes do início da operação em grande evento na orla, a chefia reuniu os supervisores para um rápido <strong>briefing</strong> com o mapa das saídas de emergência.”</em>",
    prompt: "No contexto da administração operacional e da Língua Portuguesa, o estrangeirismo destacado refere-se a",
    options: {
      A: "um relatório financeiro encerrado após a conclusão anual de atividades.",
      B: "uma punição disciplinar aplicada por atraso injustificado na escala.",
      C: "uma reunião breve de alinhamento com instruções e informações essenciais antes da ação.",
      D: "um sistema criptografado utilizado exclusivamente para transmissão de arquivos sigilosos.",
      E: "uma vistoria mecânica periódica nos veículos oficiais de patrulhamento."
    },
    correct: "C",
    wrongFeedback: {
      A: "Balanço posterior é prestação de contas/avaliação posterior, não briefing.",
      B: "Não possui qualquer relação com sanção disciplinar.",
      D: "Refere-se a alinhamento prévio de equipe, não a protocolo criptográfico.",
      E: "Vistoria mecânica de frota não traduz o significado do termo no contexto."
    },
    correctExplanation: "'Briefing' é um anglicismo consagrado no meio institucional e corporativo para designar a instrução ou reunião objetiva de alinhamento prévio de diretrizes antes de uma atividade ou operação."
  },
  {
    id: 7,
    module: "M1",
    disciplineId: "portugues",
    topic: "Classes de palavras e emprego da partícula 'se' (concordância)",
    reviewConcept: "Com verbo transitivo direto (VTD), 'se' é pronome apassivador e o verbo concorda com o sujeito paciente ('Registraram-se os fatos'). Com VTI, VI ou VL, 'se' é índice de indeterminação do sujeito e o verbo fica na 3ª pessoa do singular ('Precisa-se de agentes').",
    reviewTip: "Questão clássica FGV: ache o verbo e veja se há preposição antes do termo seguinte. Sem preposição após VTD = concorda com o plural!",
    contextHtml: "As frases a seguir foram construídas com a partícula <strong>se</strong>.",
    prompt: "Assinale a opção em que a concordância verbal está gramaticalmente INCORRETA segundo a norma-padrão.",
    options: {
      A: "Necessita-se de novos equipamentos de radiocomunicação para os postos.",
      B: "Analisaram-se todas as gravações das câmeras de vigilância.",
      C: "Obedece-se, com rigor, às normas de segurança do prédio público.",
      D: "Aplica-se, diariamente, medidas educativas na área escolar.",
      E: "Confia-se plenamente nos procedimentos adotados pela equipe."
    },
    correct: "D",
    wrongFeedback: {
      A: "Correta: 'necessitar' é transitivo indireto ('de novos equipamentos'); o 'se' indetermina o sujeito e o verbo permanece no singular.",
      B: "Correta: 'analisar' é transitivo direto ('todas as gravações' = sujeito paciente no plural); logo, o verbo vai para o plural ('Analisaram-se').",
      C: "Correta: 'obedecer' é transitivo indireto ('às normas'); o verbo permanece corretamente na 3ª pessoa do singular.",
      E: "Correta: 'confiar' exige preposição 'em' ('nos procedimentos'); sujeito indeterminado, verbo no singular."
    },
    correctExplanation: "Em 'Aplica-se, diariamente, medidas educativas', o verbo 'aplicar' é transitivo direto e 'medidas educativas' é o sujeito paciente no plural (medidas educativas são aplicadas). Pela norma-padrão, o correto seria 'Aplicam-se, diariamente, medidas educativas'."
  },
  {
    id: 8,
    module: "M1",
    disciplineId: "portugues",
    topic: "Organização sintática e emprego dos sinais de pontuação",
    reviewConcept: "Não se separa por vírgula o sujeito do verbo nem o verbo de seu complemento direto, salvo quando houver termo intercalado isolado por duas vírgulas.",
    reviewTip: "Sempre localize o sujeito e o verbo principal: uma única vírgula solta entre eles torna a frase incorreta.",
    contextHtml: "Observe a pontuação empregada nas opções a seguir, todas inspiradas em textos institucionais.",
    prompt: "Assinale a frase cuja pontuação está inteiramente adequada à norma-padrão da Língua Portuguesa.",
    options: {
      A: "Os agentes designados para a praça central, entregaram o relatório ao inspetor.",
      B: "Na última sexta-feira, a equipe de apoio realizou vistorias preventivas nas unidades de saúde.",
      C: "A direção recomendou aos servidores, que registrassem todas as ocorrências no sistema.",
      D: "O novo protocolo de atendimento ao cidadão, trouxe mais agilidade aos postos municipais.",
      E: "Embora estivesse chovendo bastante a ronda noturna percorreu todo o perímetro previsto."
    },
    correct: "B",
    wrongFeedback: {
      A: "Incorreta: separa o sujeito ('Os agentes designados para a praça central') do predicado ('entregaram...') com vírgula simples.",
      C: "Incorreta: separa o verbo ('recomendou') de sua oração objetiva direta ('que registrassem...') sem justificativa.",
      D: "Incorreta: vírgula proibida entre sujeito ('O novo protocolo de atendimento ao cidadão') e verbo ('trouxe').",
      E: "Incorreta: falta a vírgula obrigatória após a oração adverbial concessiva anteposta ('Embora estivesse chovendo bastante,')."
    },
    correctExplanation: "Na alternativa B, o adjunto adverbial de tempo deslocado para o início da frase ('Na última sexta-feira,') está corretamente isolado por vírgula, mantendo intacta a ligação entre sujeito e verbo."
  },
  {
    id: 9,
    module: "M1",
    disciplineId: "portugues",
    topic: "Variação linguística e adequação às situações comunicativas",
    reviewConcept: "A língua possui variedades formais e informais, regionais, técnicas e situacionais. A adequação linguística consiste em escolher o registro apropriado ao interlocutor e ao gênero textual.",
    reviewTip: "Na redação e nos registros oficiais da Administração Pública, exige-se norma-padrão impessoal, clara e sem gírias.",
    contextHtml: "Em um curso de capacitação para lavratura de boletins de ocorrência administrativa, o instrutor advertiu que a expressão coloquial <em>“o pessoal deu um sumiço nas placas”</em> deveria ser reescrita em linguagem compatível com documento oficial.",
    prompt: "Assinale a alternativa que apresenta reescritura formal, objetiva e adequada ao gênero relatório oficial.",
    options: {
      A: "A galera acabou levando embora as placas do local sem avisar ninguém.",
      B: "Constatou-se a subtração das placas de sinalização do referido logradouro.",
      C: "Os caras sumiram com as plaquinhas da rua bem na hora do movimento.",
      D: "Deu ruim lá na esquina porque sumiram com tudo quanto era placa.",
      E: "Foi visto que um pessoal pegou as placas e vazou depressa da praça."
    },
    correct: "B",
    wrongFeedback: {
      A: "'A galera' e 'sem avisar ninguém' mantêm registro coloquial inadequado a documento oficial.",
      C: "Expressões como 'os caras' e 'plaquinhas' pertencem à oralidade informal.",
      D: "'Deu ruim' é gíria totalmente incompatível com a redação oficial.",
      E: "'Vazou depressa' e 'um pessoal' são marcas de informalidade oral."
    },
    correctExplanation: "Documentos oficiais exigem clareza, precisão vocabular, impessoalidade ('Constatou-se') e registro culto formal ('subtração das placas de sinalização do referido logradouro')."
  },
  {
    id: 10,
    module: "M1",
    disciplineId: "portugues",
    topic: "Linguagem denotativa/conotativa e nova ortografia",
    reviewConcept: "Linguagem denotativa emprega palavras em sentido literal/objetivo; linguagem conotativa usa sentido figurado/metafórico. Na ortografia vigente, não se usa acento diferencial em 'para' (verbo), 'pelo' (substantivo) e paroxítonas com ditongos abertos 'ei'/'oi' ('ideia', 'heroico').",
    reviewTip: "Combine dois filtros: (1) verifique o sentido literal sem metáforas e (2) confira se a grafia respeita o Acordo Ortográfico.",
    contextHtml: "Analise as frases a seguir quanto ao emprego da linguagem literal (denotativa) e às regras da nova ortografia.",
    prompt: "Assinale a opção que apresenta linguagem exclusivamente denotativa E grafia integralmente correta segundo a ortografia vigente.",
    options: {
      A: "A equipe abraçou uma idéia inovadora para iluminar os caminhos obscuros do bairro.",
      B: "O inspetor afirmou que a segurança da praça é a menina dos olhos da nova gestão.",
      C: "A corporação mantém o diálogo como ponte de ouro para acalmar os ânimos da comunidade.",
      D: "O guarda civil verificou o cadeado do portão principal e registrou a ocorrência no livro.",
      E: "A central de monitoramento enxerga com olhos de águia todos os vôos suspeitos na região."
    },
    correct: "D",
    wrongFeedback: {
      A: "Apresenta metáfora ('caminhos obscuros') e erro ortográfico pós-reforma em 'idéia' (correto: 'ideia').",
      B: "Emprega linguagem conotativa ('menina dos olhos').",
      C: "Emprega metáfora ('ponte de ouro' e 'acalmar os ânimos').",
      E: "Usa linguagem figurada ('olhos de águia') e acento circunflexo abolido em 'vôos' (correto: 'voos')."
    },
    correctExplanation: "A alternativa D expressa uma sequência objetiva de ações reais, sem metáforas (denotação), com todas as palavras grafadas corretamente conforme o Acordo Ortográfico vigente."
  },

  /* ------------------------------------------------------------------------
     MÓDULO I · 02. RACIOCÍNIO LÓGICO-MATEMÁTICO (10 QUESTÕES: Q11 a Q20)
     ------------------------------------------------------------------------ */
  {
    id: 11,
    module: "M1",
    disciplineId: "raciocinioLogico",
    topic: "Proposições compostas e equivalências lógicas",
    reviewConcept: "Uma condicional (P → Q) possui duas equivalências principais cobradas pela FGV: a contrapositiva (¬Q → ¬P) e a disjunção equivalente (¬P ∨ Q).",
    reviewTip: "Para fazer a contrapositiva de 'Se A, então B', inverta a ordem das duas partes e negue ambas: 'Se não B, então não A'.",
    contextHtml: "Considere verdadeira a proposição: <em>“Se há patrulhamento ostensivo na praça, então a sensação de segurança aumenta.”</em>",
    prompt: "Uma proposição logicamente equivalente à frase apresentada é:",
    options: {
      A: "Se a sensação de segurança aumenta, então há patrulhamento ostensivo na praça.",
      B: "Se não há patrulhamento ostensivo na praça, então a sensação de segurança não aumenta.",
      C: "Se a sensação de segurança não aumenta, então não há patrulhamento ostensivo na praça.",
      D: "Há patrulhamento ostensivo na praça e a sensação de segurança não aumenta.",
      E: "Não há patrulhamento ostensivo na praça e a sensação de segurança aumenta."
    },
    correct: "C",
    wrongFeedback: {
      A: "A recíproca (Q → P) não é equivalente à condicional original (P → Q).",
      B: "A inversa (¬P → ¬Q) também não mantém a tabela-verdade equivalente.",
      D: "Na verdade, P ∧ ¬Q representa a negação da condicional, e não sua equivalência.",
      E: "Conjunção não equivale à implicação lógica original."
    },
    correctExplanation: "Pela regra da contrapositiva, P → Q ≡ ¬Q → ¬P. Logo, 'Se há patrulhamento ostensivo na praça, então a sensação de segurança aumenta' equivale a 'Se a sensação de segurança não aumenta, então não há patrulhamento ostensivo na praça'."
  },
  {
    id: 12,
    module: "M1",
    disciplineId: "raciocinioLogico",
    topic: "Negação de proposições categóricas e compostas",
    reviewConcept: "Na lógica proposicional, nega-se uma conjunção 'A e B' aplicando De Morgan: 'não A ou não B'. E nega-se 'Todos' com 'Pelo menos um ... não' (ou 'Algum ... não').",
    reviewTip: "Nunca troque 'Todo A é B' por 'Nenhum A é B' na negação! A negação de 'Todo' é 'Existe ao menos um que não'.",
    contextHtml: "Considere a afirmação: <em>“Todos os agentes de serviço concluíram o curso e receberam o novo colete.”</em>",
    prompt: "Considerando que essa afirmação seja FALSA, é necessariamente verdadeiro concluir que",
    options: {
      A: "nenhum agente de serviço concluiu o curso nem recebeu o novo colete.",
      B: "todos os agentes de serviço não concluíram o curso ou não receberam o novo colete.",
      C: "pelo menos um agente de serviço não concluiu o curso ou não recebeu o novo colete.",
      D: "nenhum agente de serviço concluiu o curso, mas todos receberam o novo colete.",
      E: "pelo menos um agente concluiu o curso e recebeu o novo colete."
    },
    correct: "C",
    wrongFeedback: {
      A: "Trocar 'Todos' por 'Nenhum' é o erro mais comum em negação de quantificadores.",
      B: "Basta um único contraexemplo para falsificar uma proposição universal; não é preciso que 'todos' falhem.",
      D: "Não há base lógica para concluir que todos receberam o colete.",
      E: "Isso poderia até acontecer sem tornar a frase original falsa; a negação exige falha de ao menos uma condição para ao menos um agente."
    },
    correctExplanation: "Negar a universal 'Para todo x, (C(x) ∧ R(x))' gera a existencial 'Existe ao menos um x tal que ¬C(x) ∨ ¬R(x)' — isto é, pelo menos um agente não concluiu o curso ou não recebeu o novo colete."
  },
  {
    id: 13,
    module: "M1",
    disciplineId: "raciocinioLogico",
    topic: "Problemas de raciocínio dedutivo e ordenação lógica",
    reviewConcept: "Questões de ordenação testam organização de restrições em posições fixas (1º ao 5º). Anote posições exatas primeiro, depois encaixe blocos inseparáveis e desigualdades.",
    reviewTip: "Desenhe 5 espaços numerados (1º _ 2º _ 3º _ 4º _ 5º _) e elimine posições impossíveis até sobrar uma única sequência.",
    contextHtml: "Cinco viaturas — Alfa, Bravo, Charlie, Delta e Eco — deixaram a base em horários diferentes (da 1ª à 5ª a sair). Sabe-se que:<br>• Bravo foi a 2ª viatura a sair.<br>• Charlie saiu imediatamente antes de Delta.<br>• Alfa saiu depois de Delta.<br>• Eco não foi a última a sair.",
    prompt: "Com base exclusivamente nessas informações, é correto afirmar que",
    options: {
      A: "Charlie foi a 1ª viatura a sair.",
      B: "Delta foi a 3ª viatura a sair.",
      C: "Eco foi a 1ª viatura a sair.",
      D: "Alfa foi a 4ª viatura a sair.",
      E: "Delta foi a última viatura a sair."
    },
    correct: "C",
    wrongFeedback: {
      A: "Se Charlie fosse a 1ª, Delta (imediatamente depois) teria de ser a 2ª, mas a 2ª posição já pertence a Bravo.",
      B: "Como Charlie sai imediatamente antes de Delta e Bravo ocupa a 2ª posição, o par [Charlie, Delta] só cabe nas posições 3ª e 4ª ou 4ª e 5ª. Como Alfa vem depois de Delta, Delta não pode ser 5ª; logo Delta é a 4ª, não a 3ª.",
      D: "Alfa saiu depois de Delta (que está na 4ª posição), portanto Alfa foi a 5ª (última).",
      E: "Delta precisa deixar espaço depois dela para Alfa, logo não pode ser a 5ª."
    },
    correctExplanation: "Fixando Bravo na 2ª posição, o bloco consecutivo [Charlie, Delta] só pode ocupar (3ª, 4ª) ou (4ª, 5ª). Como Alfa saiu após Delta, Delta é no máximo 4ª. Assim: 3ª = Charlie, 4ª = Delta e 5ª = Alfa. Sobra a 1ª posição exclusivamente para Eco."
  },
  {
    id: 14,
    module: "M1",
    disciplineId: "raciocinioLogico",
    topic: "Conjuntos e suas operações (Diagramas lógicos)",
    reviewConcept: "Para dois conjuntos A e B dentro de um universo U, vale a relação fundamental: n(A ∪ B) = n(A) + n(B) − n(A ∩ B), sendo n(U) = n(A ∪ B) + n(nenhum).",
    reviewTip: "Subtraia primeiro quem não pertence a nenhum dos dois conjuntos; depois some os totais individuais e subtraia a união para achar a interseção.",
    contextHtml: "Em um treinamento da Guarda Civil Municipal com 60 participantes, verificou-se que:<br>• 34 participantes praticam corrida;<br>• 28 participantes praticam natação;<br>• 10 participantes não praticam nenhuma dessas duas modalidades.",
    prompt: "O número de participantes que praticam simultaneamente corrida e natação é",
    options: {
      A: "8.",
      B: "10.",
      C: "12.",
      D: "14.",
      E: "16."
    },
    correct: "C",
    wrongFeedback: {
      A: "Valor incorreto: resulta de somar 10 no lugar inadequado ou erro de subtração.",
      B: "10 é o total de participantes que não praticam nenhuma das modalidades, não a interseção.",
      D: "Se a interseção fosse 14, a união seria 34 + 28 − 14 = 48, totalizando 58 participantes (faltariam 2 para 60).",
      E: "Com interseção 16, o total seria 34 + 28 − 16 + 10 = 56, diferente de 60."
    },
    correctExplanation: "Dos 60 participantes, 10 não praticam nenhuma modalidade; logo, 60 − 10 = 50 praticam ao menos uma. Aplicando n(C ∪ N) = n(C) + n(N) − n(C ∩ N): 50 = 34 + 28 − x ⇒ 50 = 62 − x ⇒ x = 12."
  },
  {
    id: 15,
    module: "M1",
    disciplineId: "raciocinioLogico",
    topic: "Unidades de medida: distância e tempo",
    reviewConcept: "Converter corretamente unidades antes de dividir ou multiplicar evita quase todos os erros nessa matéria: 1 km = 1.000 m; 1 h = 60 min.",
    reviewTip: "Transforme quilômetros em metros multiplicando por 1.000 antes de dividir pelos minutos.",
    contextHtml: "Durante uma ronda a pé em parque urbano, uma equipe percorreu um trajeto contínuo de <strong>1,8 km</strong> em exatamente <strong>15 minutos</strong>, mantendo ritmo constante.",
    prompt: "A velocidade média dessa equipe durante o percurso, expressa em metros por minuto (m/min), foi igual a",
    options: {
      A: "90 m/min.",
      B: "100 m/min.",
      C: "110 m/min.",
      D: "120 m/min.",
      E: "150 m/min."
    },
    correct: "D",
    wrongFeedback: {
      A: "90 m/min em 15 minutos resultaria em apenas 1.350 m (1,35 km).",
      B: "100 m/min em 15 minutos resultaria em 1.500 m (1,5 km).",
      C: "110 m/min em 15 minutos resultaria em 1.650 m (1,65 km).",
      E: "150 m/min em 15 minutos resultaria em 2.250 m (2,25 km)."
    },
    correctExplanation: "Convertendo a distância para metros: 1,8 km = 1,8 × 1.000 = 1.800 metros. Dividindo pelo tempo de 15 minutos: 1.800 ÷ 15 = 120 metros por minuto."
  },
  {
    id: 16,
    module: "M1",
    disciplineId: "raciocinioLogico",
    topic: "Álgebra básica: sistemas e problemas do primeiro grau",
    reviewConcept: "Problemas com duas quantidades desconhecidas e dois totais (quantidade total e valor total) resolvem-se montando um sistema de duas equações do 1º grau.",
    reviewTip: "Isole a variável que você NÃO quer achar (ex.: M = 40 − G) e substitua diretamente na equação do valor para ir direto à resposta.",
    contextHtml: "Para equipar o efetivo, um setor adquiriu exatamente 40 coletes balísticos apenas nos tamanhos M e G, gastando o total de R$ 48.700,00. Sabe-se que cada colete tamanho M custou R$ 1.150,00 e cada colete tamanho G custou R$ 1.300,00.",
    prompt: "A quantidade de coletes de tamanho G adquirida nessa compra foi",
    options: {
      A: "15.",
      B: "16.",
      C: "18.",
      D: "20.",
      E: "22."
    },
    correct: "C",
    wrongFeedback: {
      A: "Se G = 15, então M = 25; o custo seria 25 × 1.150 + 15 × 1.300 = 28.750 + 19.500 = R$ 48.250,00.",
      B: "Se G = 16, então M = 24; o custo seria 24 × 1.150 + 16 × 1.300 = R$ 48.400,00.",
      D: "Se G = 20, então M = 20; o custo seria 20 × 1.150 + 20 × 1.300 = R$ 49.000,00.",
      E: "22 é a quantidade de coletes do tamanho M (40 − 18), e não do tamanho G."
    },
    correctExplanation: "Sendo M + G = 40, temos M = 40 − G. Substituindo na equação do gasto: 1.150(40 − G) + 1.300G = 48.700 ⇒ 46.000 − 1.150G + 1.300G = 48.700 ⇒ 150G = 2.700 ⇒ G = 18 coletes."
  },
  {
    id: 17,
    module: "M1",
    disciplineId: "raciocinioLogico",
    topic: "Porcentagem e juros simples",
    reviewConcept: "Nos juros simples, os juros são calculados sempre sobre o capital inicial: J = C · i · t, e o montante final é M = C + J.",
    reviewTip: "Confira se a taxa 'i' e o tempo 't' estão na mesma unidade temporal (ambos ao mês ou ambos ao ano) antes de multiplicar.",
    contextHtml: "Um servidor investiu um capital de R$ 4.000,00 sob o regime de juros simples, à taxa de 1,5% ao mês, durante exatamente 8 meses.",
    prompt: "Ao final dos 8 meses, o montante total acumulado nessa aplicação foi de",
    options: {
      A: "R$ 4.240,00.",
      B: "R$ 4.360,00.",
      C: "R$ 4.480,00.",
      D: "R$ 4.520,00.",
      E: "R$ 4.600,00."
    },
    correct: "C",
    wrongFeedback: {
      A: "R$ 4.240,00 corresponde a apenas 4 meses de juros (R$ 240,00).",
      B: "R$ 4.360,00 corresponde a apenas 6 meses de juros (R$ 360,00).",
      D: "Valor incorreto: 8 × 1,5% = 12%, e 12% de 4.000 é 480, não 520.",
      E: "R$ 4.600,00 equivaleria a 15% acumulados (10 meses a 1,5% a.m.)."
    },
    correctExplanation: "Em juros simples: J = C · i · t = 4.000 × 0,015 × 8 = 60 × 8 = R$ 480,00. Logo, o montante é M = C + J = 4.000 + 480 = R$ 4.480,00."
  },
  {
    id: 18,
    module: "M1",
    disciplineId: "raciocinioLogico",
    topic: "Sequências e progressão aritmética (PA)",
    reviewConcept: "Em uma Progressão Aritmética (PA), cada termo soma uma razão constante r ao anterior. Fórmula do termo geral: aₙ = a₁ + (n − 1) · r.",
    reviewTip: "Cuidado clássico: para chegar ao 9º termo a partir do 1º, você soma a razão 8 vezes (n − 1), e não 9 vezes!",
    contextHtml: "Para preparar-se para o Teste de Aptidão Física (TAF), um candidato correu 2.200 metros na 1ª semana de treinos e passou a aumentar a distância percorrida em exatos 150 metros a cada nova semana.",
    prompt: "Mantendo essa progressão, na 9ª semana de treinos o candidato correrá",
    options: {
      A: "3.100 metros.",
      B: "3.250 metros.",
      C: "3.400 metros.",
      D: "3.550 metros.",
      E: "3.700 metros."
    },
    correct: "C",
    wrongFeedback: {
      A: "3.100 metros corresponde à 7ª semana (2.200 + 6 × 150).",
      B: "3.250 metros corresponde à 8ª semana (2.200 + 7 × 150).",
      D: "3.550 metros resulta do erro de multiplicar 150 por 9 em vez de (9 − 1) = 8.",
      E: "3.700 metros corresponderia à 11ª semana."
    },
    correctExplanation: "Trata-se de uma PA com primeiro termo a₁ = 2.200 m e razão r = 150 m. Para n = 9: a₉ = 2.200 + (9 − 1) × 150 = 2.200 + 8 × 150 = 2.200 + 1.200 = 3.400 metros."
  },
  {
    id: 19,
    module: "M1",
    disciplineId: "raciocinioLogico",
    topic: "Geometria básica e relações métricas no triângulo retângulo",
    reviewConcept: "A diagonal de um retângulo de lados a e b forma um triângulo retângulo com os dois lados adjacentes, obedecendo ao Teorema de Pitágoras: d² = a² + b².",
    reviewTip: "Reconheça múltiplos da trinca pitagórica (3, 4, 5): multiplicar todos por 6 gera (18, 24, 30) instantaneamente!",
    contextHtml: "Uma praça municipal tem formato perfeitamente retangular, com dimensões de 24 metros de comprimento por 18 metros de largura. Será construída uma faixa tática em linha reta ligando dois vértices opostos (a diagonal da praça).",
    prompt: "O comprimento exato dessa faixa retilínea será de",
    options: {
      A: "28 metros.",
      B: "30 metros.",
      C: "32 metros.",
      D: "36 metros.",
      E: "42 metros."
    },
    correct: "B",
    wrongFeedback: {
      A: "28² = 784, diferente de 24² + 18² = 900.",
      C: "32² = 1.024, maior que 900.",
      D: "36 é o dobro de 18, não a hipotenusa.",
      E: "42 metros é simplesmente a soma 24 + 18 (percurso pelas bordas, não a diagonal)."
    },
    correctExplanation: "Pelo Teorema de Pitágoras: d² = 24² + 18² = 576 + 324 = 900 ⇒ d = √900 = 30 metros (equivalente ao triângulo 3-4-5 multiplicado por 6)."
  },
  {
    id: 20,
    module: "M1",
    disciplineId: "raciocinioLogico",
    topic: "Princípios de contagem e noção de probabilidade",
    reviewConcept: "Probabilidade = (número de casos favoráveis) / (número total de casos possíveis). Quando a ordem de escolha em uma dupla não importa, usa-se combinação simples C(n, 2) = n(n−1)/2.",
    reviewTip: "Calcule primeiro o total de duplas possíveis com C(8,2) e depois o total de duplas mistas pelo princípio multiplicativo (5 × 3).",
    contextHtml: "Em um posto operacional estão escalados 5 guardas experientes e 3 recém-formados (8 servidores no total). Uma dupla de serviço será sorteada ao acaso entre todos os 8 servidores disponíveis.",
    prompt: "A probabilidade de a dupla sorteada ser formada por exatamente 1 guarda experiente e 1 recém-formado é",
    options: {
      A: "8/28.",
      B: "12/28.",
      C: "15/28.",
      D: "15/56.",
      E: "18/28."
    },
    correct: "C",
    wrongFeedback: {
      A: "8 é a soma (5 + 3), e não o produto das escolhas independentes (5 × 3).",
      B: "12 não corresponde a 5 × 3 = 15 casos favoráveis.",
      D: "56 é o arranjo (8 × 7), em que a ordem importa; como a dupla é não ordenada, o total é C(8,2) = 28.",
      E: "Não há 18 combinações mistas entre 5 experientes e 3 recém-formados."
    },
    correctExplanation: "Total de duplas possíveis sem ordem: C(8, 2) = (8 × 7) / 2 = 28. Duplas com 1 experiente e 1 recém-formado: 5 × 3 = 15. Portanto, P = 15/28."
  },

  /* ------------------------------------------------------------------------
     MÓDULO I · 03. INFORMÁTICA (8 QUESTÕES: Q21 a Q28)
     ------------------------------------------------------------------------ */
  {
    id: 21,
    module: "M1",
    disciplineId: "informatica",
    topic: "Arquivos digitais e formato PDF",
    reviewConcept: "Extensões identificam o tipo de arquivo: .docx (texto Word), .xlsx (planilha Excel), .pdf (documento portátil que preserva layout entre sistemas), .png/.jpg (imagens) e .csv (dados tabulares em texto separado por vírgulas/ponto e vírgula).",
    reviewTip: "O formato PDF (Portable Document Format) tem como principal vantagem manter a formatação fiel independentemente do sistema operacional ou programa visualizador.",
    contextHtml: "Um inspetor precisa enviar um manual operacional formatado com tabelas, brasão e margens padronizadas para que dezenas de servidores visualizem o documento exatamente com a mesma aparência em computadores, tablets e celulares, sem risco de desconfiguração por falta de fontes instaladas.",
    prompt: "Considerando os principais padrões de arquivos digitais, o formato mais adequado para essa finalidade é",
    options: {
      A: "TXT.",
      B: "CSV.",
      C: "PDF.",
      D: "MP3.",
      E: "BMP."
    },
    correct: "C",
    wrongFeedback: {
      A: "TXT armazena apenas texto puro, sem formatação, imagens ou tabelas estruturadas.",
      B: "CSV armazena dados tabulares simples separados por delimitadores, sem layout gráfico.",
      D: "MP3 é um padrão de compressão de áudio.",
      E: "BMP é um formato de imagem bitmap sem recursos de documento multipágina pesquisável."
    },
    correctExplanation: "O formato PDF (Portable Document Format) foi concebido exatamente para preservar layout, fontes, imagens e paginação de forma uniforme em qualquer dispositivo."
  },
  {
    id: 22,
    module: "M1",
    disciplineId: "informatica",
    topic: "Sistema operacional Windows: janelas, arquivos e atalhos",
    reviewConcept: "No ambiente Windows, atalhos agilizam operações cotidianas: Win+E abre o Explorador de Arquivos, Win+L bloqueia a sessão do usuário, Alt+Tab alterna janelas e Ctrl+Z desfaz.",
    reviewTip: "No Explorador de Arquivos, a seta para cima na barra de endereço sobe para a pasta imediatamente superior (pasta-pai), diferente da seta para a esquerda (voltar ao histórico).",
    contextHtml: "Ao sair rapidamente de sua mesa de trabalho em uma repartição pública utilizando sistema operacional Windows, o servidor precisa bloquear imediatamente a tela da estação de trabalho sem encerrar os programas abertos.",
    prompt: "Assinale o atalho de teclado padrão do Windows utilizado especificamente para bloquear a sessão do computador.",
    options: {
      A: "Tecla Windows + D.",
      B: "Tecla Windows + L.",
      C: "Tecla Windows + E.",
      D: "Ctrl + Alt + Tab.",
      E: "Alt + F4."
    },
    correct: "B",
    wrongFeedback: {
      A: "Win + D exibe ou oculta a Área de Trabalho (minimiza janelas), mas não bloqueia a sessão.",
      C: "Win + E abre o Explorador de Arquivos.",
      D: "Ctrl + Alt + Tab exibe a lista persistente de janelas abertas para alternância.",
      E: "Alt + F4 fecha a janela ativa (ou abre opções de desligamento na Área de Trabalho)."
    },
    correctExplanation: "No Windows, o atalho Tecla Windows + L ('Lock') bloqueia imediatamente o computador, exigindo senha/autenticação para retorno e preservando os aplicativos abertos."
  },
  {
    id: 23,
    module: "M1",
    disciplineId: "informatica",
    topic: "Editores de texto (MS Word): estilos, controle de alterações e substituição",
    reviewConcept: "No MS Word BR, 'Estilos' permitem padronizar títulos e parágrafos em lote e gerar sumário automático; 'Controlar Alterações' registra inserções/exclusões para revisão colaborativa; 'Localizar e Substituir' usa Ctrl+U.",
    reviewTip: "Lembre o trio de atalhos no Word BR: Ctrl+L (Localizar), Ctrl+U (Substituir), Ctrl+N (Negrito) e Ctrl+S (Sublinhado — e NÃO Salvar, que é Ctrl+B!).",
    contextHtml: "Durante a revisão coletiva de um regimento interno no MS Word BR, um assessor precisa fazer edições no texto de modo que todas as exclusões, inserções e modificações fiquem visíveis e rastreáveis para aprovação posterior da chefia.",
    prompt: "O recurso nativo do MS Word indicado especificamente para essa tarefa denomina-se",
    options: {
      A: "Pincel de Formatação.",
      B: "Limpar Toda a Formatação.",
      C: "Controlar Alterações.",
      D: "Quebra de Seção.",
      E: "Mala Direta."
    },
    correct: "C",
    wrongFeedback: {
      A: "O Pincel de Formatação apenas copia atributos visuais (fonte, cor, tamanho) de um trecho para outro.",
      B: "Limpar Toda a Formatação remove apenas estilos visuais aplicados ao texto selecionado.",
      D: "Quebra de Seção divide o documento para configurar páginas/cabeçalhos distintos.",
      E: "Mala Direta gera documentos personalizados em lote a partir de uma lista de dados."
    },
    correctExplanation: "O recurso 'Controlar Alterações' (guia Revisão) marca visualmente cada inserção, exclusão ou alteração de formatação com identificação de autor e data, permitindo aceitar ou rejeitar alterações individualmente."
  },
  {
    id: 24,
    module: "M1",
    disciplineId: "informatica",
    topic: "Editores de texto (MS Word): manipulação de arquivos, proteção e cabeçalhos",
    reviewConcept: "No MS Word, o cabeçalho e o rodapé repetem informações nas páginas (com opção de 'Primeira Página Diferente' ou desvinculação por seções); além disso, é possível proteger documentos com senha contra abertura ou edição.",
    reviewTip: "Para colocar numeração ou cabeçalho diferente a partir de determinada página no Word, insira uma Quebra de Seção (Próxima Página) e desmarque 'Vincular ao Anterior'.",
    contextHtml: "Um servidor redige um processo administrativo no MS Word BR com 20 páginas e deseja que a capa (página 1) NÃO exiba o cabeçalho institucional presente nas páginas 2 a 20.",
    prompt: "Na guia Cabeçalho e Rodapé do MS Word BR, a opção direta que permite ocultar automaticamente o cabeçalho na página 1 sem afetar o restante do mesmo documento é",
    options: {
      A: "Vincular ao Anterior.",
      B: "Primeira Página Diferente.",
      C: "Hifenização Automática.",
      D: "Espaçamento Entre Linhas.",
      E: "Marcas de Parágrafo."
    },
    correct: "B",
    wrongFeedback: {
      A: "'Vincular ao Anterior' controla a herança entre seções distintas (já pressupõe quebra de seção).",
      C: "Hifenização refere-se à divisão silábica ao fim das linhas.",
      D: "Ajusta apenas a altura entre linhas do parágrafo.",
      E: "Apenas exibe caracteres não imprimíveis (espaços, quebras de linha)."
    },
    correctExplanation: "A caixa de seleção 'Primeira Página Diferente', disponível em Ferramentas de Cabeçalho e Rodapé, permite criar um cabeçalho/rodapé exclusivo (ou em branco) para a página inicial da seção."
  },
  {
    id: 25,
    module: "M1",
    disciplineId: "informatica",
    topic: "Planilhas eletrônicas (MS Excel): fórmulas e referências",
    reviewConcept: "No Excel BR, toda fórmula começa com '=' (ou '+', convertido para '='). O cifrão ($) trava linha e/ou coluna na cópia (referência absoluta: $B$1). A função SE testa uma condição: =SE(teste; se_verdadeiro; se_falso).",
    reviewTip: "Na cópia de fórmulas, se o endereço tem '$' na frente da letra ($A1) a coluna fica travada; com '$' na frente do número (A$1) a linha fica travada.",
    contextHtml: "Em uma planilha do MS Excel BR, a célula <strong>A1</strong> contém o valor 10, <strong>A2</strong> contém 20, e <strong>B1</strong> contém o multiplicador fixo 3. Um servidor digitou na célula <strong>C1</strong> a fórmula <code>=A1*$B$1</code> e a copiou (arrastou pela alça de preenchimento) diretamente para a célula <strong>C2</strong>.",
    prompt: "Após a cópia, a fórmula resultante em C2 e o valor exibido nessa célula serão, respectivamente,",
    options: {
      A: "=A2*$B$2 e 0.",
      B: "=A2*$B$1 e 60.",
      C: "=A1*$B$1 e 30.",
      D: "=B2*$B$1 e 0.",
      E: "=A2*B2 e 20."
    },
    correct: "B",
    wrongFeedback: {
      A: "Como há '$' antes do número 1 em '$B$1', a referência à linha 1 fica travada e não muda para 2.",
      C: "Como 'A1' não possui '$', ao descer uma linha ela se ajusta relativamente para 'A2'.",
      D: "A cópia desceu na mesma coluna C (de C1 para C2), portanto a coluna A não muda para B.",
      E: "A referência '$B$1' é absoluta tanto na coluna quanto na linha, permanecendo '$B$1'."
    },
    correctExplanation: "'A1' é referência relativa (ao descer 1 linha vira 'A2'); '$B$1' é referência absoluta (permanece fixa em 'B1'). Logo, C2 recebe '=A2*$B$1', calculando 20 × 3 = 60."
  },
  {
    id: 26,
    module: "M1",
    disciplineId: "informatica",
    topic: "Planilhas eletrônicas (MS Excel): filtros, proteção e atualização",
    reviewConcept: "Filtros (Ctrl+Shift+L) exibem apenas linhas que atendem a critérios sem apagar dados; a proteção de planilha bloqueia edição de células marcadas como bloqueadas; e F9 recalcula fórmulas.",
    reviewTip: "Para ordenar ou filtrar corretamente, evite células mescladas dentro da tabela de dados.",
    contextHtml: "Ao utilizar uma pasta de trabalho extensa no MS Excel 2016 BR com modo de cálculo configurado como 'Manual', um analista alterou diversos números em células de entrada e precisa forçar a atualização imediata de todas as fórmulas.",
    prompt: "Qual tecla (ou combinação) do MS Excel BR é utilizada para calcular/atualizar todas as planilhas das pastas de trabalho abertas?",
    options: {
      A: "F2.",
      B: "F5.",
      C: "F9.",
      D: "Ctrl + Esc.",
      E: "Tab."
    },
    correct: "C",
    wrongFeedback: {
      A: "F2 edita a célula ativa.",
      B: "F5 abre a caixa de diálogo 'Ir para'.",
      D: "Ctrl + Esc abre o Menu Iniciar do Windows.",
      E: "Tab avança o cursor para a célula à direita."
    },
    correctExplanation: "No MS Excel BR, a tecla F9 executa o recálculo imediato de todas as fórmulas nas pastas de trabalho abertas (e Shift+F9 recalcula apenas a planilha ativa)."
  },
  {
    id: 27,
    module: "M1",
    disciplineId: "informatica",
    topic: "Internet, navegadores, URLs e velocidades de transmissão",
    reviewConcept: "Banda/taxa de transmissão costuma ser medida em Mbps (megabits por segundo), enquanto tamanho de arquivo é medido em MB (megabytes). Como 1 byte = 8 bits, 100 Mbps ≈ 12,5 MB/s no máximo teórico.",
    reviewTip: "Atenção máxima em provas FGV à letra 'b' minúscula (bits) vs. 'B' maiúscula (Bytes): 1 Byte = 8 bits!",
    contextHtml: "Sobre conceitos gerais de Internet, navegadores e transferência de dados, analise as afirmativas a seguir:<ol class='question-statements'><li><strong>I.</strong> Realizar <em>upload</em> significa enviar arquivos ou dados do computador local do usuário para um servidor remoto na rede.</li><li><strong>II.</strong> A navegação anônima (privativa) em navegadores impede que o provedor de internet e os servidores acessados identifiquem o endereço IP do computador.</li><li><strong>III.</strong> O protocolo HTTPS utiliza camada criptográfica (TLS/SSL) para proteger os dados trafegados entre o navegador e o servidor.</li></ol>",
    prompt: "Está correto o que se afirma em",
    options: {
      A: "I, apenas.",
      B: "II, apenas.",
      C: "I e III, apenas.",
      D: "II e III, apenas.",
      E: "I, II e III."
    },
    correct: "C",
    wrongFeedback: {
      A: "Além de I, a afirmativa III sobre o protocolo HTTPS também está integralmente correta.",
      B: "A afirmativa II é falsa: a navegação anônima apenas não salva histórico, cookies e formulários localmente no navegador — ela não oculta o IP para provedores ou sites.",
      D: "A afirmativa II está incorreta; quem mascara IP/tráfego na rede são recursos como VPN, não a aba anônima.",
      E: "A afirmativa II é falsa pelo motivo exposto: navegação privativa é um recurso local do navegador."
    },
    correctExplanation: "Upload (I) é o envio de dados da máquina local para a rede/servidor; HTTPS (III) acrescenta criptografia TLS/SSL ao HTTP. Já o modo anônimo (II) apenas evita registro local de histórico/cookies, não anonimiza o tráfego perante provedores ou sites."
  },
  {
    id: 28,
    module: "M1",
    disciplineId: "informatica",
    topic: "Segurança da informação: ameaças, senhas, tokens e criptografia",
    reviewConcept: "Phishing engana o usuário com mensagens/páginas falsas para capturar credenciais; Ransomware sequestra/criptografa arquivos exigindo resgate; Autenticação Multifator (MFA/2FA) exige ao menos dois fatores distintos (algo que sabe, algo que tem, algo que é).",
    reviewTip: "Combinações comuns da MFA: Senha (algo que sabe) + Token/Código no celular (algo que tem) ou Biometria (algo que é).",
    contextHtml: "Um servidor recebeu um e-mail supostamente enviado pelo suporte de TI solicitando que clicasse em um link urgente para 'confirmar sua senha funcional antes do bloqueio da conta'. Ao verificar o remetente e o domínio do link, percebeu tratar-se de tentativa fraudulenta de captura de credenciais.",
    prompt: "Essa técnica de ataque baseada em engenharia social para enganar a vítima e obter dados confidenciais denomina-se",
    options: {
      A: "Phishing.",
      B: "Backup incremental.",
      C: "Firewall.",
      D: "Desfragmentação.",
      E: "Token físico."
    },
    correct: "A",
    wrongFeedback: {
      B: "Backup incremental é uma estratégia legítima de cópia de segurança de arquivos modificados.",
      C: "Firewall é um mecanismo de proteção que filtra o tráfego de rede conforme regras.",
      D: "Desfragmentação reorganiza blocos de arquivos em discos magnéticos para desempenho.",
      E: "Token físico é um dispositivo legítimo de autenticação em dois fatores."
    },
    correctExplanation: "Phishing consiste no envio de comunicações fraudulentas (e-mail, SMS, links ou sites clonados) que imitam instituições legítimas para induzir o usuário a revelar senhas ou dados sensíveis."
  },

  /* ------------------------------------------------------------------------
     MÓDULO II · 04. NOÇÕES DE DIREITO CONSTITUCIONAL E DIREITO CIVIL (10 QUESTÕES: Q29 a Q38)
     ------------------------------------------------------------------------ */
  {
    id: 29,
    module: "M2",
    disciplineId: "constitucionalCivil",
    topic: "Direito Constitucional: Inviolabilidade de domicílio (Art. 5º, XI)",
    reviewConcept: "Art. 5º, XI, CF/88: A casa é asilo inviolável do indivíduo; ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.",
    reviewTip: "Memorize: Flagrante, Desastre e Socorro = QUALQUER HORA (dia ou noite); Ordem Judicial = SOMENTE DURANTE O DIA.",
    contextHtml: "Durante patrulhamento noturno às 23h30 em bairro de Salvador, agentes recebem informação anônima não confirmada de que no interior de certa residência haveria objetos furtados dias antes, sem haver mandado judicial, sem consentimento do morador e sem situação visual de flagrante delito, desastre ou pedido de socorro.",
    prompt: "À luz do Art. 5º, inciso XI, da Constituição Federal de 1988, quanto ao ingresso forçado nessa residência durante a noite, é correto afirmar que",
    options: {
      A: "é permitido a qualquer hora do dia ou da noite diante de mera denúncia anônima.",
      B: "é vedado sem consentimento do morador, pois fora das hipóteses de flagrante delito, desastre ou socorro o ingresso sem consentimento exigiria determinação judicial, a ser cumprida durante o dia.",
      C: "é permitido à noite desde que autorizado por escrito pela chefia imediata da Guarda Municipal.",
      D: "é permitido durante a noite mediante mandado judicial, sendo vedado apenas aos domingos.",
      E: "somente é permitido após prévia autorização do Ministério Público, independentemente de juiz."
    },
    correct: "B",
    wrongFeedback: {
      A: "Denúncia anônima isolada sem elementos concretos de flagrante delito não autoriza invasão domiciliar.",
      C: "Autoridade administrativa não pode expedir ordem de busca domiciliar (reserva de jurisdição).",
      D: "Determinação judicial só pode ser cumprida sem consentimento durante o DIA (CF, Art. 5º, XI).",
      E: "A CF exige determinação judicial (juiz competente), não do Ministério Público."
    },
    correctExplanation: "Nos termos do Art. 5º, XI, da CF/88, sem consentimento do morador só se ingressa à noite em flagrante delito, desastre ou para prestar socorro. Mandado judicial exige cumprimento durante o dia."
  },
  {
    id: 30,
    module: "M2",
    disciplineId: "constitucionalCivil",
    topic: "Direito Constitucional: Remédios constitucionais (Art. 5º)",
    reviewConcept: "Habeas Corpus protege liberdade de locomoção; Habeas Data assegura conhecimento/retificação de informações pessoais em bancos públicos; Mandado de Segurança protege direito líquido e certo não amparado por HC ou HD.",
    reviewTip: "Mandado de Segurança tem caráter residual: se não envolve prisão/locomoção (HC) nem acesso/retificação de dados pessoais (HD), e há prova pré-constituída, é MS!",
    contextHtml: "Candidata aprovada dentro do número de vagas imediatas em concurso público apresentou toda a documentação exigida pelo edital no prazo regulamentar, mas teve sua posse negada por ato ilegal da autoridade administrativa competente, comprovado documentalmente de plano.",
    prompt: "Conforme o Art. 5º da Constituição Federal, a ação constitucional cabível para tutelar esse direito líquido e certo é",
    options: {
      A: "Habeas Data.",
      B: "Habeas Corpus.",
      C: "Mandado de Segurança.",
      D: "Ação Popular.",
      E: "Mandado de Injunção."
    },
    correct: "C",
    wrongFeedback: {
      A: "Habeas Data destina-se exclusivamente ao acesso ou retificação de registros pessoais em bancos de dados governamentais ou de caráter público.",
      B: "Habeas Corpus protege exclusivamente a liberdade de locomoção.",
      D: "Ação Popular visa anular ato lesivo ao patrimônio público, moralidade administrativa, meio ambiente ou patrimônio histórico.",
      E: "Mandado de Injunção supre falta de norma regulamentadora que inviabilize direitos constitucionais."
    },
    correctExplanation: "Art. 5º, LXIX, CF/88: Conceder-se-á mandado de segurança para proteger direito líquido e certo, não amparado por habeas corpus ou habeas data, quando o responsável pela ilegalidade ou abuso de poder for autoridade pública."
  },
  {
    id: 31,
    module: "M2",
    disciplineId: "constitucionalCivil",
    topic: "Direito Constitucional: Competências dos Municípios e Guardas Municipais",
    reviewConcept: "Art. 30, CF/88 define competências municipais (legislar sobre interesse local, suplementar legislação federal/estadual no que couber). Art. 144, § 8º prevê que os Municípios poderão constituir guardas municipais destinadas à proteção de seus bens, serviços e instalações, conforme dispuser a lei.",
    reviewTip: "Lembre também da jurisprudência do STF (Tema 656/RE 608.588 e ADPF 995): guardas municipais integram o Sistema Único de Segurança Pública e exercem policiamento ostensivo comunitário e preventivo dentro dos limites legais/constitucionais.",
    contextHtml: "A Câmara de Vereadores de determinado município pretende editar lei municipal dispondo sobre assuntos de segurança urbana e proteção do patrimônio público local, respeitando a repartição de competências da Constituição Federal.",
    prompt: "À luz dos Arts. 30 e 144, § 8º, da Constituição Federal de 1988, é correto afirmar que os Municípios",
    options: {
      A: "não possuem competência legislativa própria, aplicando-se apenas leis estaduais e federais.",
      B: "têm competência para legislar sobre assuntos de interesse local e podem constituir guardas municipais destinadas à proteção de seus bens, serviços e instalações, conforme dispuser a lei.",
      C: "podem editar leis penais tipificando novos crimes contra bens municipais.",
      D: "estão impedidos de legislar em caráter suplementar sobre qualquer matéria administrativa.",
      E: "devem submeter toda lei municipal à sanção prévia do Governador do Estado."
    },
    correct: "B",
    wrongFeedback: {
      A: "O Art. 30, I e II, da CF/88 assegura expressamente autonomia legislativa municipal sobre interesse local e caráter suplementar.",
      C: "Legislar sobre Direito Penal é competência privativa da União (Art. 22, I, CF/88).",
      D: "O Art. 30, II permite expressamente suplementar a legislação federal e estadual no que couber.",
      E: "Pela autonomia federativa dos entes (Art. 18, CF/88), projetos da Câmara são submetidos ao Prefeito, nunca ao Governador."
    },
    correctExplanation: "O Art. 30, I e II, confere ao Município competência para legislar sobre interesse local e suplementar normas federais/estaduais no que couber; já o Art. 144, § 8º, faculta a criação de guardas municipais conforme dispuser a lei."
  },
  {
    id: 32,
    module: "M2",
    disciplineId: "constitucionalCivil",
    topic: "Direito Constitucional: Administração Pública e Acumulação de Cargos (Art. 37)",
    reviewConcept: "Art. 37, XVI, CF/88 proíbe acumulação remunerada de cargos públicos, EXCETO quando houver compatibilidade de horários: a) dois de professor; b) um de professor com outro técnico ou científico; c) dois cargos/empregos privativos de profissionais de saúde, com profissões regulamentadas.",
    reviewTip: "Guarda Civil Municipal não é cargo de professor, nem de saúde, nem técnico/científico exigindo formação especializada específica — atenção aos limites constitucionais!",
    contextHtml: "Joana é servidora pública efetiva ocupante do cargo de enfermeira (profissão de saúde regulamentada) em um hospital estadual. Ela pretende prestar novo concurso público e acumular os proventos do vínculo estadual com outro cargo efetivo, existindo compatibilidade integral de horários.",
    prompt: "Conforme o Art. 37, inciso XVI, da Constituição Federal de 1988, existindo compatibilidade de horários, Joana poderá acumular licitamente seu cargo de enfermeira com",
    options: {
      A: "qualquer outro cargo público administrativo de nível médio.",
      B: "dois outros cargos privativos de profissionais de saúde, totalizando três vínculos.",
      C: "outro cargo privativo de profissional de saúde, com profissão regulamentada.",
      D: "um cargo efetivo de auditor fiscal municipal.",
      E: "qualquer cargo em comissão, mantendo simultaneamente a jornada integral em ambos."
    },
    correct: "C",
    wrongFeedback: {
      A: "A Constituição não permite acumular cargo de saúde com cargo administrativo comum de nível médio.",
      B: "O limite constitucional na alínea 'c' é de apenas DOIS cargos ou empregos privativos de profissionais de saúde.",
      D: "Auditor fiscal não configura profissão regulamentada de saúde nem cargo de magistério.",
      E: "Cargo em comissão exige dedicação integral nos termos da lei e não autoriza acumulação remunerada irrestrita com cargo efetivo incompatível."
    },
    correctExplanation: "Nos termos do Art. 37, XVI, alínea 'c', da CF/88, é lícita a acumulação remunerada de dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas, desde que haja compatibilidade de horários."
  },
  {
    id: 33,
    module: "M2",
    disciplineId: "constitucionalCivil",
    topic: "Direito Constitucional: Poder Judiciário, CNJ e Funções Essenciais à Justiça",
    reviewConcept: "O Conselho Nacional de Justiça (CNJ, Art. 103-B, CF) é órgão de controle da atuação administrativa e financeira do Poder Judiciário (composto por 15 membros), sem exercer função jurisdicional. Ministério Público, Advocacia Pública/Privada e Defensoria Pública são Funções Essenciais à Justiça.",
    reviewTip: "CNJ controla administração e deveres funcionais de juízes, mas NUNCA julga mérito de processos judiciais nem reforma sentenças.",
    contextHtml: "Sobre o Poder Judiciário, o Conselho Nacional de Justiça (CNJ) e as Funções Essenciais à Justiça na Constituição Federal de 1988, analise as afirmativas:<ol class='question-statements'><li><strong>I.</strong> Compete ao CNJ o controle da atuação administrativa e financeira do Poder Judiciário e do cumprimento dos deveres funcionais dos juízes, não podendo, contudo, rever decisões judiciais de mérito como instância recursal.</li><li><strong>II.</strong> O Ministério Público é instituição permanente, essencial à função jurisdicional do Estado, incumbindo-lhe a defesa da ordem jurídica, do regime democrático e dos interesses sociais e individuais indisponíveis.</li><li><strong>III.</strong> A Defensoria Pública é instituição permanente, essencial à função jurisdicional do Estado, incumbindo-lhe a orientação jurídica, a promoção dos direitos humanos e a defesa dos necessitados, de forma integral e gratuita.</li></ol>",
    prompt: "Está correto o que se afirma em",
    options: {
      A: "I, apenas.",
      B: "II, apenas.",
      C: "I e II, apenas.",
      D: "II e III, apenas.",
      E: "I, II e III."
    },
    correct: "E",
    wrongFeedback: {
      A: "As afirmativas II e III reproduzem fielmente os Arts. 127 e 134 da Constituição Federal.",
      B: "I e III também estão corretas conforme Arts. 103-B, § 4º e 134 da CF/88.",
      C: "III também reproduz literalmente o Art. 134 da CF/88 sobre a Defensoria Pública.",
      D: "I também está correta quanto à competência exclusivamente administrativa/correicional do CNJ."
    },
    correctExplanation: "Todas as três proposições refletem fielmente a Constituição Federal: Art. 103-B, § 4º (CNJ), Art. 127 (Ministério Público) e Art. 134 (Defensoria Pública)."
  },
  {
    id: 34,
    module: "M2",
    disciplineId: "constitucionalCivil",
    topic: "Direito Civil: LINDB — Vigência da lei no tempo e integração (Art. 1º e 4º)",
    reviewConcept: "LINDB (Decreto-Lei nº 4.657/1942): Salvo disposição contrária, a lei começa a vigorar em todo o país 45 dias depois de oficialmente publicada (e em 3 meses no exterior). Quando a lei for omissa, o juiz decidirá de acordo com a analogia, os costumes e os princípios gerais de direito (Art. 4º).",
    reviewTip: "Atenção aos prazos da LINDB: Brasil = 45 dias (se omissa); Estados estrangeiros (quando admitida obrigatoriedade) = 3 meses.",
    contextHtml: "Determinada lei ordinária federal foi publicada regularmente no Diário Oficial da União sem conter cláusula específica indicando a data de início de sua vigência nem menção a entrada em vigor imediata.",
    prompt: "De acordo com a Lei de Introdução às Normas do Direito Brasileiro (LINDB), essa lei começará a vigorar em todo o país",
    options: {
      A: "na data de sua publicação.",
      B: "15 dias após a publicação.",
      C: "30 dias após a publicação.",
      D: "45 dias depois de oficialmente publicada.",
      E: "90 dias depois de oficialmente publicada."
    },
    correct: "D",
    wrongFeedback: {
      A: "Só vigora na data da publicação se a própria lei assim dispuser expressamente.",
      B: "15 dias não é o prazo supletivo previsto no Art. 1º da LINDB.",
      C: "30 dias não corresponde à vacatio legis legal supletiva da LINDB.",
      E: "3 meses (90 dias) é o prazo de vigência nos Estados estrangeiros (Art. 1º, § 1º, LINDB), não no território nacional."
    },
    correctExplanation: "Nos termos do Art. 1º da LINDB, salvo disposição contrária, a lei começa a vigorar em todo o país 45 (quarenta e cinco) dias depois de oficialmente publicada."
  },
  {
    id: 35,
    module: "M2",
    disciplineId: "constitucionalCivil",
    topic: "Direito Civil: Pessoas naturais, incapacidade e emancipação",
    reviewConcept: "Pelo Código Civil (Art. 3º e Art. 4º, redação dada pelo Estatuto da Pessoa com Deficiência — Lei 13.146/15): são absolutamente incapazes APENAS os menores de 16 anos. Entre 16 e 18 anos são relativamente incapazes, cessando a incapacidade aos 18 anos ou pela emancipação (Art. 5º).",
    reviewTip: "Lembre-se da emancipação voluntária dos pais: menor com 16 anos completos, por instrumento público, independentemente de homologação judicial.",
    contextHtml: "Lucas, com 16 anos completos, pretende tornar-se civilmente capaz antes da maioridade para gerir negócios próprios, contando com a concordância de ambos os pais, sem qualquer conflito familiar.",
    prompt: "Segundo o Código Civil brasileiro, a cessação da incapacidade de Lucas por concessão voluntária dos pais ocorrerá mediante",
    options: {
      A: "instrumento público, independentemente de homologação judicial.",
      B: "instrumento particular simples com duas testemunhas, dispensado registro.",
      C: "sentença judicial obrigatória em ação de jurisdição contenciosa.",
      D: "declaração verbal perante o Conselho Tutelar.",
      E: "impossibilidade jurídica, pois o Código Civil veda emancipação antes dos 17 anos."
    },
    correct: "A",
    wrongFeedback: {
      B: "O Art. 5º, parágrafo único, I, do CC exige instrumento público (escritura pública), não bastando instrumento particular.",
      C: "A sentença judicial é exigida quando o menor está sob tutela ou há suprimento judicial; na concessão dos pais, dispensa-se homologação judicial.",
      D: "Conselho Tutelar não tem competência para conceder emancipação civil.",
      E: "A emancipação voluntária exige 16 anos completos (não 17)."
    },
    correctExplanation: "Art. 5º, parágrafo único, inciso I, do Código Civil: cessará, para os menores, a incapacidade pela concessão dos pais, ou de um deles na falta do outro, mediante instrumento público, independentemente de homologação judicial, se o menor tiver dezesseis anos completos."
  },
  {
    id: 36,
    module: "M2",
    disciplineId: "constitucionalCivil",
    topic: "Direito Civil: Dos bens públicos (Arts. 98 a 103, CC)",
    reviewConcept: "O Art. 99 do Código Civil divide os bens públicos em: I — de uso comum do povo (rios, mares, estradas, ruas e praças); II — de uso especial (edifícios ou terrenos destinados a serviço ou estabelecimento da administração pública); III — dominicais (patrimônio das pessoas jurídicas de direito público como objeto de direito pessoal ou real).",
    reviewTip: "Bens de uso comum e uso especial são INALIENÁVEIS enquanto conservarem essa qualificação (podem ser desafetados para dominicais e então alienados na forma da lei). Nenhum bem público está sujeito a usucapião!",
    contextHtml: "O Município de Salvador possui uma praça arborizada aberta à população em geral, uma sede administrativa onde funciona uma unidade da Guarda Civil Municipal e um terreno urbano sem destinação pública específica integrado ao patrimônio municipal disponível.",
    prompt: "Conforme a classificação do Art. 99 do Código Civil, esses três bens são classificados, respectivamente, como",
    options: {
      A: "bem de uso especial, bem dominical e bem de uso comum do povo.",
      B: "bem de uso comum do povo, bem de uso especial e bem dominical.",
      C: "bem dominical, bem de uso comum do povo e bem de uso especial.",
      D: "bem de uso comum do povo, bem dominical e bem de uso especial.",
      E: "bem privado de interesse público, bem de uso especial e bem dominical."
    },
    correct: "B",
    wrongFeedback: {
      A: "A ordem está invertida: praça é uso comum; prédio da repartição é uso especial; terreno sem destinação é dominical.",
      C: "A praça pública aberta à coletividade não é bem dominical.",
      D: "A sede onde funciona serviço público administrativo é bem de uso especial, e não dominical.",
      E: "Os bens pertencentes às pessoas jurídicas de direito público interno são bens públicos (Art. 98, CC)."
    },
    correctExplanation: "Art. 99 do CC: praças, ruas e praias são bens de uso comum do povo (inciso I); edifícios aplicados a serviços/estabelecimentos públicos são bens de uso especial (inciso II); terras ou bens sem destinação pública específica compõem os bens dominicais (inciso III)."
  },
  {
    id: 37,
    module: "M2",
    disciplineId: "constitucionalCivil",
    topic: "Direito Civil: Negócio jurídico, nulidade vs. anulabilidade e prescrição",
    reviewConcept: "Art. 104, CC: A validade do negócio jurídico requer agente capaz; objeto lícito, possível, determinado ou determinável; forma prescrita ou não defesa em lei. Coação moral, erro, dolo e fraude contra credores tornam o negócio ANULÁVEL (Art. 171), enquanto incapacidade absoluta, objeto ilícito ou simulação geram NULIDADE absoluta (Art. 166/167).",
    reviewTip: "Dica rápida: Vícios de consentimento (erro, dolo, coação moral, estado de perigo, lesão) = ANULÁVEL. Simulação ou objeto ilícito = NULO.",
    contextHtml: "Sobre os defeitos e a invalidade do negócio jurídico disciplinados no Código Civil, um servidor celebrou contrato de compra e venda de equipamento particular enganado por manobra fraudulenta intencional (dolo) do vendedor, que ocultou grave defeito essencial do objeto.",
    prompt: "Segundo o Código Civil, o negócio jurídico celebrado com vício resultante de dolo é",
    options: {
      A: "nulo de pleno direito, insuscetível de confirmação pelas partes.",
      B: "inexistente, produzindo efeitos apenas na esfera penal.",
      C: "anulável, sujeito ao prazo decadencial de 4 anos para propositura da ação anulatória.",
      D: "plenamente válido e irretratável, não cabendo anulação civil.",
      E: "nulo apenas se houver prejuízo superior ao valor do imóvel público."
    },
    correct: "C",
    wrongFeedback: {
      A: "Negócios viciados por dolo não são nulos, mas anuláveis (Art. 171, II, CC), admitindo confirmação (Art. 172).",
      B: "Há manifestação de vontade, embora viciada; trata-se de plano de validade (anulabilidade), não de inexistência.",
      D: "O Art. 145 e Art. 171, II, do CC asseguram expressamente a anulabilidade do negócio viciado por dolo essencial.",
      E: "Não existe tal requisito patrimonial no Código Civil."
    },
    correctExplanation: "Conforme os Arts. 171, II, e 178, II, do Código Civil, é anulável o negócio jurídico por vício resultante de erro, dolo, coação, estado de perigo, lesão ou fraude contra credores, sendo de 4 anos o prazo de decadência para pleitear-lhe a anulação."
  },
  {
    id: 38,
    module: "M2",
    disciplineId: "constitucionalCivil",
    topic: "Direito Civil: Responsabilidade civil, dano moral e dever de reparar",
    reviewConcept: "Arts. 186 e 927, CC: Aquele que, por ação ou omissão voluntária, negligência ou imprudência, violar direito e causar dano a outrem, ainda que exclusivamente moral, comete ato ilícito e fica obrigado a repará-lo. Legítima defesa e exercício regular de direito não constituem atos ilícitos (Art. 188).",
    reviewTip: "Lembre que o dano exclusivamente moral é indenizável (Art. 186, parte final, e CF Art. 5º, V e X), não dependendo de prejuízo financeiro direto.",
    contextHtml: "Durante manobra de estacionamento em via urbana, o motorista particular de uma empresa privada colidiu por imprudência contra um automóvel regularmente estacionado, causando avarias materiais e lesões leves ao ocupante, que pleiteou reparação civil pelos danos patrimoniais e morais.",
    prompt: "À luz da disciplina da responsabilidade civil no Código Civil, é correto afirmar que",
    options: {
      A: "o dano exclusivamente moral não gera dever de indenizar, exigindo-se sempre prejuízo financeiro comprovado.",
      B: "a responsabilidade civil exclui condutas praticadas por imprudência ou negligência, exigindo dolo direto.",
      C: "aquele que, por ação culposa (imprudência), viola direito e causa dano material e moral a outrem comete ato ilícito e fica obrigado a repará-lo.",
      D: "a obrigação de reparar o dano desaparece se o agente não tiver antecedentes criminais.",
      E: "a responsabilidade civil é idêntica e sempre depende de prévia condenação criminal transitada em julgado."
    },
    correct: "C",
    wrongFeedback: {
      A: "O Art. 186 do CC inclui expressamente 'ainda que exclusivamente moral' no conceito de ato ilícito indenizável.",
      B: "O Art. 186 contempla tanto o dolo ('ação ou omissão voluntária') quanto a culpa ('negligência ou imprudência').",
      D: "Antecedentes criminais não excluem o dever civil de indenizar.",
      E: "A responsabilidade civil é independente da criminal (Art. 935, CC)."
    },
    correctExplanation: "Nos termos combinados dos Arts. 186 e 927 do Código Civil, quem, por ação ou omissão voluntária, negligência ou imprudência, violar direito e causar dano material ou exclusivamente moral a outrem comete ato ilícito e responde pela reparação."
  },

  /* ------------------------------------------------------------------------
     MÓDULO II · 05. NOÇÕES DE DIREITO PENAL E DIREITO PROCESSUAL PENAL (7 QUESTÕES: Q39 a Q45)
     ------------------------------------------------------------------------ */
  {
    id: 39,
    module: "M2",
    disciplineId: "penalProcessual",
    topic: "Direito Penal: Princípio da reserva legal e lei penal no tempo",
    reviewConcept: "Art. 5º, XXXIX e XL, CF/88 e Art. 2º, CP: Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal. A lei penal NÃO retroagirá, salvo para beneficiar o réu (abolitio criminis ou novatio legis in mellius).",
    reviewTip: "Lei penal posterior mais grave NUNCA alcança fatos anteriores; lei penal posterior mais benéfica retroage inclusive após trânsito em julgado!",
    contextHtml: "Em janeiro de determinado ano, Caio praticou conduta tipificada em lei então vigente com pena de reclusão de 2 a 6 anos. Meses depois, antes do julgamento definitivo, entrou em vigor nova lei reduzindo a pena desse mesmo delito para 1 a 3 anos de detenção.",
    prompt: "À luz do Código Penal e da Constituição Federal sobre a aplicação da lei penal no tempo, é correto afirmar que a lei posterior",
    options: {
      A: "não se aplicará a Caio, pois vige absolutamente o princípio da lei do tempo do crime.",
      B: "retroagirá para beneficiar Caio, aplicando-se a pena mais branda de 1 a 3 anos de detenção.",
      C: "somente se aplicaria se Caio ainda não tivesse sido denunciado pelo Ministério Público.",
      D: "só retroage se for publicada antes da citação do réu no processo penal.",
      E: "combinará automaticamente os trechos mais severos da lei antiga com os da lei nova."
    },
    correct: "B",
    wrongFeedback: {
      A: "A regra do tempus regit actum comporta exceção expressa constitucional para lei posterior mais benéfica.",
      C: "Pelo Art. 2º, parágrafo único, do CP, a lei mais benigna aplica-se inclusive aos fatos já decididos por sentença condenatória transitada em julgado.",
      D: "Não existe marco temporal vinculado à citação para impedir a retroatividade benéfica.",
      E: "A jurisprudência consolidada (Súmula 501 do STJ) veda a combinação de leis penais para criar uma terceira lei híbrida."
    },
    correctExplanation: "Conforme o Art. 5º, XL, da CF/88 e o Art. 2º, parágrafo único, do Código Penal, a lei posterior que de qualquer modo favorecer o agente aplica-se aos fatos anteriores, mesmo que já haja sentença condenatória irrecorrível."
  },
  {
    id: 40,
    module: "M2",
    disciplineId: "penalProcessual",
    topic: "Direito Penal: Tentativa, desistência voluntária e arrependimento eficaz",
    reviewConcept: "Art. 14, II (Tentativa: crime não se consuma por circunstâncias alheias à vontade do agente). Art. 15 (Desistência voluntária: desiste de prosseguir; Arrependimento eficaz: impede a consumação) — em ambos do Art. 15, o agente só responde pelos atos já praticados!",
    reviewTip: "Fórmula de Frank: 'Quero prosseguir, mas não posso' = Tentativa; 'Posso prosseguir, mas não quero' = Desistência voluntária.",
    contextHtml: "Com intenção inicial de subtrair equipamentos do interior de um galpão municipal à noite, Roberto arrombou o cadeado externo (causando dano ao patrimônio) e entrou no pátio. Contudo, antes de tocar em qualquer equipamento e sem ter sido avistado por ninguém nem acionado alarme, desistiu livremente do furto por temor moral e foi embora.",
    prompt: "Considerando os institutos da tentativa e da desistência voluntária previstos no Código Penal, Roberto responderá",
    options: {
      A: "por furto qualificado tentado, com redução obrigatória de um a dois terços.",
      B: "por furto consumado, diante da invasão do imóvel público.",
      C: "apenas pelos atos já praticados (dano), configurando-se desistência voluntária.",
      D: "por arrependimento posterior, tendo a pena reduzida na terceira fase.",
      E: "por crime impossível por absoluta ineficácia do meio."
    },
    correct: "C",
    wrongFeedback: {
      A: "Como a interrupção decorreu da própria vontade do agente (e não de circunstância alheia), afasta-se a tentativa.",
      B: "Não houve subtração ou inversão da posse dos equipamentos.",
      D: "O arrependimento posterior (Art. 16, CP) ocorre APÓS a consumação, mediante reparação do dano ou restituição da coisa.",
      E: "O meio empregado (arrombamento do cadeado) era idôneo, não havendo crime impossível (Art. 17, CP)."
    },
    correctExplanation: "Nos termos do Art. 15 do Código Penal, o agente que, voluntariamente, desiste de prosseguir na execução só responde pelos atos já praticados — no caso, o dano causado ao cadeado arrombado, ficando afastada a tentativa de furto."
  },
  {
    id: 41,
    module: "M2",
    disciplineId: "penalProcessual",
    topic: "Direito Penal: Excludentes de ilicitude e legítima defesa",
    reviewConcept: "Art. 23, CP: Não há crime quando o agente pratica o fato em estado de necessidade, legítima defesa, estrito cumprimento de dever legal ou exercício regular de direito (observado o excesso doloso ou culposo). Art. 25, CP: Legítima defesa exige reação moderada com meios necessários a agressão injusta, atual ou iminente, a direito próprio ou de outrem.",
    reviewTip: "Na prova da FGV, lembre: agressão PASSADA não autoriza legítima defesa (seria vingança), e agressão FUTURA remota também não (deve ser atual ou iminente).",
    contextHtml: "Durante atendimento de ocorrência em unidade pública de saúde, um cidadão em surto avançou contra uma técnica de enfermagem empunhando barra de ferro para golpeá-la. Imediatamente, um guarda civil municipal empregou técnica de imobilização estritamente necessária e proporcional para conter o agressor e cessar o ataque.",
    prompt: "À luz dos Arts. 23 e 25 do Código Penal, a conduta do guarda civil encontra-se amparada pela excludente de ilicitude denominada",
    options: {
      A: "estado de necessidade putativo por erro de proibição inevitável.",
      B: "legítima defesa de terceiro.",
      C: "exercício regular de direito privado sem dever funcional.",
      D: "inexigibilidade de conduta diversa como excludente de tipicidade.",
      E: "arrependimento eficaz pela contenção proporcional."
    },
    correct: "B",
    wrongFeedback: {
      A: "Havia agressão humana injusta e atual, o que caracteriza legítima defesa (não estado de necessidade contra perigo não humano ou erro imaginário).",
      C: "A proteção imediata à integridade física de vítima sob agressão injusta atual amolda-se à legítima defesa de terceiro (Art. 25, CP) cumulada ao dever funcional de proteção.",
      D: "Inexigibilidade de conduta diversa é causa de exclusão da culpabilidade, não da tipicidade ou ilicitude.",
      E: "Arrependimento eficaz diz respeito ao iter criminis do autor de um crime, não à defesa de vítima."
    },
    correctExplanation: "Art. 25, CP: Entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem (legítima defesa de terceiro)."
  },
  {
    id: 42,
    module: "M2",
    disciplineId: "penalProcessual",
    topic: "Direito Penal: Crimes contra a Administração Pública (Concussão vs. Corrupção Passiva)",
    reviewConcept: "Nos crimes funcionais contra a Administração: Concussão (Art. 316, CP) = EXIGIR vantagem indevida; Corrupção passiva (Art. 317, CP) = SOLICITAR, RECEBER ou ACEITAR promessa de vantagem indevida; Prevaricação (Art. 319, CP) = retardar/deixar de praticar ato de ofício por interesse ou sentimento pessoal.",
    reviewTip: "Foco absoluto no verbo do tipo penal: EXIGIU (imposição/constrangimento) = Concussão; SOLICITOU/PEDIU/RECEBEU = Corrupção Passiva.",
    contextHtml: "Durante abordagem fiscalizatória em via pública, servidor municipal investido em função pública impôs intimidação ao comerciante ambulante e dele <strong>exigiu</strong> a entrega imediata de R$ 500,00 para não apreender suas mercadorias, em razão da função pública que exercia.",
    prompt: "Com base apenas nos fatos narrados e no Código Penal, a conduta do servidor configura crime de",
    options: {
      A: "corrupção passiva privilegiada.",
      B: "concussão.",
      C: "prevaricação.",
      D: "advocacia administrativa.",
      E: "condescendência criminosa."
    },
    correct: "B",
    wrongFeedback: {
      A: "Na corrupção passiva (Art. 317), o verbo é solicitar, receber ou aceitar promessa — e a privilegiada ocorre quando o servidor cede a pedido ou influência de outrem (§ 2º).",
      C: "Prevaricação (Art. 319) ocorre por sentimento ou interesse pessoal sem exigência/negociação de vantagem indevida.",
      D: "Advocacia administrativa (Art. 321) consiste em patrocinar interesse privado perante a administração pública valendo-se da qualidade de funcionário.",
      E: "Condescendência criminosa (Art. 320) é deixar de responsabilizar subordinado por indulgência."
    },
    correctExplanation: "Art. 316, caput, do Código Penal: Exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida configura o crime de concussão."
  },
  {
    id: 43,
    module: "M2",
    disciplineId: "penalProcessual",
    topic: "Direito Processual Penal: Inquérito Policial (Arts. 4º a 23, CPP e SV 14)",
    reviewConcept: "O Inquérito Policial é escrito, sigiloso (com acesso do defensor aos elementos de prova já documentados — Súmula Vinculante 14), inquisitivo, dispensável (se já houver justa causa) e INDISPONÍVEL (Art. 17, CPP: autoridade policial não pode mandar arquivar).",
    reviewTip: "Diferencie acesso a provas JÁ documentadas nos autos (direito do defensor pela SV 14) de diligências em andamento (sigilo preservado para eficácia investigativa).",
    contextHtml: "Um advogado constituído por investigado requereu vista dos autos de inquérito policial em trâmite para consultar os termos de depoimentos e laudos periciais já integralmente juntados e documentados no procedimento.",
    prompt: "De acordo com o Código de Processo Penal e a Súmula Vinculante nº 14 do STF, esse pedido deve ser",
    options: {
      A: "indeferido integralmente, porque o sigilo do inquérito impede qualquer acesso do advogado do investigado.",
      B: "deferido quanto aos elementos de prova já documentados no procedimento investigatório que digam respeito ao direito de defesa, ressalvadas diligências em andamento não documentadas.",
      C: "atendido somente após o oferecimento e recebimento da denúncia pelo juiz criminal.",
      D: "apreciado apenas após o arquivamento direto do inquérito pelo Delegado de Polícia.",
      E: "negado em toda investigação policial por incompatibilidade com o princípio do contraditório."
    },
    correct: "B",
    wrongFeedback: {
      A: "O sigilo previsto no Art. 20 do CPP não afasta o acesso do defensor às provas já documentadas (SV 14).",
      C: "A Súmula Vinculante 14 garante o acesso ainda durante a fase de investigação policial.",
      D: "O Delegado de Polícia não tem atribuição para arquivar autos de inquérito (Art. 17, CPP).",
      E: "Embora o inquérito seja inquisitivo, o direito de acesso amplo do defensor aos elementos documentados é garantido pela SV 14."
    },
    correctExplanation: "Súmula Vinculante nº 14 do STF: É direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, já documentados em procedimento investigatório realizado por órgão com competência de polícia judiciária, digam respeito ao exercício do direito de defesa."
  },
  {
    id: 44,
    module: "M2",
    disciplineId: "penalProcessual",
    topic: "Direito Processual Penal: Prova e Lei de Interceptação Telefônica (Lei nº 9.296/96)",
    reviewConcept: "Pela Constituição Federal (Art. 5º, XII) e pela Lei nº 9.296/1996, a interceptação de comunicações telefônicas exige ordem judicial fundamentada, indícios razoáveis de autoria/participação, impossibilidade de prova por outros meios disponíveis e que o fato investigado constitua infração penal punida com RECLUSÃO.",
    reviewTip: "Atenção ao requisito da pena: NÃO cabe interceptação telefônica se o crime for punido apenas com DETENÇÃO (salvo eventual crime conexo ou regra específica em contrário — Art. 2º, III).",
    contextHtml: "Durante investigação criminal de infração penal punida exclusivamente com pena de detenção e na qual a prova poderia ser obtida facilmente por oitiva de testemunhas e perícia documental, formulou-se requerimento de interceptação telefônica.",
    prompt: "À luz do Art. 2º da Lei nº 9.296/1996, não será admitida a interceptação de comunicações telefônicas nessa hipótese porque",
    options: {
      A: "a lei exige que o fato investigado constitua infração penal punida com reclusão e que a prova não possa ser feita por outros meios disponíveis.",
      B: "a interceptação telefônica só pode ser autorizada diretamente pelo Delegado de Polícia em crimes de detenção.",
      C: "não existem prazos nem limites para a interceptação de dados em investigações administrativas.",
      D: "o Ministério Público possui competência exclusiva para decretar a quebra sem intervenção judicial.",
      E: "o prazo máximo inicial de interceptação na Lei nº 9.296/96 é de 5 dias improrrogáveis."
    },
    correct: "A",
    wrongFeedback: {
      B: "A quebra de sigilo telefônico está sob reserva de jurisdição (somente juiz competente autoriza).",
      C: "Há requisitos legais estritos no Art. 2º e prazo de 15 dias, renovável por igual tempo uma vez comprovada a indispensabilidade (Art. 5º).",
      D: "O MP pode requerer, mas jamais decretar diretamente interceptação telefônica (CF, Art. 5º, XII).",
      E: "O prazo previsto no Art. 5º da Lei nº 9.296/96 é de 15 dias, renovável por igual período."
    },
    correctExplanation: "Conforme o Art. 2º da Lei nº 9.296/1996, não se admite interceptação telefônica quando não houver indícios razoáveis, quando a prova puder ser feita por outros meios disponíveis, ou quando o fato investigado constituir infração penal punida, no máximo, com pena de detenção."
  },
  {
    id: 45,
    module: "M2",
    disciplineId: "penalProcessual",
    topic: "Direito Processual Penal: Prisão em flagrante, Prisão Temporária e Juizados (Lei nº 9.099/95)",
    reviewConcept: "CPP Art. 301: qualquer do povo pode e autoridades policiais e seus agentes devem prender em flagrante. Lei 7.960/89 (Prisão Temporária): decretada pelo juiz (NUNCA de ofício) em fase de inquérito para rol taxativo de crimes graves. Lei 9.099/95 (JECRIM): infrações de menor potencial ofensivo = contravenções penais e crimes com pena máxima não superior a 2 anos.",
    reviewTip: "Lembre do limite do JECRIM (Art. 61, Lei nº 9.099/95): pena máxima ATÉ 2 anos, cumulada ou não com multa; e diante de flagrante com compromisso de comparecer, lavra-se Termo Circunstanciado (sem prisão em flagrante).",
    contextHtml: "De acordo com o Código de Processo Penal, a Lei nº 7.960/1989 (Prisão Temporária) e a Lei nº 9.099/1995 (Juizados Especiais Criminais), analise as proposições a seguir:<ol class='question-statements'><li><strong>I.</strong> A prisão temporária pode ser decretada de ofício pelo juiz, independentemente de representação da autoridade policial ou requerimento do Ministério Público.</li><li><strong>II.</strong> Consideram-se infrações penais de menor potencial ofensivo, para os efeitos da Lei nº 9.099/1995, as contravenções penais e os crimes a que a lei comine pena máxima não superior a 2 (dois) anos, cumulada ou não com multa.</li><li><strong>III.</strong> Não havendo autoridade no lugar em que se tiver efetuado a prisão em flagrante, o preso será logo apresentado à do lugar mais próximo.</li></ol>",
    prompt: "Está correto o que se afirma em",
    options: {
      A: "I, apenas.",
      B: "II, apenas.",
      C: "I e II, apenas.",
      D: "II e III, apenas.",
      E: "I, II e III."
    },
    correct: "D",
    wrongFeedback: {
      A: "A afirmativa I é falsa: pelo Art. 2º da Lei nº 7.960/1989, a prisão temporária só é decretada pelo juiz em face de representação da autoridade policial ou de requerimento do Ministério Público — jamais de ofício.",
      B: "Além da II (Art. 61 da Lei 9.099/95), a afirmativa III reproduz literalmente o Art. 308 do CPP.",
      C: "A afirmativa I contraria o Art. 2º da Lei nº 7.960/89, que veda decretação de ofício.",
      E: "A afirmativa I é incorreta porque o juiz não pode decretar prisão temporária de ofício."
    },
    correctExplanation: "I está incorreta (Art. 2º da Lei nº 7.960/89 exige representação policial ou requerimento do MP). II reproduz exatamente o Art. 61 da Lei nº 9.099/95. III reproduz o Art. 308 do Código de Processo Penal."
  },

  /* ------------------------------------------------------------------------
     MÓDULO II · 06. NOÇÕES DE ADMINISTRAÇÃO E POLÍTICAS PÚBLICAS (5 QUESTÕES: Q46 a Q50)
     ------------------------------------------------------------------------ */
  {
    id: 46,
    module: "M2",
    disciplineId: "administracaoPoliticas",
    topic: "Noções de Administração: Funções administrativas (PODC)",
    reviewConcept: "As 4 funções clássicas do processo administrativo (PODC): Planejamento (definir objetivos e meios), Organização (distribuir tarefas, recursos e autoridade), Direção (liderar, motivar e comunicar pessoas) e Controle (monitorar resultados, comparar com padrões e corrigir desvios).",
    reviewTip: "Associou 'medir desempenho, comparar com metas e aplicar ações corretivas'? Trata-se sempre da função CONTROLE.",
    contextHtml: "Ao término do trimestre operacional, o gestor de uma unidade pública analisou os relatórios de ocorrências atendidas, comparou os tempos de resposta registrados com as metas estabelecidas no plano anual e determinou ajustes nas rotas de patrulhamento que apresentaram atrasos.",
    prompt: "Na teoria administrativa das funções do administrador, essa atuação de acompanhamento, comparação com padrões e correção de desvios corresponde à função de",
    options: {
      A: "Organização.",
      B: "Controle.",
      C: "Direção.",
      D: "Departamentalização.",
      E: "Recrutamento."
    },
    correct: "B",
    wrongFeedback: {
      A: "Organização refere-se à divisão de trabalho, estruturação de cargos e alocação prévia de recursos.",
      C: "Direção envolve conduzir, orientar e motivar pessoas na execução diária das atividades.",
      D: "Departamentalização é uma técnica ligada à função de Organização.",
      E: "Recrutamento é um subsistema de Recursos Humanos para atração de candidatos."
    },
    correctExplanation: "A função de Controle fecha o ciclo administrativo ao estabelecer padrões de desempenho, monitorar a execução real, comparar desvios em relação ao planejado e promover ações corretivas."
  },
  {
    id: 47,
    module: "M2",
    disciplineId: "administracaoPoliticas",
    topic: "Planejamento Estratégico (Matriz SWOT) e Estruturas Organizacionais",
    reviewConcept: "Na Matriz SWOT (FOFA): Forças (Strengths) e Fraquezas (Weaknesses) referem-se ao AMBIENTE INTERNO da organização; Oportunidades (Opportunities) e Ameaças (Threats) referem-se ao AMBIENTE EXTERNO.",
    reviewTip: "Teste mental rápido: se a organização controla diretamente (ex.: equipe treinada, frota sucateada) é INTERNO (Força ou Fraqueza); se vem de fora (ex.: nova lei federal, corte de repasses externos) é EXTERNO (Oportunidade ou Ameaça).",
    contextHtml: "Durante a elaboração do Planejamento Estratégico de uma instituição municipal de segurança, a comissão levantou quatro fatores relevantes:<br>1) Equipe de instrução altamente qualificada;<br>2) Abertura de linha de financiamento federal para modernização tecnológica;<br>3) Sistema de rádio com equipamentos obsoletos;<br>4) Aumento sazonal de ocorrências em grandes eventos turísticos na cidade.",
    prompt: "De acordo com a metodologia da análise SWOT, os fatores 1, 2, 3 e 4 classificam-se, respectivamente, como",
    options: {
      A: "Oportunidade, Força, Ameaça e Fraqueza.",
      B: "Força, Ameaça, Fraqueza e Oportunidade.",
      C: "Força, Oportunidade, Fraqueza e Ameaça.",
      D: "Oportunidade, Fraqueza, Força e Ameaça.",
      E: "Força, Oportunidade, Ameaça e Fraqueza."
    },
    correct: "C",
    wrongFeedback: {
      A: "Inverte variáveis internas e externas: equipe qualificada é Força (interna), e linha de financiamento externo é Oportunidade.",
      B: "Financiamento federal disponível é fator positivo externo (Oportunidade), não Ameaça.",
      D: "Equipamentos obsoletos próprios constituem Fraqueza interna, não Força.",
      E: "Inverte Fraqueza (equipamentos internos obsoletos) com Ameaça (aumento sazonal externo de ocorrências)."
    },
    correctExplanation: "1) Equipe própria qualificada = Força (interno positivo); 2) Financiamento federal externo = Oportunidade (externo positivo); 3) Rádios próprios obsoletos = Fraqueza (interno negativo); 4) Pressão externa de eventos = Ameaça (externo negativo)."
  },
  {
    id: 48,
    module: "M2",
    disciplineId: "administracaoPoliticas",
    topic: "Gestão de Pessoas, Liderança e Ética na Administração",
    reviewConcept: "Na Gestão de Recursos Humanos, a Avaliação de Desempenho 360 graus coleta feedbacks de múltiplas fontes (chefia, pares, subordinados, autoavaliação e cidadãos/clientes). Em ética e governança pública, transparência, integridade e prestação de contas (accountability) orientam a conduta organizacional.",
    reviewTip: "Avaliação 90° = só chefia; 180° = chefia + autoavaliação (ou pares); 360° = todos os lados ao redor do servidor.",
    contextHtml: "Uma organização pública implantou um modelo moderno de avaliação de desempenho em que cada servidor recebe pareceres estruturados de sua chefia imediata, de seus colegas de equipe, de servidores por ele coordenados e realiza também sua autoavaliação.",
    prompt: "Na gestão de Recursos Humanos, esse método abrangente de feedback circular é denominado",
    options: {
      A: "avaliação por escolha forçada unilateral.",
      B: "avaliação 360 graus.",
      C: "pesquisa de campo exclusiva da diretoria.",
      D: "escala gráfica de subordinação linear.",
      E: "avaliação de incidentes críticos sigilosa."
    },
    correct: "B",
    wrongFeedback: {
      A: "Escolha forçada unilateral limita-se a frases descritivas escolhidas normalmente pelo avaliador superior.",
      C: "Pesquisa de campo envolve especialista entrevistando diretamente a chefia imediata, sem rede circular.",
      D: "Escala gráfica mede fatores em formulário simples geralmente preenchido apenas pelo superior.",
      E: "Incidentes críticos foca fatos extremos positivos e negativos observados pelo gestor."
    },
    correctExplanation: "A avaliação 360 graus (ou avaliação em rede) envolve múltiplos atores que interagem com o avaliado — superior, pares, subordinados e o próprio avaliado — reduzindo vieses individuais e fortalecendo o desenvolvimento profissional."
  },
  {
    id: 49,
    module: "M2",
    disciplineId: "administracaoPoliticas",
    topic: "Políticas Públicas: Ciclo de Políticas Públicas e Governança",
    reviewConcept: "O ciclo de políticas públicas (Policy Cycle) compreende etapas sequenciais e retroalimentadas: 1) Formação da Agenda (identificação de problema público prioritário); 2) Formulação de alternativas; 3) Tomada de decisão; 4) Implementação (execução prática); 5) Avaliação (análise de efeitos e retroalimentação).",
    reviewTip: "Se a questão descreve o momento em que um problema social ganha atenção governamental e entra na pauta de prioridades, é Formação da Agenda!",
    contextHtml: "Após aumento expressivo no número de acidentes em cruzamentos próximos a escolas municipais, movimentos comunitários e órgãos de trânsito levaram o diagnóstico às autoridades locais, fazendo com que a segurança viária escolar passasse a integrar formalmente a pauta de prioridades de ação da Prefeitura para elaboração de projeto específico.",
    prompt: "No Ciclo de Políticas Públicas, o momento em que um problema coletivo passa a ser reconhecido como prioridade de atuação governamental corresponde à fase de",
    options: {
      A: "implementação descentralizada.",
      B: "avaliação ex post.",
      C: "formação da agenda (agenda setting).",
      D: "controle contábil posterior.",
      E: "extinção da política pública."
    },
    correct: "C",
    wrongFeedback: {
      A: "Implementação é a colocação em prática das ações já decididas e formuladas.",
      B: "Avaliação ex post ocorre durante ou após a execução da política.",
      D: "Controle contábil diz respeito à fiscalização financeiro-orçamentária, não à inclusão inicial na pauta política.",
      E: "Extinção é o encerramento da política após cumprimento ou substituição."
    },
    correctExplanation: "A formação da agenda (agenda setting) é a fase inicial do ciclo de políticas públicas na qual determinada demanda social conquista visibilidade e é inserida na lista de prioridades do poder público para eventual formulação de respostas."
  },
  {
    id: 50,
    module: "M2",
    disciplineId: "administracaoPoliticas",
    topic: "Políticas Públicas: Avaliação ex ante x ex post e Indicadores",
    reviewConcept: "Avaliação EX ANTE ocorre ANTES da implantação da política ou programa (para analisar custo-benefício, viabilidade e riscos). Avaliação EX POST ocorre DURANTE ou APÓS a execução (para medir eficácia, eficiência e efetividade/impacto real na população).",
    reviewTip: "Dica de latim fácil: EX ANTE = ANTES; EX POST = POSTERIOR (depois de começar/terminar).",
    contextHtml: "A Secretaria Municipal realizou estudo técnico detalhado antes do lançamento de um novo programa de patrulhamento preventivo com drones, estimando custos operacionais, impactos esperados e riscos jurídicos, com o objetivo de decidir sobre a viabilidade do projeto antes de implementá-lo.",
    prompt: "Na teoria de análise e avaliação de políticas públicas, esse estudo prévio voltado a subsidiar a decisão antes da execução caracteriza uma avaliação",
    options: {
      A: "ex post de efetividade final.",
      B: "ex ante.",
      C: "punitiva de auditoria posterior.",
      D: "exclusivamente descritiva sem finalidade decisória.",
      E: "retroativa por série encerrada."
    },
    correct: "B",
    wrongFeedback: {
      A: "Avaliação ex post realiza-se após a implantação para aferir efeitos efetivamente produzidos.",
      C: "Auditoria posterior apura regularidade depois da despesa ou execução.",
      D: "O estudo possui finalidade decisória clara antes da execução.",
      E: "Análise de série já encerrada corresponde a avaliação ex post."
    },
    correctExplanation: "A avaliação ex ante é executada previamente à implementação de uma política pública ou projeto para estimar custos, viabilidade técnica, riscos e impactos potenciais, orientando a decisão de investir ou ajustar o desenho."
  },

  /* ------------------------------------------------------------------------
     MÓDULO II · 07. CONHECIMENTOS NA ÁREA DE ATUAÇÃO (10 QUESTÕES: Q51 a Q60)
     ------------------------------------------------------------------------ */
  {
    id: 51,
    module: "M2",
    disciplineId: "areaAtuacao",
    topic: "Relações Humanas e Atendimento ao Cidadão",
    reviewConcept: "O atendimento público qualificado exige comunicação clara, cortesia, escuta atenta, presteza, tolerância, discrição, objetividade e conduta ética impessoal — evitando respostas ríspidas, favoritismo ou exposição constrangedora do cidadão.",
    reviewTip: "Na conduta de atendimento da GCM, firmeza técnica não se confunde com grosseria: postura calma, clara e respeitosa reduz conflitos.",
    contextHtml: "Em posto de atendimento municipal, um cidadão idoso chega visivelmente nervoso e confuso tentando localizar um setor de protocolo para protocolar um documento urgente, expressando-se em tom alterado.",
    prompt: "Considerando os princípios de qualidade no atendimento ao público e relações humanas, a conduta mais adequada do agente é",
    options: {
      A: "elevar igualmente o tom de voz para demonstrar autoridade imediata.",
      B: "ignorar o cidadão até que ele se retire espontaneamente do saguão.",
      C: "manter postura calma, cortês e objetiva, ouvir a demanda com atenção e orientá-lo com clareza até o setor competente.",
      D: "repassar informações sigilosas de outros atendimentos para justificar eventual demora.",
      E: "recusar atendimento alegando que atendimento ao público não exige cortesia."
    },
    correct: "C",
    wrongFeedback: {
      A: "Retrucar com tom alterado agrava o conflito e contraria os princípios de cortesia e equilíbrio.",
      B: "A omissão fere o dever de presteza e eficiência no atendimento público.",
      D: "Divulgar dados de terceiros viola o princípio da discrição e segurança da informação.",
      E: "Cortesia, presteza e comunicação adequada são deveres básicos no atendimento ao cidadão."
    },
    correctExplanation: "O atendimento de qualidade combina equilíbrio emocional, cortesia, escuta atenta e objetividade para reduzir tensões e encaminhar a demanda do cidadão de maneira resolutiva."
  },
  {
    id: 52,
    module: "M2",
    disciplineId: "areaAtuacao",
    topic: "Análise de Riscos e Gestão da Informação (Graus de sigilo)",
    reviewConcept: "A gestão da informação em segurança envolve confidencialidade, integridade, disponibilidade e sigilo profissional. Pela Lei de Acesso à Informação (Lei nº 12.527/2011), os prazos máximos de classificação de sigilo são: Reservado (5 anos), Secreto (15 anos) e Ultrassecreto (25 anos).",
    reviewTip: "Lembre sempre dos 3 graus oficiais de sigilo e seus prazos máximos: R-S-U = 5-15-25 anos! Além disso, 'discrição' proíbe comentar escalas, senhas e vulnerabilidades em redes sociais ou fora de serviço.",
    contextHtml: "Durante conversa informal em ambiente público fora do serviço, um servidor comenta detalhadamente as falhas temporárias das câmeras de um prédio público municipal, os horários de troca de turno e as senhas provisórias de acesso ao pátio.",
    prompt: "Sob a ótica da análise de riscos e segurança da informação, essa conduta viola diretamente o atributo e o dever de",
    options: {
      A: "ostensividade recreativa.",
      B: "discrição e salvaguarda de informações sensíveis e vulnerabilidades.",
      C: "publicidade irrestrita de senhas operacionais.",
      D: "desmobilização preventiva.",
      E: "padronização de fardamento."
    },
    correct: "B",
    wrongFeedback: {
      A: "Não existe princípio de 'ostensividade recreativa' na gestão da informação.",
      C: "A publicidade administrativa não abrange exposição de vulnerabilidades de segurança nem credenciais de acesso.",
      D: "Não se relaciona ao sigilo de informações operacionais.",
      E: "Refere-se ao comportamento informacional do agente, não ao uniforme."
    },
    correctExplanation: "A exposição de vulnerabilidades de instalações, rotinas de guarda e senhas cria risco direto de exploração por agentes mal-intencionados, violando o dever funcional de discrição e proteção da informação."
  },
  {
    id: 53,
    module: "M2",
    disciplineId: "areaAtuacao",
    topic: "Gestão de Incidentes Críticos: Cadeia de comando e perímetros",
    reviewConcept: "No gerenciamento de incidentes críticos, o primeiro interventor NÃO deve precipitar ações ofensivas isoladas. Suas prioridades são: conter a crise, isolar o local (perímetro interno/crítico e perímetro externo/de segurança), estabilizar o cenário, iniciar contato seguro e acionar o escalonamento/cadeia de comando.",
    reviewTip: "Tríade clássica do primeiro interventor em crise: Conter, Isolar e Manter contato até a chegada da equipe especializada!",
    contextHtml: "Ao chegar primeiro a uma ocorrência crítica em que um indivíduo alterado mantém pessoas acuadas em uma sala fechada de um órgão público, o guarda municipal percebe alto risco à integridade física dos presentes.",
    prompt: "Conforme a doutrina de gerenciamento de incidentes críticos, a sequência inicial prioritária de atuação do primeiro interventor consiste em",
    options: {
      A: "invadir imediatamente a sala sozinho para encerrar rapidamente o incidente sem isolar a área.",
      B: "conter o cenário, estabelecer o isolamento dos perímetros de segurança, acionar a cadeia de comando/equipe especializada e buscar a estabilização sem provocar escalada da violência.",
      C: "permitir o livre trânsito de curiosos e imprensa no perímetro interno para dar transparência à ação.",
      D: "entregar equipamento de comunicação ou armamento próprio ao causador da crise como sinal de confiança.",
      E: "aguardar a saída espontânea do causador sem informar o fato à central de operações."
    },
    correct: "B",
    wrongFeedback: {
      A: "A invasão imediata e isolada sem apoio tático aumenta drasticamente a letalidade.",
      C: "Curiosos e terceiros devem ficar fora do perímetro externo de segurança para preservar vidas e a cena.",
      D: "Nunca se fornecem armas, munições ou instrumentos de risco ao causador do incidente.",
      E: "Acionar a cadeia de comando e solicitar apoio especializado é providência obrigatória."
    },
    correctExplanation: "No gerenciamento de incidentes críticos, cabe ao primeiro interventor conter a expansão da crise, isolar perímetros para proteger civis e preservar o ambiente, comunicar imediatamente o comando e estabilizar o cenário mediante técnicas não confrontativas."
  },
  {
    id: 54,
    module: "M2",
    disciplineId: "areaAtuacao",
    topic: "Noções Básicas de Negociação Operacional",
    reviewConcept: "A negociação operacional busca solução pacífica e preservação de vidas por meio de contato respeitoso, escuta ativa, demonstração de empatia tática, ganho de tempo e redução de tensão (desescalonamento) — evitando discussões, julgamentos, mentiras facilmente detectáveis ou promessas impossíveis.",
    reviewTip: "Escuta ativa + redução de tensão + ganho de tempo = pilares da negociação operacional; jamais faça promessas que não possa cumprir.",
    contextHtml: "Em abordagem de contenção verbal a pessoa em grave sofrimento emocional que ameaça atentar contra a própria integridade em viaduto urbano, o agente inicia o primeiro contato à distância segura.",
    prompt: "Qual conduta aplica corretamente as técnicas básicas de negociação operacional e redução de tensão?",
    options: {
      A: "Confrontar a pessoa apontando seus erros passados para convencê-la racionalmente.",
      B: "Praticar escuta ativa com tom de voz calmo, evitar interrupções ríspidas ou julgamentos e manter diálogo seguro buscando reduzir a tensão até o suporte especializado.",
      C: "Prometer benefícios financeiros imediatos impossíveis de cumprir para fazê-la descer.",
      D: "Aproximar-se bruscamente sem aviso prévio tentando surpreendê-la fisicamente.",
      E: "Usar o termo 'não faça isso porque é crime' de forma ríspida e ameaçadora."
    },
    correct: "B",
    wrongFeedback: {
      A: "Julgamentos e cobranças elevam a hostilidade ou o desespero, agravando o risco.",
      C: "Promessas falsas destroem a credibilidade do negociador e quebram o vínculo de confiança.",
      D: "Movimentos bruscos sem segurança podem precipitar uma reação trágica.",
      E: "Ameaças e hostilidade contrariam a técnica de desescalonamento verbal."
    },
    correctExplanation: "A escuta ativa, o respeito, a comunicação calma sem julgamentos e a busca pela redução progressiva da tensão permitem ganhar tempo, estabelecer rapport e viabilizar um desfecho seguro."
  },
  {
    id: 55,
    module: "M2",
    disciplineId: "areaAtuacao",
    topic: "Operações de Proteção e Escoltas",
    reviewConcept: "Operações de proteção pessoal e escolta de comitivas exigem planejamento prévio: estudo de rota (principal e alternativa), identificação de pontos críticos/sensíveis (engarrafamentos, estreitamentos, pontes, cruzamentos), varredura preventiva de locais e coordenação de equipe para resposta rápida e evasão.",
    reviewTip: "Nunca dependa de uma única rota: rota principal + rota(s) de fuga/alternativa + identificação de hospitais de apoio fazem parte do planejamento básico.",
    contextHtml: "Uma equipe foi designada para planejar o deslocamento e a segurança aproximada de comitiva oficial em visita a três instalações municipais em bairros distintos de Salvador.",
    prompt: "Na fase de planejamento operacional de proteção e escolta, constitui medida técnica indispensável",
    options: {
      A: "divulgar antecipadamente ao público geral o trajeto exato, placas e horários minuto a minuto para facilitar o tráfego.",
      B: "realizar o estudo prévio de rotas (principal e alternativas), mapear pontos sensíveis, definir pontos de apoio médico e executar varredura preventiva nos locais de destino.",
      C: "dispensar reconhecimento de itinerário caso os motoristas já conheçam o centro da cidade.",
      D: "manter todos os veículos com distância zero entre para-choques durante todo o percurso para impedir passagem.",
      E: "desativar rádios comunicadores da escolta para evitar interferência sonora no evento."
    },
    correct: "B",
    wrongFeedback: {
      A: "Expor previamente detalhes táticos de itinerário e veículos compromete a segurança da comitiva.",
      C: "O reconhecimento prévio identifica obras, bloqueios recentes e pontos críticos atualizados.",
      D: "Distância nula impede manobras evasivas de emergência e aumenta risco de engavetamento.",
      E: "Comunicação operacional constante entre equipe precursora, escolta e central é vital."
    },
    correctExplanation: "O planejamento de proteção e escolta demanda estudo de rotas principal e alternativas, mapeamento de pontos sensíveis e de apoio (como hospitais), varredura preventiva de instalações e planos de contingência."
  },
  {
    id: 56,
    module: "M2",
    disciplineId: "areaAtuacao",
    topic: "Segurança Física e Patrimonial de Instalações",
    reviewConcept: "A segurança física e patrimonial combina barreiras perimetrais (muros, cercas, controle viário), controle rigoroso de acessos (identificação, credenciamento, registro de entrada/saída), vigilância humana, iluminação e monitoramento eletrônico (CFTV e alarmes), especialmente em áreas críticas e guarda de materiais sensíveis.",
    reviewTip: "Controle de acessos eficiente exige identificação + autorização + registro, sem brechas como portas restritas mantidas travadas abertas.",
    contextHtml: "Em auditoria de segurança física em um almoxarifado municipal que armazena equipamentos eletrônicos de alto valor e materiais sensíveis, identificou-se que visitantes entravam sem registro de identificação e que a porta da área crítica permanecia calçada aberta durante o expediente.",
    prompt: "Do ponto de vista da gestão de segurança física e patrimonial de instalações, a correção prioritária dessas vulnerabilidades exige",
    options: {
      A: "substituir toda a vigilância patrimonial por sinalização meramente decorativa.",
      B: "implantar controle de acessos com identificação e credenciamento obrigatórios, manter trancamento/barreiras na área crítica e integrar vigilância com monitoramento eletrônico.",
      C: "liberar livre acesso a fornecedores externos desde que entrem em horários comerciais.",
      D: "desligar o sistema de iluminação perimetral à noite para economizar energia elétrica.",
      E: "armazenar materiais sensíveis no saguão de recepção para facilitar entregas rápidas."
    },
    correct: "B",
    wrongFeedback: {
      A: "Sinalização isolada não substitui barreiras físicas nem controle de acesso em áreas críticas.",
      C: "Mesmo em horário comercial, visitantes e fornecedores devem passar por identificação, credenciamento e acompanhamento/controle.",
      D: "Iluminação perimetral adequada é barreira preventiva essencial contra invasões noturnas.",
      E: "Materiais sensíveis devem permanecer em área crítica de acesso restrito e controlada."
    },
    correctExplanation: "A proteção de instalações e áreas críticas depende da integração entre barreiras físicas operantes, controle rigoroso de acessos (identificação e credenciamento), guarda protegida de materiais sensíveis e monitoramento eletrônico."
  },
  {
    id: 57,
    module: "M2",
    disciplineId: "areaAtuacao",
    topic: "Prevenção e Combate a Incêndio: Classes de fogo e extintores (NR-23)",
    reviewConcept: "Classes de incêndio: A (combustíveis sólidos — papel, madeira, tecido -> água, espuma, PQS ABC); B (líquidos e gases inflamáveis -> pó químico seco, CO2, espuma; nunca jato d'água pleno); C (equipamentos elétricos energizados -> CO2 ou PQS; nunca água/espuma por risco de choque!); D (metais pirofóricos -> pó especial).",
    reviewTip: "Regra vital para prova: Fogo em painel elétrico ENERGIZADO (Classe C) = use CO2 ou PQS (nunca água ou espuma!).",
    contextHtml: "Durante o expediente em uma central municipal de monitoramento, iniciou-se um princípio de incêndio em um quadro elétrico de distribuição ainda <strong>energizado</strong>.",
    prompt: "Considerando as normas de prevenção e combate a incêndios (NR-23) e as classes de fogo, assinale a conduta e o agente extintor adequados para o combate inicial seguro.",
    options: {
      A: "Aplicar jato direto de água (extintor Classe A) para resfriar rapidamente os cabos energizados.",
      B: "Utilizar extintor de espuma mecânica por ser mais eficiente em circuitos elétricos ligados.",
      C: "Trata-se de incêndio Classe C, devendo-se utilizar agente não condutor de eletricidade, como gás carbônico (CO2) ou pó químico seco (PQS).",
      D: "Trata-se de incêndio Classe D, exigindo obrigatoriamente aplicação de água pulverizada.",
      E: "Aguardar o fogo consumir todo o painel antes de acionar qualquer alarme ou brigada."
    },
    correct: "C",
    wrongFeedback: {
      A: "Água conduz eletricidade, gerando gravíssimo risco de eletrocussão ao operador em incêndio Classe C.",
      B: "Espuma contém solução aquosa condutora, sendo inadequada e perigosa em equipamentos energizados.",
      D: "Classe D refere-se a metais pirofóricos (magnésio, sódio, potássio), não a equipamentos elétricos.",
      E: "O combate inicial seguro e o acionamento imediato do alarme/brigada/bombeiros devem ser prontos."
    },
    correctExplanation: "Incêndios em equipamentos e instalações elétricas energizadas enquadram-se na Classe C e exigem agentes extintores não condutores de eletricidade, como CO2 ou Pó Químico Seco (PQS), além do desligamento seguro da energia quando possível."
  },
  {
    id: 58,
    module: "M2",
    disciplineId: "areaAtuacao",
    topic: "Prevenção e Combate a Incêndio: Rotas de fuga e plano de abandono",
    reviewConcept: "Pela NR-23 e normas de segurança contra incêndio, saídas de emergência devem permanecer permanentemente desobstruídas e sinalizadas, abrir no sentido do trânsito de saída (sem trancas durante o funcionamento), contar com iluminação de emergência e proibir o uso de elevadores durante evacuação.",
    reviewTip: "Em plano de abandono/evacuação: escadas de emergência sempre; elevadores NUNCA; saídas sempre destrancadas e livres de caixas/obstáculos!",
    contextHtml: "Em inspeção preventiva em prédio administrativo municipal com quatro pavimentos, o servidor responsável pelo plano de emergência verificou a adequação das condições de abandono e evacuação.",
    prompt: "Constitui exigência técnica correta de um plano de abandono e das normas de saídas de emergência",
    options: {
      A: "orientar todos os ocupantes a utilizarem prioritariamente os elevadores sociais para evacuação mais rápida.",
      B: "manter as rotas de fuga e saídas de emergência permanentemente desobstruídas, devidamente sinalizadas e sem trancas que impeçam a abertura pelo lado interno.",
      C: "trancar a cadeado as portas das escadas de emergência durante o expediente para evitar furtos.",
      D: "armazenar arquivos inativos nos patamares das escadas por serem áreas pouco circuladas.",
      E: "retornar ao pavimento incendiado imediatamente após soar o alarme para recolher pertences pessoais."
    },
    correct: "B",
    wrongFeedback: {
      A: "Elevadores jamais devem ser usados em incêndios devido ao risco de queda de energia, aprisionamento e efeito chaminé no poço.",
      C: "Trancar rotas de fuga durante a ocupação coloca vidas em grave risco de aprisionamento.",
      D: "Patamares e corredores de fuga devem ficar integralmente desimpedidos.",
      E: "Em abandono emergencial, prioriza-se a saída ordenada até o ponto de encontro, sem retornar por objetos."
    },
    correctExplanation: "As rotas de fuga e saídas de emergência devem estar continuamente desobstruídas, sinalizadas, iluminadas e destravadas no sentido de saída, conduzindo os ocupantes pelas escadas ao ponto de encontro externo."
  },
  {
    id: 59,
    module: "M2",
    disciplineId: "areaAtuacao",
    topic: "Condutas do Socorrista e Atendimento Pré-Hospitalar (APH Básico)",
    reviewConcept: "No APH básico, a PRIMEIRA regra absoluta antes de abordar a vítima é garantir a segurança da cena (para o socorrista, equipe e vítima — evitando novas vítimas!). Em trauma, deve-se manter alinhamento/imobilização cervical, não remover objetos empalados, acionar socorro especializado (SAMU 192 / Bombeiros 193) e passar informações claras.",
    reviewTip: "Sequência ouro do socorrista: 1º Segurança do local -> 2º Avaliar nível de consciência/respiração -> 3º Acionar atendimento especializado (192/193) com endereço exato e número de vítimas.",
    contextHtml: "Ao deparar-se com colisão entre motocicleta e automóvel em avenida movimentada de Salvador, o guarda municipal observa o motociclista caído na faixa de rolamento, consciente, porém queixando-se de forte dor no pescoço, enquanto veículos continuam trafegando próximos ao acidente.",
    prompt: "Considerando as condutas técnicas de socorrista e Atendimento Pré-Hospitalar (APH) nível básico, a primeira providência prioritária no local deve ser",
    options: {
      A: "arrastar rapidamente o motociclista pelos braços até a calçada e retirar imediatamente seu capacete.",
      B: "garantir a segurança e a sinalização da cena para evitar novos atropelamentos, evitar movimentação brusca da coluna cervical, acionar o serviço médico especializado (SAMU 192) e monitorar a vítima até a chegada do socorro.",
      C: "oferecer água com açúcar e analgésico oral à vítima para aliviar a dor no pescoço.",
      D: "deixar a vítima sentada encostada em um poste para melhorar o conforto respiratório.",
      E: "permitir que populares retirem o capacete e coloquem o acidentado em carro particular sem imobilização."
    },
    correct: "B",
    wrongFeedback: {
      A: "Movimentar vítima de trauma com dor cervical ou retirar o capacete sem técnica e sem indicação de risco iminente pode causar lesão medular irreversível.",
      C: "Não se deve administrar líquidos, alimentos ou medicamentos a vítimas de trauma agudo.",
      D: "Sentar vítima com suspeita de trauma raquimedular agrava o risco neurológico.",
      E: "Transporte inadequado sem prancha rígida e colar cervical agrava lesões na coluna."
    },
    correctExplanation: "Em APH básico, a segurança da cena vem sempre em primeiro lugar (sinalização e controle do tráfego), seguida pela preservação da coluna cervical (sem mover ou retirar capacete desnecessariamente), acionamento do serviço especializado e monitoramento contínuo."
  },
  {
    id: 60,
    module: "M2",
    disciplineId: "areaAtuacao",
    topic: "Noções sobre Serviços de Inteligência: finalidade e produção do conhecimento",
    reviewConcept: "A atividade de Inteligência tem como finalidade essencial produzir conhecimentos oportunos, objetivos e precisos para assessorar o processo decisório da autoridade competente (reduzindo incertezas), diferenciando-se da ação operacional coercitiva ou investigativa policial ostensiva. O ciclo clássico envolve: Planejamento, Coleta/Busca, Análise/Processamento, Produção e Difusão.",
    reviewTip: "Hierarquia cognitiva na Inteligência: Dado (fato bruto) -> Informação (dado contextualizado) -> Conhecimento (produto analisado e interpretado para decisão).",
    contextHtml: "Uma unidade de inteligência municipal recebeu registros isolados de movimentações atípicas em torno de diversas escolas da rede pública (dados brutos), cruzou esses registros com horários, padrões e histórico de ocorrências e elaborou um informe analítico reservado para orientar a alocação preventiva das equipes de ronda.",
    prompt: "Sobre a finalidade e os conceitos básicos dos serviços de inteligência, é correto afirmar que esse trabalho",
    options: {
      A: "tem por finalidade essencial produzir conhecimento para assessorar a tomada de decisão estratégica e preventiva, transformando dados e informações analisados.",
      B: "destina-se exclusivamente a substituir a lavratura de autos de prisão em flagrante pela Polícia Judiciária.",
      C: "dispensa qualquer metodologia de verificação de confiabilidade das fontes por lidar apenas com opiniões pessoais.",
      D: "obriga que todo conhecimento produzido seja publicado imediatamente em redes sociais antes da ação operacional.",
      E: "confunde dado bruto não verificado com conhecimento finalizado pronto para decisão."
    },
    correct: "A",
    wrongFeedback: {
      B: "Atividade de inteligência assessora o planejamento decisório; não substitui atribuições formais de polícia judiciária.",
      C: "A metodologia de produção do conhecimento exige avaliação rigorosa de pertinência, fidedignidade da fonte e veracidade do conteúdo.",
      D: "A difusão obedece à necessidade de conhecer e aos graus de sigilo aplicáveis, jamais divulgação irrestrita em redes sociais.",
      E: "Dado é registro bruto; conhecimento resulta de análise, integração e interpretação metodológica."
    },
    correctExplanation: "Nos serviços de inteligência, a finalidade precípua é assessorar o decisor mediante produção de conhecimento — obtido pelo processamento metodológico de dados coletados em fontes ostensivas ou sigilosas — visando antecipar riscos e orientar ações preventivas."
  },

  /* ------------------------------------------------------------------------
     MÓDULO II · 08. LEGISLAÇÃO (10 QUESTÕES: Q61 a Q70)
     ------------------------------------------------------------------------ */
  {
    id: 61,
    module: "M2",
    disciplineId: "legislacao",
    topic: "Estatuto Geral das Guardas Municipais (Lei nº 13.022/2014)",
    reviewConcept: "A Lei nº 13.022/2014 disciplina o § 8º do Art. 144 da CF/88. Art. 3º (princípios mínimos): I- proteção dos direitos humanos fundamentais; II- preservação da vida, redução do sofrimento e diminuição das perdas; III- patrulhamento preventivo; IV- compromisso com a evolução social da comunidade; V- uso progressivo da força.",
    reviewTip: "Lembre também do Art. 5º, XIV, da Lei nº 13.022/14: diante de flagrante delito, a guarda deve encaminhar o autor da infração ao DELEGADO DE POLÍCIA (nunca para a sede da própria guarda como destino final)!",
    contextHtml: "De acordo com o Art. 3º da Lei Federal nº 13.022/2014 (Estatuto Geral das Guardas Municipais), são princípios mínimos de atuação das guardas municipais:<ol class='question-statements'><li><strong>I.</strong> Proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas.</li><li><strong>II.</strong> Preservação da vida, redução do sofrimento e diminuição das perdas.</li><li><strong>III.</strong> Patrulhamento exclusivamente repressivo após a consumação dos delitos, vedada a atuação preventiva.</li><li><strong>IV.</strong> Uso progressivo da força.</li></ol>",
    prompt: "Estão corretos os princípios indicados apenas em",
    options: {
      A: "I e II.",
      B: "I, II e III.",
      C: "I, II e IV.",
      D: "II, III e IV.",
      E: "I, II, III e IV."
    },
    correct: "C",
    wrongFeedback: {
      A: "O inciso IV ('uso progressivo da força') também consta expressamente no Art. 3º, V, da Lei nº 13.022/2014.",
      B: "O item III é falso: o Art. 3º, III, estabelece exatamente o 'patrulhamento preventivo' como princípio mínimo.",
      D: "O item III contraria o Art. 3º, III, da Lei nº 13.022/2014.",
      E: "O item III inverte o texto legal ao substituir 'patrulhamento preventivo' por atuação exclusivamente repressiva."
    },
    correctExplanation: "O Art. 3º da Lei nº 13.022/2014 elenca como princípios mínimos: proteção dos direitos humanos fundamentais (I), preservação da vida, redução do sofrimento e diminuição das perdas (II), patrulhamento preventivo (III — o que invalida o item afirmado na questão), compromisso com a evolução social (IV) e uso progressivo da força (V)."
  },
  {
    id: 62,
    module: "M2",
    disciplineId: "legislacao",
    topic: "Lei Maria da Penha (Lei nº 11.340/2006)",
    reviewConcept: "Pontos mais cobrados pela FGV na Lei nº 11.340/2006: Art. 41 (aos crimes praticados com violência doméstica e familiar contra a mulher NÃO se aplica a Lei nº 9.099/95); Art. 17 (é VEDADA a aplicação de penas de cesta básica ou outras de prestação pecuniária, bem como substituição por pagamento isolado de multa).",
    reviewTip: "Súmula 536 e Súmula 589 do STJ reforçam: é inaplicável o princípio da insignificância, bem como suspensão condicional do processo e transação penal, nos crimes sujeitos à Lei Maria da Penha!",
    contextHtml: "Durante instrução de processo criminal decorrente de lesão corporal praticada em contexto de violência doméstica e familiar contra a mulher, submetido à Lei nº 11.340/2006, a defesa pleiteou a substituição da eventual pena por prestação pecuniária de entrega de cestas básicas ou aplicação de transação penal prevista na Lei nº 9.099/1995.",
    prompt: "À luz dos Arts. 17 e 41 da Lei nº 11.340/2006, tais requerimentos da defesa são",
    options: {
      A: "integralmente admitidos, desde que a vítima concorde em audiência preliminar.",
      B: "vedados expressamente pela lei, tanto a aplicação de pena de cesta básica/prestação pecuniária isolada quanto a incidência dos institutos despenalizadores da Lei nº 9.099/1995.",
      C: "admitidos apenas quanto à cesta básica, vedada somente a transação penal.",
      D: "admitidos se o agressor for réu primário e possuir residência fixa.",
      E: "obrigatórios quando a pena máxima em abstrato não exceder dois anos."
    },
    correct: "B",
    wrongFeedback: {
      A: "Mesmo havendo concordância, a lei proíbe expressamente a substituição pecuniária isolada/cesta básica (Art. 17) e afasta a Lei nº 9.099/95 (Art. 41).",
      C: "O Art. 17 da Lei nº 11.340/06 veda expressamente a aplicação de penas de cesta básica ou outras de prestação pecuniária.",
      D: "Primariedade não autoriza afastar as vedações legais expressas dos Arts. 17 e 41.",
      E: "O Art. 41 afasta expressamente a Lei nº 9.099/95 independentemente da pena prevista."
    },
    correctExplanation: "O Art. 17 da Lei nº 11.340/2006 proíbe expressamente penas de cesta básica, prestação pecuniária ou multa isolada, e o Art. 41 determina que aos crimes praticados com violência doméstica e familiar contra a mulher não se aplica a Lei nº 9.099/1995."
  },
  {
    id: 63,
    module: "M2",
    disciplineId: "legislacao",
    topic: "Estatuto da Criança e do Adolescente (Lei nº 8.069/1990)",
    reviewConcept: "ECA: Criança é a pessoa até 12 anos incompletos; Adolescente é aquela entre 12 e 18 anos (Art. 2º). Menores de 18 anos são penalmente inimputáveis (Art. 104) e praticam ATO INFRACIONAL (não crime). Art. 106: nenhum adolescente será privado de liberdade senão em flagrante de ato infracional ou por ordem escrita e fundamentada da autoridade judiciária competente.",
    reviewTip: "Na apreensão em flagrante de adolescente: comunique imediatamente a autoridade judiciária competente e a família ou pessoa indicada (Art. 107), encaminhando à delegacia especializada/autoridade policial (Art. 172).",
    contextHtml: "Em ronda preventiva nas imediações de terminal de ônibus, agentes apreendem em flagrante um adolescente de 16 anos subtraindo mochila mediante grave ameaça. Observando o procedimento legal do Estatuto da Criança e do Adolescente (Lei nº 8.069/1990), os agentes devem assegurar o cumprimento das garantias individuais.",
    prompt: "Sobre o tratamento constitucional e legal previsto no ECA para essa situação, é correto afirmar que",
    options: {
      A: "o adolescente deve ser autuado por crime comum e recolhido em cela comum com adultos caso o fato envolva grave ameaça.",
      B: "nenhum adolescente será privado de sua liberdade senão em flagrante de ato infracional ou por ordem escrita e fundamentada da autoridade judiciária competente, sendo o adolescente apreendido encaminhado desde logo à autoridade policial.",
      C: "a apreensão em flagrante dispensa comunicação à família ou à pessoa por ele indicada.",
      D: "adolescentes entre 16 e 18 anos são penalmente imputáveis sempre que praticarem ato infracional equiparado a roubo.",
      E: "aplica-se medida socioeducativa de internação automaticamente pela própria Guarda Municipal no local da abordagem."
    },
    correct: "B",
    wrongFeedback: {
      A: "Menores de 18 anos praticam ato infracional e é vedado recolhimento em estabelecimento prisional comum (Arts. 104, 178 e 185, ECA).",
      C: "O Art. 107 do ECA exige comunicação imediata à autoridade judiciária e à família do apreendido ou à pessoa por ele indicada.",
      D: "A inimputabilidade penal até os 18 anos aplica-se a todos os atos infracionais (Art. 228, CF e Art. 104, ECA).",
      E: "Medidas socioeducativas são aplicadas exclusivamente pela autoridade judiciária após devido processo legal."
    },
    correctExplanation: "Conforme os Arts. 106 e 172 do ECA, a privação de liberdade do adolescente só ocorre em flagrante de ato infracional ou ordem judicial escrita e fundamentada, devendo o apreendido em flagrante ser encaminhado desde logo à autoridade policial competente."
  },
  {
    id: 64,
    module: "M2",
    disciplineId: "legislacao",
    topic: "Código de Trânsito Brasileiro (Lei nº 9.503/1997): Competências e Crimes",
    reviewConcept: "CTB Art. 24 define competências dos órgãos executivos de trânsito dos Municípios (integrados ao SNT): planejar, projetar, regulamentar e operar o trânsito, implantar e manter sinalização e equipamentos de controle viário, fiscalizar e aplicar penalidades nas infrações de circulação, estacionamento e parada de sua competência. Já expedir CNH e CRV/CRLV cabe aos órgãos estaduais/DF (DETRAN).",
    reviewTip: "Dica rápida CTB Art. 24: Município cuida da VIA e SINALIZAÇÃO local; Estado (DETRAN) cuida de HABILITAÇÃO (CNH) e REGISTRO/LICENCIAMENTO de veículos!",
    contextHtml: "Com base na repartição de competências do Sistema Nacional de Trânsito estabelecida no Código de Trânsito Brasileiro (Lei nº 9.503/1997), analise as atribuições abaixo.",
    prompt: "Assinale a alternativa que indica uma competência legal dos órgãos e entidades executivos de trânsito dos Municípios (Art. 24, CTB).",
    options: {
      A: "Expedir e cassar a Carteira Nacional de Habilitação (CNH) e a Permissão para Dirigir.",
      B: "Registrar, licenciar e expedir o Certificado de Registro de Veículo (CRV).",
      C: "Implantar, manter e operar o sistema de sinalização, os dispositivos e os equipamentos de controle viário no âmbito de sua circunscrição.",
      D: "Alterar nacionalmente os limites máximos de velocidade das rodovias federais.",
      E: "Julgar em última instância judicial os crimes previstos no Código de Trânsito Brasileiro."
    },
    correct: "C",
    wrongFeedback: {
      A: "Expedir e cassar CNH compete aos órgãos executivos de trânsito dos Estados e do DF (Art. 22, II, CTB).",
      B: "Registro e licenciamento de veículos competem aos órgãos estaduais/DF (Art. 22, III, CTB).",
      D: "Regulamentação de rodovias federais não compete ao órgão executivo municipal.",
      E: "Julgamento de crimes de trânsito cabe ao Poder Judiciário, não a órgão executivo municipal."
    },
    correctExplanation: "Nos termos do Art. 24, inciso III, do Código de Trânsito Brasileiro, compete aos órgãos e entidades executivos de trânsito dos Municípios, no âmbito de sua circunscrição, implantar, manter e operar o sistema de sinalização, os dispositivos e os equipamentos de controle viário."
  },
  {
    id: 65,
    module: "M2",
    disciplineId: "legislacao",
    topic: "Estatuto do Desarmamento (Lei nº 10.826/2003): Omissão de cautela e Crimes",
    reviewConcept: "Lei nº 10.826/03: Art. 12 = posse irregular de arma de uso permitido (em casa ou trabalho); Art. 13 = omissão de cautela (deixar de observar cautelas para impedir que menor de 18 anos ou deficiente mental se apodere de arma de fogo sob sua posse/propriedade); Art. 14 = porte ilegal de uso permitido; Art. 15 = disparo de arma de fogo.",
    reviewTip: "Lembre que o Art. 13 (omissão de cautela) inclui também a conduta do proprietário/diretor de empresa de segurança que não registra boletim de ocorrência e não comunica à PF nas primeiras 24h após perda/furto/roubo/extravio de arma!",
    contextHtml: "Proprietário regularmente autorizado a possuir arma de fogo de uso permitido em sua residência deixou-a carregada sobre mesa de fácil acesso na sala, sem cofre nem mecanismo de segurança. Em razão dessa negligência, seu sobrinho de 14 anos apoderou-se facilmente do armamento.",
    prompt: "À luz específica da Lei nº 10.826/2003 (Estatuto do Desarmamento), a conduta do proprietário configura o crime de",
    options: {
      A: "porte ilegal de arma de fogo de uso restrito.",
      B: "omissão de cautela (Art. 13, caput).",
      C: "comércio ilegal de arma de fogo.",
      D: "disparo de arma de fogo em via pública.",
      E: "fato atípico, porque a arma possuía registro válido na residência."
    },
    correct: "B",
    wrongFeedback: {
      A: "Não houve porte fora da residência nem arma de uso restrito.",
      C: "Não houve venda, exposição à venda ou negociação comercial.",
      D: "Não houve disparo em lugar habitado ou via pública (Art. 15).",
      E: "Mesmo com arma registrada, o Art. 13 pune deixar de observar as cautelas necessárias para impedir que menor de 18 anos ou pessoa com deficiência mental dela se apodere."
    },
    correctExplanation: "Art. 13, caput, da Lei nº 10.826/2003: Deixar de observar as cautelas necessárias para impedir que menor de 18 (dezoito) anos ou pessoa portadora de deficiência mental se apodere de arma de fogo que esteja sob sua posse ou que seja de sua propriedade (detenção de 1 a 2 anos e multa)."
  },
  {
    id: 66,
    module: "M2",
    disciplineId: "legislacao",
    topic: "Lei de Abuso de Autoridade (Lei nº 13.869/2019)",
    reviewConcept: "Art. 1º, §§ 1º e 2º da Lei nº 13.869/2019: As condutas descritas constituem crime de abuso de autoridade quando praticadas pelo agente com a FINALIDADE ESPECÍFICA de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou, ainda, por mero capricho ou satisfação pessoal. NÃO há abuso de autoridade culposo, e divergência na interpretação de lei ou avaliação de fatos/provas não configura abuso.",
    reviewTip: "Três elementos do dolo específico do Art. 1º, § 1º: prejudicar outrem, beneficiar a si/terceiro ou mero capricho/satisfação pessoal. Sem esse fim especial, não há crime da Lei 13.869/19!",
    contextHtml: "Durante processo administrativo e criminal para apurar suposto abuso de autoridade imputado a agente público com base na Lei nº 13.869/2019, restou provado que houve divergência técnica razoável na interpretação de dispositivo legal ambíguo e ausência total de intenção de prejudicar outrem, beneficiar a si/terceiro ou agir por mero capricho.",
    prompt: "Considerando as disposições gerais da Lei nº 13.869/2019 (Art. 1º, §§ 1º e 2º), é correto afirmar que",
    options: {
      A: "configura-se crime de abuso de autoridade na modalidade culposa sempre que houver erro interpretativo.",
      B: "a divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso de autoridade, exigindo-se finalidade específica de prejudicar, beneficiar ou agir por mero capricho/satisfação pessoal.",
      C: "os crimes da Lei nº 13.869/2019 prescindem de qualquer elemento subjetivo específico.",
      D: "agentes públicos sem vínculo efetivo ou militares não se sujeitam à Lei de Abuso de Autoridade.",
      E: "os crimes previstos nessa lei são todos de ação penal privada exclusiva."
    },
    correct: "B",
    wrongFeedback: {
      A: "Não existe modalidade culposa na Lei nº 13.869/2019 — exige-se dolo direto + finalidade específica.",
      C: "O Art. 1º, § 1º exige expressamente o dolo específico (prejudicar outrem, beneficiar a si/terceiro, ou mero capricho/satisfação pessoal).",
      D: "O Art. 2º abrange qualquer agente público, servidor ou não, da administração direta, indireta ou fundacional, inclusive membros dos Poderes, MP, Tribunais de Contas e militares.",
      E: "Pelo Art. 3º, os crimes previstos na Lei nº 13.869/2019 são de ação penal pública incondicionada (admitida privada subsidiária se o MP não oferecer denúncia no prazo)."
    },
    correctExplanation: "O Art. 1º, §§ 1º e 2º, da Lei nº 13.869/2019 exige finalidade específica (prejudicar, beneficiar ou agir por capricho/satisfação pessoal) e afasta expressamente a configuração de crime de hermenêutica por divergência na interpretação legal ou valoração de fatos e provas."
  },
  {
    id: 67,
    module: "M2",
    disciplineId: "legislacao",
    topic: "Lei de Licitações e Contratos Administrativos (Lei nº 14.133/2021)",
    reviewConcept: "Na Nova Lei de Licitações (Lei nº 14.133/2021, Art. 28), existem exatamente 5 modalidades de licitação: I — pregão; II — concorrência; III — concurso; IV — leilão; V — diálogo competitivo. Foram EXTINTAS as antigas modalidades 'tomada de preços' e 'convite' (da revogada Lei 8.666/93).",
    reviewTip: "Memorize as 5 modalidades atuais da Lei nº 14.133/21: Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo (lembre: entrou Diálogo Competitivo; saíram Convite e Tomada de Preços!).",
    contextHtml: "A Prefeitura Municipal pretende iniciar procedimento licitatório regido integralmente pela Lei nº 14.133/2021, utilizando modalidade inovadora destinada à contratação de objetos com inovação tecnológica ou técnica em que a Administração realiza diálogos prévios com licitantes selecionados para desenvolver alternativas capazes de atender às suas necessidades.",
    prompt: "Nos termos do Art. 28 da Lei nº 14.133/2021, as modalidades de licitação vigentes admitidas incluem a modalidade descrita acima, denominada",
    options: {
      A: "tomada de preços.",
      B: "carta-convite.",
      C: "diálogo competitivo.",
      D: "pregão presencial de convite.",
      E: "registro cadastral sumário."
    },
    correct: "C",
    wrongFeedback: {
      A: "Tomada de preços existia na Lei nº 8.666/1993 e foi extinta pela Lei nº 14.133/2021.",
      B: "Convite também foi extinto pela Nova Lei de Licitações.",
      D: "Pregão destina-se à aquisição de bens e serviços comuns (critério menor preço ou maior desconto), não a diálogos prévios para soluções inovadoras.",
      E: "Registro cadastral é instrumento auxiliar (Art. 78), não modalidade de licitação."
    },
    correctExplanation: "O Art. 28, V, e Art. 32 da Lei nº 14.133/2021 instituíram o 'diálogo competitivo' como modalidade de licitação voltada à contratação de obras, serviços e compras em que a Administração dialoga com licitantes previamente selecionados para construir soluções técnicas ou inovadoras."
  },
  {
    id: 68,
    module: "M2",
    disciplineId: "legislacao",
    topic: "Regime Jurídico Único de Salvador (LC nº 01/1991): Provimento e Estágio Probatório",
    reviewConcept: "Nos regimes estatutários e na LC nº 01/1991 do Município do Salvador (citada no Edital 2026): Reintegração é a reinvestidura do servidor estável no cargo anteriormente ocupado quando invalidada a sua demissão; Recondução é o retorno do servidor estável ao cargo anteriormente ocupado (ex.: inabilitação em estágio probatório de outro cargo ou reintegração do anterior ocupante).",
    reviewTip: "Dica clássica: REINTEGRAÇÃO = anulação de demissão; RECONDUÇÃO = volta ao cargo antigo (por reprovação em estágio probatório do novo cargo ou porque o antigo dono do cargo voltou reintegrado); REVERSÃO = volta do aposentado!",
    contextHtml: "Carlos, servidor público efetivo e estável do Município de Salvador, tomou posse em novo cargo público municipal por aprovação em concurso, ficando o novo cargo vago em razão da demissão do servidor Pedro. Meses depois, decisão judicial anulou a demissão de Pedro e determinou o seu retorno ao cargo, motivo pelo qual Carlos retornou ao seu cargo de origem que ainda se encontrava vago.",
    prompt: "Considerando os institutos clássicos de provimento funcional aplicados na sistemática da Lei Complementar Municipal nº 01/1991 e no direito estatutário municipal, os retornos de Pedro e de Carlos denominam-se, respectivamente,",
    options: {
      A: "readaptação e reversão.",
      B: "reintegração e recondução.",
      C: "recondução e aproveitamento.",
      D: "reversão e remoção.",
      E: "aproveitamento e reintegração."
    },
    correct: "B",
    wrongFeedback: {
      A: "Readaptação decorre de limitação física/mental do servidor; reversão é o retorno de servidor aposentado à atividade.",
      C: "Inverte os institutos e confunde recondução com aproveitamento (que é o retorno do servidor em disponibilidade).",
      D: "Remoção é apenas deslocamento do servidor no quadro sem alteração do cargo.",
      E: "Pedro teve sua demissão anulada (reintegração), enquanto Carlos regressou ao cargo anterior por força da volta do titular (recondução)."
    },
    correctExplanation: "Pedro, demitido e devolvido ao cargo por força de decisão judicial anulatória, experimenta a REINTEGRAÇÃO. Carlos, servidor estável que retorna ao cargo anteriormente ocupado em decorrência da reintegração do antigo ocupante, passa pela RECONDUÇÃO."
  },
  {
    id: 69,
    module: "M2",
    disciplineId: "legislacao",
    topic: "Legislação Específica da GCM Salvador (Lei nº 9.640/2022 e Normas do Edital)",
    reviewConcept: "Conforme o Edital nº 002/2026 (itens 1.1, 1.6, 3.2, 7.18 e 18.14), com fundamento na Lei Municipal nº 9.640/2022, LC nº 01/1991 e Lei nº 13.022/2014: ingresso na Classe Inicial de Guarda Civil Municipal - 3ª Classe, Nível I; reserva de 20% das vagas para candidatas do sexo feminino; jornada de 40h semanais; estágio probatório de 3 anos com Avaliação Especial de Desempenho.",
    reviewTip: "Atenção aos dados expressos no Edital nº 002/2026: 3ª Classe (Nível I) + 40h + 20% reserva feminina (Lei 9.640/2022) + estágio probatório de 3 anos!",
    contextHtml: "Com base nas disposições da Lei Municipal nº 9.640/2022, da Lei Complementar nº 01/1991 e das normas regulamentares expressas no Edital nº 002/2026 sobre o cargo de Guarda Civil Municipal de Salvador, analise as afirmativas:<ol class='question-statements'><li><strong>I.</strong> A investidura no cargo ocorre na Classe Inicial de Guarda Civil Municipal — 3ª Classe, no nível I, com carga horária de 40 horas semanais.</li><li><strong>II.</strong> Cumprindo a Lei Municipal nº 9.640/2022 e a Lei Federal nº 13.022/2014, há reserva de 20% (vinte por cento) das vagas ofertadas para candidatas do sexo feminino.</li><li><strong>III.</strong> O servidor empossado fica isento de estágio probatório e adquire estabilidade imediatamente na data da assinatura do termo de posse.</li></ol>",
    prompt: "Está correto o que se afirma em",
    options: {
      A: "I, apenas.",
      B: "II, apenas.",
      C: "I e II, apenas.",
      D: "II e III, apenas.",
      E: "I, II e III."
    },
    correct: "C",
    wrongFeedback: {
      A: "Além da afirmativa I, a afirmativa II sobre a reserva de 20% de vagas para o sexo feminino também é expressa na Lei nº 9.640/2022 e no Edital.",
      B: "A afirmativa I também está integralmente correta (3ª Classe, nível I, 40h).",
      D: "A afirmativa III é falsa: ao entrar em exercício, o servidor nomeado para cargo efetivo cumpre estágio probatório de 3 (três) anos (Art. 41, CF/88 e item 18.14 do Edital).",
      E: "A afirmativa III contraria a Constituição Federal e o Edital, pois a estabilidade exige 3 anos de efetivo exercício e avaliação especial de desempenho."
    },
    correctExplanation: "Conforme os itens 1.1, 1.6, 3.1, 7.18 e 18.14 do Edital nº 002/2026 e a Lei nº 9.640/2022, a investidura dá-se na 3ª Classe, nível I (40h), com reserva de 20% das vagas para candidatas do sexo feminino e estágio probatório de 3 anos (com Avaliação Especial de Desempenho)."
  },
  {
    id: 70,
    module: "M2",
    disciplineId: "legislacao",
    topic: "Lei Orgânica do Município de Salvador e Código Tributário Municipal (Lei nº 7.186/2006)",
    reviewConcept: "Na Lei Orgânica do Município de Salvador: compete privativamente à Câmara Municipal elaborar seu Regimento Interno e apreciar/rejeitar veto do Prefeito Municipal. No Sistema Tributário Municipal (Art. 156, CF/88 e Lei Municipal nº 7.186/2006): são impostos de competência do Município o IPTU, o ITBI (transmissão inter vivos de imóveis) e o ISS/ISSQN.",
    reviewTip: "Regra mnemônica dos impostos municipais: I-P-T-U, I-T-B-I e I-S-S. Já IPVA, ITCMD (causa mortis/doação) e ICMS pertencem aos Estados/DF!",
    contextHtml: "Considerando as competências constitucionais tributárias dos Municípios refletidas no Código Tributário e de Rendas do Município de Salvador (Lei Municipal nº 7.186/2006) e o processo legislativo previsto na Lei Orgânica Municipal,",
    prompt: "assinale a alternativa correta.",
    options: {
      A: "Compete ao Município de Salvador instituir e cobrar o IPVA e o ICMS como impostos exclusivamente municipais.",
      B: "O veto aposto pelo Prefeito Municipal a projeto de lei aprovado pelo Legislativo somente pode ser rejeitado pelo Poder Judiciário.",
      C: "Compete ao Município instituir impostos sobre propriedade predial e territorial urbana (IPTU), transmissão inter vivos de bens imóveis (ITBI) e serviços de qualquer natureza (ISS), cabendo privativamente à Câmara Municipal elaborar seu regimento interno e deliberar sobre eventual rejeição de veto do Prefeito.",
      D: "A elaboração do Regimento Interno da Câmara Municipal de Salvador depende de medida provisória editada pelo Prefeito.",
      E: "O imposto sobre transmissão causa mortis e doação (ITCMD) integra a competência tributária exclusiva dos Municípios."
    },
    correct: "C",
    wrongFeedback: {
      A: "IPVA e ICMS são impostos de competência dos Estados e do Distrito Federal (Art. 155, CF/88).",
      B: "Pelo sistema de freios e contrapesos previsto na Lei Orgânica, a rejeição de veto do Prefeito compete exclusivamente à Câmara Municipal.",
      D: "Pela autonomia do Poder Legislativo municipal, o Regimento Interno é ato normativo privativo da Câmara Municipal.",
      E: "O ITCMD (causa mortis e doação) é imposto de competência estadual/distrital (Art. 155, I, CF/88); ao Município compete apenas o ITBI (inter vivos a título oneroso)."
    },
    correctExplanation: "A alternativa C reúne corretamente as duas previsões: no campo tributário municipal (Art. 156, CF/88 e Lei nº 7.186/2006), os impostos municipais são IPTU, ITBI e ISS; na Lei Orgânica de Salvador, cabe privativamente à Câmara Municipal elaborar seu regimento interno e deliberar sobre a manutenção ou rejeição do veto do Prefeito."
  }
];



/* ==========================================================================
   3. ESTADO GLOBAL DA PROVA SIMULADA (70 QUESTÕES)
   ========================================================================== */
const TOTAL_QUESTIONS = questionsData.length;

const state = {
  selected: new Array(TOTAL_QUESTIONS).fill(null),
  confirmed: new Array(TOTAL_QUESTIONS).fill(null), // { chosen, isCorrect, isBlank }
  elapsedSeconds: 0,
  timerInterval: null,
  isCompleted: false
};

/* ==========================================================================
   4. INICIALIZAÇÃO E LÓGICA INTERATIVA
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const timerEl = document.getElementById("sim-timer");
  const timerStateEl = document.getElementById("sim-timer-state");
  const btnFinishTopEl = document.getElementById("btn-finish-exam-top");
  const btnFinishBottomEl = document.getElementById("btn-finish-exam-bottom");
  const btnResetRequestEl = document.getElementById("btn-reset-request");
  const btnResetBottomEl = document.getElementById("btn-reset-bottom");

  const statAnsweredEl = document.getElementById("stat-answered");
  const statMarkedPendingEl = document.getElementById("stat-marked-pending");
  const statCorrectEl = document.getElementById("stat-correct");
  const statWrongEl = document.getElementById("stat-wrong");
  const statAccuracyEl = document.getElementById("stat-accuracy");
  const statTotalAccuracyEl = document.getElementById("stat-total-accuracy");
  const statRemainingEl = document.getElementById("stat-remaining");

  const disciplineJumpPillsEl = document.getElementById("discipline-jump-pills");
  const mapDotsM1El = document.getElementById("map-dots-m1");
  const mapDotsM2El = document.getElementById("map-dots-m2");
  const allQuestionsContainerEl = document.getElementById("all-questions-container");
  const examFinishDescEl = document.getElementById("exam-finish-desc");

  const approvalStatusBannerEl = document.getElementById("approval-status-banner");
  const approvalOverallPillEl = document.getElementById("approval-overall-pill");
  const approvalStatusTextEl = document.getElementById("approval-status-text");

  const benchM1BadgeEl = document.getElementById("bench-m1-badge");
  const benchM1FillEl = document.getElementById("bench-m1-fill");
  const benchM2BadgeEl = document.getElementById("bench-m2-badge");
  const benchM2FillEl = document.getElementById("bench-m2-fill");
  const benchTotalBadgeEl = document.getElementById("bench-total-badge");
  const benchTotalFillEl = document.getElementById("bench-total-fill");
  const panelDisciplineListEl = document.getElementById("panel-discipline-list");

  const summarySectionEl = document.getElementById("summary-section");
  const summaryStatusBadgeEl = document.getElementById("summary-status-badge");
  const summaryLeadEl = document.getElementById("summary-lead");
  const summaryMetricsGridEl = document.getElementById("summary-metrics-grid");
  const summaryEditalBoxEl = document.getElementById("summary-edital-box");
  const summaryDisciplinesTbodyEl = document.getElementById("summary-disciplines-tbody");
  const summaryStrengthsEl = document.getElementById("summary-strengths");
  const summaryWeaknessesEl = document.getElementById("summary-weaknesses");
  const btnSummaryTopQuestionsEl = document.getElementById("btn-summary-top-questions");
  const btnSummaryResetEl = document.getElementById("btn-summary-reset");

  const resetModalEl = document.getElementById("reset-modal");
  const btnResetCancelEl = document.getElementById("btn-reset-cancel");
  const btnResetConfirmEl = document.getElementById("btn-reset-confirm");

  const snackbarEl = document.getElementById("portal-snackbar");
  const snackbarMessageEl = document.getElementById("snackbar-message");
  const snackbarCloseEl = document.getElementById("snackbar-close");
  let snackbarTimer = null;

  /* ------------------------------------------------------------------------
     A. UTILITÁRIOS E SNACKBAR
     ------------------------------------------------------------------------ */
  function showSnackbar(message) {
    if (!snackbarEl || !snackbarMessageEl) return;
    snackbarMessageEl.textContent = message;
    snackbarEl.hidden = false;
    if (snackbarTimer) clearTimeout(snackbarTimer);
    snackbarTimer = setTimeout(() => {
      snackbarEl.hidden = true;
    }, 5000);
  }

  if (snackbarCloseEl && snackbarEl) {
    snackbarCloseEl.addEventListener("click", () => {
      snackbarEl.hidden = true;
      if (snackbarTimer) clearTimeout(snackbarTimer);
    });
  }

  function formatPct(value) {
    return `${value.toFixed(1).replace(".", ",")}%`;
  }

  function getDisciplineById(id) {
    return DISCIPLINES_META.find((disc) => disc.id === id);
  }

  /* ------------------------------------------------------------------------
     B. CRONÔMETRO AUTOMÁTICO (HH:MM:SS)
     ------------------------------------------------------------------------ */
  function formatTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return [hours, minutes, seconds].map((n) => String(n).padStart(2, "0")).join(":");
  }

  function updateTimerDisplay() {
    timerEl.textContent = formatTime(state.elapsedSeconds);
    if (state.isCompleted) {
      timerStateEl.textContent = "Concluído";
      timerStateEl.classList.add("is-stopped");
    } else {
      timerStateEl.textContent = "Em andamento";
      timerStateEl.classList.remove("is-stopped");
    }
  }

  function stopTimer() {
    if (state.timerInterval !== null) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    updateTimerDisplay();
  }

  function startTimer() {
    stopTimer();
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
      state.elapsedSeconds += 1;
      updateTimerDisplay();
    }, 1000);
  }

  /* ------------------------------------------------------------------------
     C. CÁLCULO DE MÉTRICAS (GERAL, MÓDULOS E 8 DISCIPLINAS)
     ------------------------------------------------------------------------ */
  function computeMetrics() {
    let answered = 0;
    let markedPending = 0;
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    let confirmedRecords = 0;

    let m1Correct = 0;
    let m1Answered = 0;
    let m2Correct = 0;
    let m2Answered = 0;

    const disciplineStats = {};
    DISCIPLINES_META.forEach((disc) => {
      disciplineStats[disc.id] = {
        ...disc,
        correct: 0,
        wrong: 0,
        answered: 0
      };
    });

    questionsData.forEach((q, idx) => {
      const conf = state.confirmed[idx];
      const sel = state.selected[idx];
      const discStat = disciplineStats[q.disciplineId];

      if (conf) {
        confirmedRecords += 1;
        if (conf.isBlank) {
          blank += 1;
        } else {
          answered += 1;
          discStat.answered += 1;
          if (q.module === "M1") m1Answered += 1;
          else m2Answered += 1;

          if (conf.isCorrect) {
            correct += 1;
            discStat.correct += 1;
            if (q.module === "M1") m1Correct += 1;
            else m2Correct += 1;
          } else {
            wrong += 1;
            discStat.wrong += 1;
          }
        }
      } else if (sel !== null) {
        markedPending += 1;
      }
    });

    const remaining = state.isCompleted ? 0 : TOTAL_QUESTIONS - answered;
    const accuracy = answered > 0 ? (correct / answered) * 100 : 0;
    const totalAccuracy = (correct / TOTAL_QUESTIONS) * 100;

    return {
      answered,
      markedPending,
      correct,
      wrong,
      blank,
      confirmedRecords,
      remaining,
      accuracy,
      totalAccuracy,
      m1Correct,
      m1Answered,
      m2Correct,
      m2Answered,
      disciplineStats
    };
  }

  /* ------------------------------------------------------------------------
     D. ATUALIZAÇÃO DO MONITOR, MAPA E PAINEL DE APROVAÇÃO (EDITAL 2026)
     ------------------------------------------------------------------------ */
  function updateMapDots() {
    questionsData.forEach((q, idx) => {
      const dot = document.getElementById(`map-dot-${q.id}`);
      if (!dot) return;

      dot.classList.remove("is-selected", "is-correct", "is-wrong");
      const conf = state.confirmed[idx];
      const sel = state.selected[idx];

      if (conf) {
        if (conf.isCorrect) {
          dot.classList.add("is-correct");
          dot.setAttribute("aria-label", `Questão ${q.id}: correta`);
        } else {
          dot.classList.add("is-wrong");
          dot.setAttribute("aria-label", conf.isBlank ? `Questão ${q.id}: em branco` : `Questão ${q.id}: incorreta`);
        }
      } else if (sel) {
        dot.classList.add("is-selected");
        dot.setAttribute("aria-label", `Questão ${q.id}: alternativa ${sel} marcada`);
      } else {
        dot.setAttribute("aria-label", `Ir para questão ${q.id}`);
      }
    });
  }

  function updateMonitorAndApproval() {
    const metrics = computeMetrics();

    statAnsweredEl.textContent = String(metrics.answered);
    statMarkedPendingEl.textContent = String(metrics.markedPending);
    statCorrectEl.textContent = String(metrics.correct);
    statWrongEl.textContent = String(metrics.wrong);
    statAccuracyEl.textContent = formatPct(metrics.accuracy);
    statTotalAccuracyEl.textContent = formatPct(metrics.totalAccuracy);
    statRemainingEl.textContent = String(metrics.remaining);

    // Barras de critérios eliminatórios (Item 9.13)
    const minM1 = EDITAL_2026.modulos.M1.minimoAcertos; // 14
    const minM2 = EDITAL_2026.modulos.M2.minimoAcertos; // 21
    const minTotal = EDITAL_2026.minimoTotal; // 35

    const m1Pct = Math.min(100, (metrics.m1Correct / minM1) * 100);
    benchM1FillEl.style.width = `${m1Pct.toFixed(0)}%`;
    if (metrics.m1Correct >= minM1) {
      benchM1BadgeEl.textContent = `Atingido (${metrics.m1Correct}/${minM1})`;
      benchM1BadgeEl.className = "benchmark-badge is-met";
      benchM1FillEl.classList.add("is-met");
    } else {
      const missM1 = minM1 - metrics.m1Correct;
      benchM1BadgeEl.textContent = `${metrics.m1Correct}/${minM1} (faltam ${missM1})`;
      benchM1BadgeEl.className = state.isCompleted ? "benchmark-badge is-below" : "benchmark-badge";
      benchM1FillEl.classList.remove("is-met");
    }

    const m2Pct = Math.min(100, (metrics.m2Correct / minM2) * 100);
    benchM2FillEl.style.width = `${m2Pct.toFixed(0)}%`;
    if (metrics.m2Correct >= minM2) {
      benchM2BadgeEl.textContent = `Atingido (${metrics.m2Correct}/${minM2})`;
      benchM2BadgeEl.className = "benchmark-badge is-met";
      benchM2FillEl.classList.add("is-met");
    } else {
      const missM2 = minM2 - metrics.m2Correct;
      benchM2BadgeEl.textContent = `${metrics.m2Correct}/${minM2} (faltam ${missM2})`;
      benchM2BadgeEl.className = state.isCompleted ? "benchmark-badge is-below" : "benchmark-badge";
      benchM2FillEl.classList.remove("is-met");
    }

    const totPct = Math.min(100, (metrics.correct / minTotal) * 100);
    benchTotalFillEl.style.width = `${totPct.toFixed(0)}%`;
    if (metrics.correct >= minTotal) {
      benchTotalBadgeEl.textContent = `Atingido (${metrics.correct}/${minTotal})`;
      benchTotalBadgeEl.className = "benchmark-badge is-met";
      benchTotalFillEl.classList.add("is-met");
    } else {
      const missTot = minTotal - metrics.correct;
      benchTotalBadgeEl.textContent = `${metrics.correct}/${minTotal} (faltam ${missTot})`;
      benchTotalBadgeEl.className = state.isCompleted ? "benchmark-badge is-below" : "benchmark-badge";
      benchTotalFillEl.classList.remove("is-met");
    }

    // Lista por disciplina no painel lateral
    panelDisciplineListEl.innerHTML = DISCIPLINES_META.map((disc) => {
      const st = metrics.disciplineStats[disc.id];
      return `
        <li class="discipline-breakdown-item">
          <span class="discipline-breakdown-name">${disc.code}. ${disc.title}</span>
          <span class="discipline-breakdown-score">${st.correct}/${disc.expectedCount} acertos</span>
        </li>
      `;
    }).join("");

    // Banner principal do Painel de Aprovação
    const metM1 = metrics.m1Correct >= minM1;
    const metM2 = metrics.m2Correct >= minM2;
    const metTotal = metrics.correct >= minTotal;
    const isApproved = metM1 && metM2 && metTotal;

    if (!state.isCompleted) {
      approvalStatusBannerEl.className = "approval-status-banner status-progress";
      approvalOverallPillEl.textContent =
        metrics.answered === 0 && metrics.markedPending === 0
          ? "Prova em andamento"
          : `Em andamento · ${metrics.correct}/${TOTAL_QUESTIONS} pts confirmados`;
      approvalStatusTextEl.innerHTML =
        `Para aprovação na Prova Objetiva (item 9.13), cumpra cumulativamente: <strong>Módulo I ≥ 14</strong> (atual: ${metrics.m1Correct}), <strong>Módulo II ≥ 21</strong> (atual: ${metrics.m2Correct}) e <strong>Total ≥ 35</strong> (atual: ${metrics.correct}).`;
    } else if (isApproved) {
      approvalStatusBannerEl.className = "approval-status-banner status-approved";
      approvalOverallPillEl.textContent = "Aprovado na Prova Objetiva (Item 9.13)";
      approvalStatusTextEl.innerHTML =
        `Parabéns! Você obteve <strong>${metrics.correct} de 70 pontos (${formatPct(metrics.totalAccuracy)})</strong>, cumprindo os três mínimos eliminatórios: Módulo I (${metrics.m1Correct}/28), Módulo II (${metrics.m2Correct}/42) e Total (${metrics.correct}/70). A convocação ao TAF ainda depende da <strong>nota de corte classificatória (500 vagas)</strong>.`;
    } else {
      const falhas = [];
      if (!metM1) falhas.push(`Módulo I (${metrics.m1Correct}/${minM1} mín.)`);
      if (!metM2) falhas.push(`Módulo II (${metrics.m2Correct}/${minM2} mín.)`);
      if (!metTotal) falhas.push(`Total (${metrics.correct}/${minTotal} mín.)`);

      approvalStatusBannerEl.className = "approval-status-banner status-eliminated";
      approvalOverallPillEl.textContent = "Eliminado pelos critérios mínimos (Item 9.13 / 9.14)";
      approvalStatusTextEl.innerHTML =
        `Pontuação final: <strong>${metrics.correct} de 70 pontos (${formatPct(metrics.totalAccuracy)})</strong>. Critério(s) não atingido(s): <strong>${falhas.join(", ")}</strong>.`;
    }

    if (state.isCompleted) {
      btnFinishTopEl.disabled = true;
      btnFinishBottomEl.disabled = true;
      examFinishDescEl.textContent =
        "Prova finalizada e corrigida na íntegra. Consulte os comentários questão a questão ou o Resultado Geral no topo do caderno.";
    } else {
      btnFinishTopEl.disabled = false;
      btnFinishBottomEl.disabled = false;
      examFinishDescEl.textContent =
        "Você pode confirmar cada questão individualmente ou clicar abaixo para corrigir todas as questões marcadas de uma só vez, encerrar o cronômetro e gerar o boletim completo do Edital nº 002/2026.";
    }

    updateMapDots();
  }

  /* ------------------------------------------------------------------------
     E. RENDERIZAÇÃO DO MAPA E DAS 70 QUESTÕES NA MESMA PÁGINA
     ------------------------------------------------------------------------ */
  function buildQuestionCardHtml(q, idx) {
    const disc = getDisciplineById(q.disciplineId);
    const numStr = String(q.id).padStart(2, "0");

    const optionsHtml = ["A", "B", "C", "D", "E"]
      .map((letter) => {
        const inputId = `q-${q.id}-opt-${letter}`;
        return `
          <div class="option-item" data-option-item="${letter}">
            <input
              type="radio"
              class="option-radio"
              name="question-${q.id}"
              id="${inputId}"
              value="${letter}"
            >
            <label class="option-label" for="${inputId}">
              <span class="option-letter">${letter}</span>
              <span class="option-text">${q.options[letter]}</span>
            </label>
          </div>
        `;
      })
      .join("");

    return `
      <article class="sim-card exam-question-card" id="q-${q.id}" data-question-index="${idx}" aria-labelledby="q-heading-${q.id}">
        <div class="exam-question-header">
          <div class="exam-question-badges">
            <span class="exam-q-num">Questão ${numStr} de 70</span>
            <span class="exam-q-topic">${disc.code}. ${disc.title} · ${q.topic}</span>
          </div>
          <span class="exam-status-chip" id="q-status-${q.id}">Aberta</span>
        </div>

        <details class="exam-review-details">
          <summary class="exam-review-summary">
            <span>Revisão teórica rápida do tema</span>
            <span class="exam-review-toggle-hint">Expandir resumo</span>
          </summary>
          <div class="exam-review-content">
            <p>${q.reviewConcept}</p>
            <div class="exam-review-tip">
              <strong>Dica de prova:</strong> ${q.reviewTip}
            </div>
          </div>
        </details>

        ${q.contextHtml ? `<div class="question-context">${q.contextHtml}</div>` : ""}

        <h3 class="question-prompt" id="q-heading-${q.id}">${q.prompt}</h3>

        <fieldset class="options-fieldset">
          <legend class="sr-only">Alternativas da questão ${numStr}</legend>
          <div class="options-list" id="q-options-${q.id}">
            ${optionsHtml}
          </div>
        </fieldset>

        <div class="question-actions">
          <button type="button" class="btn-sim-primary btn-confirm-question" id="btn-confirm-${q.id}" data-confirm-index="${idx}" disabled>
            Confirmar questão
          </button>
          <span class="action-hint" id="q-hint-${q.id}">Selecione uma alternativa (A a E) para confirmar ou finalize a prova ao término.</span>
        </div>

        <div class="exam-feedback-inline" id="q-feedback-${q.id}" aria-live="polite" hidden></div>
      </article>
    `;
  }

  function renderExamSheet() {
    // 1. Atalhos por disciplina no Mapa da Prova
    disciplineJumpPillsEl.innerHTML = DISCIPLINES_META.map(
      (disc) => `
        <a href="#${disc.anchor}" class="jump-pill">
          <span>${disc.code}. ${disc.title}</span>
          <span class="jump-pill-count">${disc.expectedCount} q.</span>
        </a>
      `
    ).join("");

    // 2. Pontos no Mapa (01..28 e 29..70)
    const m1Dots = [];
    const m2Dots = [];
    questionsData.forEach((q) => {
      const btnHtml = `<a href="#q-${q.id}" class="map-dot" id="map-dot-${q.id}" aria-label="Ir para questão ${q.id}">${String(q.id).padStart(2, "0")}</a>`;
      if (q.module === "M1") m1Dots.push(btnHtml);
      else m2Dots.push(btnHtml);
    });
    mapDotsM1El.innerHTML = m1Dots.join("");
    mapDotsM2El.innerHTML = m2Dots.join("");

    // 3. Renderização em página única de todos os Módulos, Disciplinas e 70 Questões
    const modulesOrder = ["M1", "M2"];
    const sectionsHtml = modulesOrder
      .map((modKey) => {
        const modInfo = EDITAL_2026.modulos[modKey];
        const modDisciplines = DISCIPLINES_META.filter((d) => d.module === modKey);

        const disciplinesHtml = modDisciplines
          .map((disc) => {
            const discQuestions = questionsData
              .map((q, idx) => ({ q, idx }))
              .filter(({ q }) => q.disciplineId === disc.id);

            const cardsHtml = discQuestions
              .map(({ q, idx }) => buildQuestionCardHtml(q, idx))
              .join("");

            return `
              <section class="exam-discipline-group" id="${disc.anchor}" aria-labelledby="heading-${disc.anchor}">
                <header class="exam-discipline-header">
                  <h3 class="exam-discipline-title" id="heading-${disc.anchor}">${disc.code}. ${disc.title}</h3>
                  <span class="exam-discipline-meta">${discQuestions.length} questões (Edital 2026)</span>
                </header>
                ${cardsHtml}
              </section>
            `;
          })
          .join("");

        return `
          <section class="exam-module-section" id="modulo-${modKey.toLowerCase()}" aria-labelledby="heading-modulo-${modKey}">
            <header class="exam-module-banner">
              <span class="exam-module-kicker">Edital nº 002/2026 · ${modInfo.totalQuestoes} questões</span>
              <h2 class="exam-module-title" id="heading-modulo-${modKey}">${modInfo.title}</h2>
              <p class="exam-module-desc">${modInfo.desc}</p>
            </header>
            ${disciplinesHtml}
          </section>
        `;
      })
      .join("");

    allQuestionsContainerEl.innerHTML = sectionsHtml;
  }

  /* ------------------------------------------------------------------------
     F. CORREÇÃO INDIVIDUAL E EM LOTE DAS QUESTÕES
     ------------------------------------------------------------------------ */
  function renderQuestionCorrection(idx) {
    const q = questionsData[idx];
    const conf = state.confirmed[idx];
    const cardEl = document.getElementById(`q-${q.id}`);
    const statusChipEl = document.getElementById(`q-status-${q.id}`);
    const optionsWrapEl = document.getElementById(`q-options-${q.id}`);
    const confirmBtnEl = document.getElementById(`btn-confirm-${q.id}`);
    const hintEl = document.getElementById(`q-hint-${q.id}`);
    const feedbackEl = document.getElementById(`q-feedback-${q.id}`);

    if (!cardEl || !conf) return;

    // Bloqueia opções e aplica estilos de certo/errado
    optionsWrapEl.querySelectorAll(".option-item").forEach((itemEl) => {
      const letter = itemEl.getAttribute("data-option-item");
      const radioEl = itemEl.querySelector(".option-radio");
      radioEl.disabled = true;
      itemEl.classList.add("is-locked");

      // Remove badge anterior se houver
      const existingTag = itemEl.querySelector(".option-status-tag");
      if (existingTag) existingTag.remove();

      if (letter === q.correct) {
        itemEl.classList.add("is-correct");
        const tag = document.createElement("span");
        tag.className = "option-status-tag";
        tag.textContent = conf.chosen === letter ? "✓ Sua resposta" : "✓ Gabarito";
        itemEl.querySelector(".option-label").appendChild(tag);
      } else if (conf.chosen && letter === conf.chosen && !conf.isCorrect) {
        itemEl.classList.add("is-wrong");
        const tag = document.createElement("span");
        tag.className = "option-status-tag";
        tag.textContent = "✗ Marcada";
        itemEl.querySelector(".option-label").appendChild(tag);
      }
    });

    confirmBtnEl.disabled = true;
    confirmBtnEl.textContent = "Questão corrigida";

    if (conf.isBlank) {
      statusChipEl.className = "exam-status-chip is-wrong";
      statusChipEl.textContent = "Em branco (0 pt)";
      hintEl.textContent = `Questão finalizada sem marcação. Gabarito oficial: alternativa ${q.correct}.`;
      feedbackEl.className = "exam-feedback-inline is-wrong";
      feedbackEl.innerHTML = `
        <div class="feedback-banner">
          <span class="feedback-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
          </span>
          <div>
            <h4 class="feedback-status-title">Questão não respondida (Em branco)</h4>
            <p class="feedback-status-sub">Gabarito oficial: <strong>alternativa ${q.correct}</strong>.</p>
          </div>
        </div>
        <div class="feedback-explanation">
          <div class="feedback-correct-why">
            <strong>Fundamentação da alternativa ${q.correct}:</strong><br>${q.correctExplanation}
          </div>
        </div>
      `;
    } else if (conf.isCorrect) {
      statusChipEl.className = "exam-status-chip is-correct";
      statusChipEl.textContent = "Correta (+1 pt)";
      hintEl.textContent = `Resposta confirmada e correta (${conf.chosen}).`;
      feedbackEl.className = "exam-feedback-inline is-correct";
      feedbackEl.innerHTML = `
        <div class="feedback-banner">
          <span class="feedback-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
          </span>
          <div>
            <h4 class="feedback-status-title">Resposta correta!</h4>
            <p class="feedback-status-sub">Você marcou a <strong>alternativa ${q.correct}</strong> (+1 ponto).</p>
          </div>
        </div>
        <div class="feedback-explanation">
          <div class="feedback-correct-why">${q.correctExplanation}</div>
        </div>
      `;
    } else {
      statusChipEl.className = "exam-status-chip is-wrong";
      statusChipEl.textContent = "Incorreta (0 pt)";
      hintEl.textContent = `Você marcou ${conf.chosen}. Gabarito oficial: ${q.correct}.`;
      feedbackEl.className = "exam-feedback-inline is-wrong";
      feedbackEl.innerHTML = `
        <div class="feedback-banner">
          <span class="feedback-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/></svg>
          </span>
          <div>
            <h4 class="feedback-status-title">Resposta incorreta</h4>
            <p class="feedback-status-sub">Você marcou <strong>${conf.chosen}</strong>, mas o gabarito é a <strong>alternativa ${q.correct}</strong>.</p>
          </div>
        </div>
        <div class="feedback-explanation">
          <div class="feedback-wrong-why">
            <strong>Por que a alternativa ${conf.chosen} está incorreta:</strong><br>${q.wrongFeedback[conf.chosen]}
          </div>
          <div class="feedback-correct-why">
            <strong>Por que a alternativa ${q.correct} está correta:</strong><br>${q.correctExplanation}
          </div>
        </div>
      `;
    }

    feedbackEl.hidden = false;
  }

  function confirmSingleQuestion(idx) {
    if (state.confirmed[idx] !== null || state.selected[idx] === null) return;

    const q = questionsData[idx];
    const chosen = state.selected[idx];
    state.confirmed[idx] = {
      chosen,
      isCorrect: chosen === q.correct,
      isBlank: false
    };

    renderQuestionCorrection(idx);

    const allConfirmed = state.confirmed.every((item) => item !== null);
    if (allConfirmed) {
      completeExamAndRenderSummary(true);
    } else {
      updateMonitorAndApproval();
    }
  }

  function completeExamAndRenderSummary(scrollToSummary) {
    // Corrige todas as questões selecionadas ainda pendentes e marca demais como em branco
    questionsData.forEach((q, idx) => {
      if (state.confirmed[idx] === null) {
        const chosen = state.selected[idx];
        if (chosen !== null) {
          state.confirmed[idx] = {
            chosen,
            isCorrect: chosen === q.correct,
            isBlank: false
          };
        } else {
          state.confirmed[idx] = {
            chosen: null,
            isCorrect: false,
            isBlank: true
          };
        }
        renderQuestionCorrection(idx);
      }
    });

    state.isCompleted = true;
    stopTimer();
    updateMonitorAndApproval();
    renderSummary();

    if (scrollToSummary) {
      summarySectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ------------------------------------------------------------------------
     G. RESUMO FINAL DETALHADO (POR MÓDULO, DISCIPLINA E EDITAL 2026)
     ------------------------------------------------------------------------ */
  function renderSummary() {
    const metrics = computeMetrics();
    const minM1 = EDITAL_2026.modulos.M1.minimoAcertos;
    const minM2 = EDITAL_2026.modulos.M2.minimoAcertos;
    const minTotal = EDITAL_2026.minimoTotal;
    const isApproved =
      metrics.m1Correct >= minM1 &&
      metrics.m2Correct >= minM2 &&
      metrics.correct >= minTotal;

    summaryStatusBadgeEl.textContent = isApproved
      ? "Aprovado pelos critérios mínimos (Item 9.13)"
      : "Eliminado pelos critérios mínimos (Item 9.13 / 9.14)";

    summaryLeadEl.textContent = `Você concluiu a Prova Simulada Completa de 70 questões com ${metrics.correct} acerto(s) (${formatPct(metrics.totalAccuracy)} da prova), ${metrics.wrong} erro(s) e ${metrics.blank} questão(ões) em branco, em ${formatTime(state.elapsedSeconds)}.`;

    summaryMetricsGridEl.innerHTML = `
      <div class="summary-metric-box">
        <span class="summary-metric-label">Pontuação Total</span>
        <strong class="summary-metric-val">${metrics.correct} / 70 pts</strong>
      </div>
      <div class="summary-metric-box">
        <span class="summary-metric-label">Módulo I (Básicos)</span>
        <strong class="summary-metric-val">${metrics.m1Correct} / 28</strong>
      </div>
      <div class="summary-metric-box">
        <span class="summary-metric-label">Módulo II (Específicos)</span>
        <strong class="summary-metric-val">${metrics.m2Correct} / 42</strong>
      </div>
      <div class="summary-metric-box">
        <span class="summary-metric-label">Aproveitamento (Respondidas)</span>
        <strong class="summary-metric-val">${formatPct(metrics.accuracy)}</strong>
      </div>
      <div class="summary-metric-box">
        <span class="summary-metric-label">Erros / Em branco</span>
        <strong class="summary-metric-val">${metrics.wrong} err. · ${metrics.blank} br.</strong>
      </div>
      <div class="summary-metric-box">
        <span class="summary-metric-label">Tempo Total</span>
        <strong class="summary-metric-val">${formatTime(state.elapsedSeconds)}</strong>
      </div>
    `;

    summaryEditalBoxEl.className = `summary-edital-box ${isApproved ? "is-approved" : "is-eliminated"}`;
    const ptHits = metrics.disciplineStats.portugues.correct;
    const rlmHits = metrics.disciplineStats.raciocinioLogico.correct;

    if (isApproved) {
      summaryEditalBoxEl.innerHTML = `
        <strong>Enquadramento no Edital nº 002/2026 (Item 9.13 e 10.1.1):</strong>
        <span>Você atingiu cumulativamente os três mínimos eliminatórios: Módulo I (<strong>${metrics.m1Correct} ≥ 14</strong>), Módulo II (<strong>${metrics.m2Correct} ≥ 21</strong>) e Total (<strong>${metrics.correct} ≥ 35</strong>).</span>
        <span><strong>Critérios de desempate registrados (Item 14.1):</strong> 1º Módulo II = <strong>${metrics.m2Correct} pts</strong> · 2º Língua Portuguesa = <strong>${ptHits} pts</strong> · 3º Raciocínio Lógico = <strong>${rlmHits} pts</strong>. Lembre-se de que a convocação para o TAF depende da classificação dentro do corte de <strong>500 candidatos</strong>.</span>
      `;
    } else {
      const pendencias = [];
      if (metrics.m1Correct < minM1) pendencias.push(`Módulo I (${metrics.m1Correct}/${minM1} mínimo)`);
      if (metrics.m2Correct < minM2) pendencias.push(`Módulo II (${metrics.m2Correct}/${minM2} mínimo)`);
      if (metrics.correct < minTotal) pendencias.push(`Total geral (${metrics.correct}/${minTotal} mínimo)`);

      summaryEditalBoxEl.innerHTML = `
        <strong>Enquadramento no Edital nº 002/2026 (Item 9.13 e 9.14):</strong>
        <span>Pelo item 9.14, o candidato que não atinge simultaneamente os três pisos eliminatórios é eliminado da Prova Objetiva. Faltou atingir: <strong>${pendencias.join("; ")}</strong>.</span>
        <span>Use o diagnóstico por disciplina abaixo para priorizar seus próximos blocos de estudo.</span>
      `;
    }

    // Tabela por disciplina
    summaryDisciplinesTbodyEl.innerHTML = DISCIPLINES_META.map((disc) => {
      const st = metrics.disciplineStats[disc.id];
      const pct = (st.correct / disc.expectedCount) * 100;
      return `
        <tr>
          <td>${disc.module === "M1" ? "Módulo I" : "Módulo II"}</td>
          <td><strong>${disc.code}. ${disc.title}</strong></td>
          <td>${disc.expectedCount}</td>
          <td>${st.correct} de ${disc.expectedCount}</td>
          <td><strong>${formatPct(pct)}</strong></td>
        </tr>
      `;
    }).join("");

    // Pontos fortes vs. A reforçar
    const strengths = [];
    const weaknesses = [];
    DISCIPLINES_META.forEach((disc) => {
      const st = metrics.disciplineStats[disc.id];
      const pct = (st.correct / disc.expectedCount) * 100;
      const line = `<li><strong>${disc.code}. ${disc.title}:</strong> ${st.correct} de ${disc.expectedCount} acertos (${formatPct(pct)})</li>`;
      if (pct >= 60) strengths.push(line);
      else weaknesses.push(line);
    });

    summaryStrengthsEl.innerHTML =
      strengths.length > 0
        ? strengths.join("")
        : "<li>Nenhuma disciplina atingiu 60% ou mais nesta tentativa. Revise as fundamentações comentadas questão a questão.</li>";

    summaryWeaknessesEl.innerHTML =
      weaknesses.length > 0
        ? weaknesses.join("")
        : "<li>Excelente equilíbrio! Todas as 8 disciplinas atingiram 60% ou mais de aproveitamento.</li>";

    summarySectionEl.hidden = false;
  }

  /* ------------------------------------------------------------------------
     H. DELEGAÇÃO DE EVENTOS NAS 70 QUESTÕES
     ------------------------------------------------------------------------ */
  allQuestionsContainerEl.addEventListener("change", (event) => {
    const radio = event.target.closest(".option-radio");
    if (!radio || state.isCompleted) return;

    const cardEl = radio.closest(".exam-question-card");
    if (!cardEl) return;
    const idx = Number(cardEl.getAttribute("data-question-index"));
    if (state.confirmed[idx] !== null) return;

    state.selected[idx] = radio.value;

    const q = questionsData[idx];
    const confirmBtnEl = document.getElementById(`btn-confirm-${q.id}`);
    const statusChipEl = document.getElementById(`q-status-${q.id}`);
    if (confirmBtnEl) confirmBtnEl.disabled = false;
    if (statusChipEl) {
      statusChipEl.className = "exam-status-chip is-selected";
      statusChipEl.textContent = `Marcada: ${radio.value}`;
    }

    updateMonitorAndApproval();
  });

  allQuestionsContainerEl.addEventListener("click", (event) => {
    const confirmBtn = event.target.closest("[data-confirm-index]");
    if (!confirmBtn || confirmBtn.disabled) return;
    const idx = Number(confirmBtn.getAttribute("data-confirm-index"));
    confirmSingleQuestion(idx);
  });

  btnFinishTopEl.addEventListener("click", () => {
    completeExamAndRenderSummary(true);
  });

  btnFinishBottomEl.addEventListener("click", () => {
    completeExamAndRenderSummary(true);
  });

  btnSummaryTopQuestionsEl.addEventListener("click", () => {
    const firstQ = document.getElementById("q-1");
    if (firstQ) firstQ.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ------------------------------------------------------------------------
     I. MODAL DE CONFIRMAÇÃO PARA LIMPAR E REINICIAR
     ------------------------------------------------------------------------ */
  let lastFocusedElement = null;

  function openResetModal() {
    lastFocusedElement = document.activeElement;
    resetModalEl.hidden = false;
    btnResetCancelEl.focus();
  }

  function closeResetModal() {
    resetModalEl.hidden = true;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function resetExam() {
    state.selected = new Array(TOTAL_QUESTIONS).fill(null);
    state.confirmed = new Array(TOTAL_QUESTIONS).fill(null);
    state.elapsedSeconds = 0;
    state.isCompleted = false;

    summarySectionEl.hidden = true;
    renderExamSheet();
    updateMonitorAndApproval();
    startTimer();
    closeResetModal();

    window.scrollTo({ top: 0, behavior: "smooth" });
    showSnackbar("Prova simulada limpa e reiniciada com todas as 70 questões.");
  }

  btnResetRequestEl.addEventListener("click", openResetModal);
  btnResetBottomEl.addEventListener("click", openResetModal);
  btnSummaryResetEl.addEventListener("click", openResetModal);
  btnResetCancelEl.addEventListener("click", closeResetModal);
  btnResetConfirmEl.addEventListener("click", resetExam);

  resetModalEl.addEventListener("click", (event) => {
    if (event.target === resetModalEl) {
      closeResetModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !resetModalEl.hidden) {
      closeResetModal();
    }
  });

  /* ------------------------------------------------------------------------
     J. BOOT INICIAL
     ------------------------------------------------------------------------ */
  renderExamSheet();
  updateMonitorAndApproval();
  startTimer();
});
