/**
 * Portuguese translations for household task templates.
 * Used by TaskTemplatePicker and create screen when locale is 'pt'.
 * Communicative PT-PT — not literal translations.
 */

/** Cluster name translations keyed by cluster ID */
export const CLUSTER_NAMES_PT: Record<number, string> = {
  1: 'Planeamento Estratégico Doméstico',
  2: 'Crianças - Logística Diária',
  3: 'Crianças - Saúde e Desenvolvimento',
  4: 'Crianças - Vestuário e Equipamento',
  5: 'Crianças - Educação e Atividades',
  6: 'Crianças - Social e Emocional',
  7: 'Alimentação e Cozinha - Planeamento',
  8: 'Alimentação e Cozinha - Execução',
  9: 'Limpeza - Higiene Diária e Semanal',
  10: 'Limpeza - Profunda e Preventiva',
  11: 'Roupa e Têxteis',
  12: 'Manutenção e Segurança da Casa',
  13: 'Administração e Finanças',
  14: 'Saúde e Bem-Estar - Adultos',
  15: 'Social e Relações',
  16: 'Cuidados com Animais',
  17: 'Gestão Digital e Subscrições',
  18: 'Preparação para Emergências',
  19: 'Transportes e Deslocações',
  20: 'Comunicação e Sistemas de Informação',
  21: 'Administração Pessoal e Autocuidado',
  22: 'Hospitalidade e Eventos em Casa',
  23: 'Gestão Sazonal e Meteorológica',
  24: 'Gestão de Serviços Externos',
  25: 'Gestão Ambiental e Sustentabilidade',
  26: 'Mudanças e Relocalização',
  27: 'Gravidez, Recém-Nascido e Pós-Parto',
  28: 'Viagens e Férias',
  29: 'Renovação e Obras',
  30: 'Compra e Venda de Imóveis',
  31: 'Educação Financeira das Crianças',
  32: 'Gestão de Adolescentes',
  33: 'Progressão de Independência das Crianças',
  34: 'Trabalho Remoto e Híbrido',
  35: 'Necessidades Educativas Especiais',
  36: 'Cuidar de Pais Idosos',
  37: 'Famílias Recompostas e Co-Parentalidade',
  38: 'Prática Religiosa e Espiritual',
};

/** Task name translations keyed by template ID (e.g. 'tpl-1-0') */
export const TASK_NAMES_PT: Record<string, string> = {
  // ── Cluster 1: Planeamento Estratégico Doméstico ──
  'tpl-1-0': 'Configuração do Calendário Anual',
  'tpl-1-1': 'Auditoria Anual de Seguros e Subscrições',
  'tpl-1-2': 'Auditoria Anual de Burocracia Doméstica',
  'tpl-1-3': 'Planeamento de Crises e Contingências',
  'tpl-1-4': 'Revisão da Delegação e Equilíbrio de Tarefas',
  'tpl-1-5': 'Alinhamento de Valores e Regras da Casa',
  'tpl-1-6': 'Revisão Mensal do Orçamento',
  'tpl-1-7': 'Planeamento de Transição Sazonal',
  'tpl-1-8': 'Revisão Semanal e Planeamento',

  // ── Cluster 2: Crianças – Logística Diária ──
  'tpl-2-0': 'Supervisão Ativa e Vigilância',
  'tpl-2-1': 'Recolha e Transição Pós-Escola',
  'tpl-2-2': 'Rotina de Alimentação (Bebés e Crianças Pequenas)',
  'tpl-2-3': 'Rotina de Banho e Hora de Dormir',
  'tpl-2-4': 'Rotina Matinal Escolar',
  'tpl-2-5': 'Fraldas e Controlo de Esfíncteres',
  'tpl-2-6': 'Logística de Ida à Escola',
  'tpl-2-7': 'Planeamento de Férias e Cuidados',
  'tpl-2-8': 'Gestão de Fins de Semana e Dias sem Escola',

  // ── Cluster 3: Crianças – Saúde e Desenvolvimento ──
  'tpl-3-0': 'Gestão de Doenças Agudas',
  'tpl-3-1': 'Gestão de Alergias e Intolerâncias',
  'tpl-3-2': 'Vacinação Anual contra Gripe',
  'tpl-3-3': 'Gestão de Doenças Crónicas (Crianças)',
  'tpl-3-4': 'Saúde Dentária das Crianças',
  'tpl-3-5': 'Monitorização de Marcos de Desenvolvimento',
  'tpl-3-6': 'Acompanhamento de Crescimento e Nutrição',
  'tpl-3-7': 'Prevenção e Tratamento de Piolhos',
  'tpl-3-8': 'Consultas Pediátricas de Rotina',
  'tpl-3-9': 'Cuidados de Pele e Proteção Solar',
  'tpl-3-10': 'Gestão do Sono (Crianças)',
  'tpl-3-11': 'Consultas de Terapia e Especialistas',
  'tpl-3-12': 'Exames de Visão e Audição',

  // ── Cluster 4: Crianças – Vestuário e Equipamento ──
  'tpl-4-0': 'Ciclo de Vida da Cadeirinha e Equipamento de Segurança',
  'tpl-4-1': 'Equipamento de Chuva e Frio',
  'tpl-4-2': 'Gestão de Uniformes Escolares',
  'tpl-4-3': 'Rotação e Tamanhos de Roupa Sazonal',
  'tpl-4-4': 'Equipamento de Natação e Desporto',

  // ── Cluster 5: Crianças – Educação e Atividades ──
  'tpl-5-0': 'Agendamento de Atividades Extracurriculares',
  'tpl-5-1': 'Supervisão de Trabalhos de Casa',
  'tpl-5-2': 'Apoio à Leitura e Literacia em Casa',
  'tpl-5-3': 'Gestão de Comunicação Escolar',
  'tpl-5-4': 'Participação em Eventos e Festas Escolares',
  'tpl-5-5': 'Gestão de Transições e Inscrições Escolares',

  // ── Cluster 6: Crianças – Social e Emocional ──
  'tpl-6-0': 'Gestão de Comportamento e Limites',
  'tpl-6-1': 'Educação Cultural e de Identidade',
  'tpl-6-2': 'Segurança Online e Bem-Estar Digital (Crianças)',
  'tpl-6-3': 'Monitorização Emocional e Bem-Estar',
  'tpl-6-4': 'Desenvolvimento Social e de Amizades',
  'tpl-6-5': 'Coordenação de Encontros de Brincadeira',
  'tpl-6-6': 'Gestão de Conflitos entre Irmãos',

  // ── Cluster 7: Alimentação – Planeamento ──
  'tpl-7-0': 'Estratégia de Batch Cooking e Preparação de Refeições',
  'tpl-7-1': 'Acompanhamento de Necessidades Alimentares',
  'tpl-7-2': 'Gestão de Despensa e Frigorífico',
  'tpl-7-3': 'Planeamento de Lancheiras Escolares',
  'tpl-7-4': 'Catering para Ocasiões Especiais',
  'tpl-7-5': 'Planeamento Semanal de Refeições',

  // ── Cluster 8: Alimentação – Execução ──
  'tpl-8-0': 'Cozinhar e Preparação Diária de Refeições',
  'tpl-8-1': 'Gestão de Máquina de Lavar Loiça e Equipamento',
  'tpl-8-2': 'Segurança e Higiene Alimentar',
  'tpl-8-3': 'Gestão de Desperdício Alimentar',
  'tpl-8-4': 'Limpeza Profunda e Organização da Cozinha',
  'tpl-8-5': 'Compras Semanais de Supermercado',

  // ── Cluster 9: Limpeza – Diária e Semanal ──
  'tpl-9-0': 'Gestão dos Quartos e Áreas de Brincadeira',
  'tpl-9-1': 'Manutenção Diária de Superfícies e Arrumação',
  'tpl-9-2': 'Gestão do Hall e Entrada',
  'tpl-9-3': 'Gestão de Lixo e Reciclagem',
  'tpl-9-4': 'Limpeza Profunda Semanal da Casa de Banho',
  'tpl-9-5': 'Limpeza Semanal de Chão (Aspirar e Lavar)',

  // ── Cluster 10: Limpeza – Profunda e Preventiva ──
  'tpl-10-0': 'Limpeza Profunda Anual de Eletrodomésticos',
  'tpl-10-1': 'Programa de Substituição de Filtros e Consumíveis',
  'tpl-10-2': 'Inspeção e Prevenção de Bolor',
  'tpl-10-3': 'Prevenção e Resposta a Pragas',
  'tpl-10-4': 'Limpeza Profunda Trimestral',
  'tpl-10-5': 'Manutenção de Estofos e Carpetes',
  'tpl-10-6': 'Limpeza de Janelas e Vidros Exteriores',

  // ── Cluster 11: Roupa e Têxteis ──
  'tpl-11-0': 'Rotação de Roupa de Cama e Lençóis',
  'tpl-11-1': 'Arranjos e Cuidados Especiais de Roupa',
  'tpl-11-2': 'Engomar e Cuidado com Roupa',
  'tpl-11-3': 'Armazenamento Sazonal de Têxteis',
  'tpl-11-4': 'Gestão de Calçado',
  'tpl-11-5': 'Remoção de Nódoas e Recuperação de Peças',
  'tpl-11-6': 'Rotação de Toalhas e Têxteis de Casa de Banho',
  'tpl-11-7': 'Ciclo Semanal de Roupa',

  // ── Cluster 12: Manutenção e Segurança da Casa ──
  'tpl-12-0': 'Manutenção Anual da Caldeira e Aquecimento',
  'tpl-12-1': 'Segurança Infantil e Auditoria da Casa',
  'tpl-12-2': 'Segurança Elétrica e Gestão de Eletrodomésticos',
  'tpl-12-3': 'Manutenção do Jardim e Exterior',
  'tpl-12-4': 'Deteção de Fugas e Prevenção de Canalizações',
  'tpl-12-5': 'Manutenção de Pintura e Decoração',
  'tpl-12-6': 'Manutenção Sazonal do Exterior',
  'tpl-12-7': 'Programa de Detetores de Fumo e CO',
  'tpl-12-8': 'Gestão de Ferramentas e Equipamento Doméstico',

  // ── Cluster 13: Administração e Finanças ──
  'tpl-13-0': 'Declaração Anual de Impostos e Planeamento Financeiro',
  'tpl-13-1': 'Gestão de Subsídios e Abonos de Crianças',
  'tpl-13-2': 'Gestão de Documentos Domésticos',
  'tpl-13-3': 'Gestão Mensal de Contas e Débitos',
  'tpl-13-4': 'Passaporte, Vistos e Documentação de Viagem',
  'tpl-13-5': 'Administração Escolar e Governamental',
  'tpl-13-6': 'Administração e Manutenção do Carro',

  // ── Cluster 14: Saúde e Bem-Estar – Adultos ──
  'tpl-14-0': 'Exercício Físico e Manutenção Corporal',
  'tpl-14-1': 'Manutenção da Saúde Mental',
  'tpl-14-2': 'Nutrição e Saúde Alimentar (Adultos)',
  'tpl-14-3': 'Gestão de Vacinas (Adultos)',
  'tpl-14-4': 'Revisão Anual de Saúde',
  'tpl-14-5': 'Manutenção Dentária (Adultos)',
  'tpl-14-6': 'Planeamento Familiar e Contraceção',
  'tpl-14-7': 'Gestão de Receitas e Medicação',
  'tpl-14-8': 'Regresso ao Trabalho Após Pausa na Carreira',
  'tpl-14-9': 'Gestão da Qualidade do Sono',
  'tpl-14-10': 'Exames de Visão e Audição (Adultos)',

  // ── Cluster 15: Social e Relações ──
  'tpl-15-0': 'Apoio em Luto e Perda',
  'tpl-15-1': 'Gestão de Aniversários e Presentes',
  'tpl-15-2': 'Participação Comunitária e Voluntariado',
  'tpl-15-3': 'Gestão de Relações com Família Alargada',
  'tpl-15-4': 'Gestão de Agradecimentos e Gratidão',
  'tpl-15-5': 'Gestão de Feriados e Tradições Sazonais',
  'tpl-15-6': 'Relações com Vizinhos e Comunidade',
  'tpl-15-7': 'Receber Hóspedes em Casa',
  'tpl-15-8': 'Manutenção da Relação de Casal',
  'tpl-15-9': 'Reciprocidade Social e Comunidade',

  // ── Cluster 16: Cuidados com Animais ──
  'tpl-16-0': 'Alimentação e Exercício Diário',
  'tpl-16-1': 'Gestão de Higiene e Tosquia',
  'tpl-16-2': 'Preparação para Emergências com Animais',
  'tpl-16-3': 'Fim de Vida e Luto de um Animal',
  'tpl-16-4': 'Materiais para Animais e Alojamento em Férias',
  'tpl-16-5': 'Treino e Comportamento Animal',
  'tpl-16-6': 'Gestão de Saúde Veterinária',

  // ── Cluster 17: Gestão Digital e Subscrições ──
  'tpl-17-0': 'Manutenção de Dispositivos e Backup de Dados',
  'tpl-17-1': 'Presença Digital e Privacidade da Família',
  'tpl-17-2': 'Gestão de Fotos e Memórias Familiares',
  'tpl-17-3': 'Gestão de Rede e WiFi de Casa',
  'tpl-17-4': 'Auditoria Mensal de Subscrições',
  'tpl-17-5': 'Gestão de Compras e Entregas Online',
  'tpl-17-6': 'Controlo Parental e Tempo de Ecrã',
  'tpl-17-7': 'Gestão de Passwords e Segurança de Contas',

  // ── Cluster 18: Preparação para Emergências ──
  'tpl-18-0': 'Gestão da Lista de Contactos de Emergência',
  'tpl-18-1': 'Inventário de Materiais de Emergência',
  'tpl-18-2': 'Manutenção do Kit de Primeiros Socorros',
  'tpl-18-3': 'Plano de Evacuação e Emergência',
  'tpl-18-4': 'Gestão de Segurança da Casa',
  'tpl-18-5': 'Preparação para Falhas de Energia',
  'tpl-18-6': 'Preparação para Mau Tempo',

  // ── Cluster 19: Transportes e Deslocações ──
  'tpl-19-0': 'Gestão de Bicicletas e Trotinetes',
  'tpl-19-1': 'Logística Diária de Deslocações e Escola',
  'tpl-19-2': 'Navegação em Transportes Públicos',
  'tpl-19-3': 'Planeamento de Transportes em Viagens e Férias',
  'tpl-19-4': 'Limpeza e Preparação do Carro',

  // ── Cluster 20: Comunicação e Sistemas de Informação ──
  'tpl-20-0': 'Centro de Comunicação Familiar',
  'tpl-20-1': 'Inventário e Rastreio de Bens da Casa',
  'tpl-20-2': 'Base de Conhecimento Doméstico',
  'tpl-20-3': 'Gestão de Listas e Inventários',
  'tpl-20-4': 'Gestão de Correio e Encomendas',
  'tpl-20-5': 'Gestão do Calendário Partilhado',
  'tpl-20-6': 'Reunião Familiar Semanal',

  // ── Cluster 21: Administração Pessoal e Autocuidado ──
  'tpl-21-0': 'Cuidados de Aparência e Higiene Pessoal',
  'tpl-21-1': 'Desenvolvimento Pessoal e Tempo para Si',
  'tpl-21-2': 'Manutenção da Vida Social (Adultos)',
  'tpl-21-3': 'Gestão do Guarda-Roupa (Adultos)',
  'tpl-21-4': 'Carreira e Desenvolvimento Profissional',
  'tpl-21-5': 'Bem-Estar Digital e Limites (Adultos)',
  'tpl-21-6': 'Independência e Planeamento Financeiro',
  'tpl-21-7': 'Tempo Pessoal Protegido (Espaço Próprio)',

  // ── Cluster 22: Hospitalidade e Eventos em Casa ──
  'tpl-22-0': 'Organização de Encontros Sociais',
  'tpl-22-1': 'Criação de Magia e Fantasia para Crianças',
  'tpl-22-2': 'Planeamento de Festas de Aniversário',
  'tpl-22-3': 'Gestão da Época Festiva',
  'tpl-22-4': 'Contribuições para Eventos Escolares e Comunitários',

  // ── Cluster 23: Gestão Sazonal e Meteorológica ──
  'tpl-23-0': 'Preparação da Casa para o Outono',
  'tpl-23-1': 'Preparação de Setembro e Regresso às Aulas',
  'tpl-23-2': 'Mudança de Hora e Transição de Luz',
  'tpl-23-3': 'Renovação de Primavera e Reset da Casa',
  'tpl-23-4': 'Preparação da Casa para o Verão',
  'tpl-23-5': 'Preparação da Casa para o Inverno',

  // ── Cluster 24: Gestão de Serviços Externos ──
  'tpl-24-0': 'Gestão de Babysitters e Cuidadores Ocasionais',
  'tpl-24-1': 'Relação com Amas e Creches',
  'tpl-24-2': 'Gestão de Empregada de Limpeza',
  'tpl-24-3': 'Gestão de Técnicos e Prestadores de Serviços',
  'tpl-24-4': 'Gestão de Explicadores e Professores Particulares',
  'tpl-24-5': 'Gestão de Fornecedores de Serviços (Água, Luz, Gás)',

  // ── Cluster 25: Gestão Ambiental e Sustentabilidade ──
  'tpl-25-0': 'Gestão de Eficiência Energética',
  'tpl-25-1': 'Reciclagem e Redução de Resíduos',
  'tpl-25-2': 'Compras Sustentáveis e Conscientes',
  'tpl-25-3': 'Poupança de Água',

  // ── Cluster 26: Mudanças e Relocalização ──
  'tpl-26-0': 'Logística do Dia da Mudança',
  'tpl-26-1': 'Instalação e Registos Pós-Mudança',
  'tpl-26-2': 'Planeamento Pré-Mudança',

  // ── Cluster 27: Gravidez, Recém-Nascido e Pós-Parto ──
  'tpl-27-0': 'Gestão de Licença de Maternidade e Paternidade',
  'tpl-27-1': 'Preparação do Quarto e Equipamento do Bebé',
  'tpl-27-2': 'Recuperação e Adaptação Pós-Parto',
  'tpl-27-3': 'Saúde e Consultas na Gravidez',

  // ── Cluster 28: Viagens e Férias ──
  'tpl-28-0': 'Planeamento de Passeios e Escapadelas',
  'tpl-28-1': 'Gestão Durante as Férias',
  'tpl-28-2': 'Pesquisa e Reserva de Férias',
  'tpl-28-3': 'Recuperação Pós-Férias',
  'tpl-28-4': 'Preparação Pré-Partida',

  // ── Cluster 29: Renovação e Obras ──
  'tpl-29-0': 'Orçamento e Gestão Financeira (Obras)',
  'tpl-29-1': 'Seleção e Gestão de Empreiteiros',
  'tpl-29-2': 'Viver em Obras',
  'tpl-29-3': 'Planeamento e Design do Projeto',
  'tpl-29-4': 'Remates e Conclusão de Obra',

  // ── Cluster 30: Compra e Venda de Imóveis ──
  'tpl-30-0': 'Compra — Proposta, Crédito e Escritura',
  'tpl-30-1': 'Compra — Pesquisa e Visitas',
  'tpl-30-2': 'Escritura, Conclusão e Entrega de Chaves',
  'tpl-30-3': 'Venda — Preparação e Divulgação',

  // ── Cluster 31: Educação Financeira das Crianças ──
  'tpl-31-0': 'Noções de Dívida, Crédito e Risco',
  'tpl-31-1': 'Dinheiro Digital e Primeira Conta Bancária',
  'tpl-31-2': 'Mesada e Ganhos',
  'tpl-31-3': 'Poupança e Definição de Objetivos',
  'tpl-31-4': 'Consciência de Gastos e Orçamento',

  // ── Cluster 32: Gestão de Adolescentes ──
  'tpl-32-0': 'Planeamento Académico e Futuro (Adolescentes)',
  'tpl-32-1': 'Negociação de Autonomia e Independência',
  'tpl-32-2': 'Apoio na Puberdade e Desenvolvimento Físico',
  'tpl-32-3': 'Gestão de Riscos e Segurança (Adolescentes)',
  'tpl-32-4': 'Vida Social e Relações (Adolescentes)',

  // ── Cluster 33: Progressão de Independência das Crianças ──
  'tpl-33-0': 'Construção de Responsabilidade e Tomada de Decisões',
  'tpl-33-1': 'Programa de Ensino de Competências para a Vida',
  'tpl-33-2': 'Independência na Mobilidade e Deslocações',

  // ── Cluster 34: Trabalho Remoto e Híbrido ──
  'tpl-34-0': 'Montagem e Manutenção do Escritório em Casa',
  'tpl-34-1': 'Logística de Teletrabalho em Férias Escolares',
  'tpl-34-2': 'Gestão de Limites no Teletrabalho',

  // ── Cluster 35: Necessidades Educativas Especiais ──
  'tpl-35-0': 'Processo de Avaliação e Diagnóstico',
  'tpl-35-1': 'Gestão Diária de NEE',
  'tpl-35-2': 'PEI e Enquadramento Legal',
  'tpl-35-3': 'Rede de Apoio e Descanso do Cuidador',

  // ── Cluster 36: Cuidar de Pais Idosos ──
  'tpl-36-0': 'Gestão de Transição de Cuidados',
  'tpl-36-1': 'Acompanhamento de Saúde e Apoio Médico',
  'tpl-36-2': 'Assuntos Legais e Financeiros (Pais Idosos)',
  'tpl-36-3': 'Apoio Prático Diário (Pais Idosos)',
  'tpl-36-4': 'Autocuidado da Geração Sanduíche',

  // ── Cluster 37: Famílias Recompostas e Co-Parentalidade ──
  'tpl-37-0': 'Integração de Família Recomposta',
  'tpl-37-1': 'Apoio Emocional das Crianças na Separação',
  'tpl-37-2': 'Comunicação e Logística de Co-Parentalidade',
  'tpl-37-3': 'Enquadramento Legal e Financeiro (Separação)',

  // ── Cluster 38: Prática Religiosa e Espiritual ──
  'tpl-38-0': 'Observâncias Alimentares e Calendário Religioso',
  'tpl-38-1': 'Marcos Religiosos e Sacramentos',
  'tpl-38-2': 'Culto Semanal e Vida Comunitária',
};

/** Subtask title translations keyed by English title */
export const SUBTASK_TITLES_PT: Record<string, string> = {
  'Enter all fixed dates into shared calendar with colour coding':
    'Introduz todas as datas fixas no calendário partilhado com cores',
  'Identify every school holiday and coverage gap':
    'Identifica todas as férias escolares e as falhas de cobertura',
  'Plan and book childcare solutions for all holiday gaps':
    'Planeia e reserva soluções de cuidados para todas as lacunas das férias',
  'Pre-book holiday travel while availability and price are good':
    'Reserva viagens antecipadamente enquanto há disponibilidade e bons preços',
  'Schedule couple and individual adult time intentionally':
    'Reserva tempo a dois e tempo individual de forma intencional',
  'Submit annual leave requests strategically': 'Submete os pedidos de férias de forma estratégica',
  'Walk through the full year with co-adult to surface conflicts':
    'Revê o ano inteiro com o outro adulto para detetar conflitos',
  'Assess whether each subscription has been actively used':
    'Avalia se cada subscrição tem sido realmente usada',
  'Benchmark insurance premiums 68 weeks before renewal':
    'Comparar prémios de seguros 6–8 semanas antes da renovação',
  'Compile a complete register of all insurance policies':
    'Compila um registo completo de todos os seguros',
  'Compile full list of all active subscriptions':
    'Faz uma lista completa de todas as subscrições ativas',
  'Negotiate or cancel insurance and subscriptions': 'Negoceia ou cancela seguros e subscrições',
  'Store all renewal dates in household calendar with 6-week alerts':
    'Guarda todas as datas de renovação no calendário com alertas a 6 semanas',
  'Update payment methods and remove defunct card details':
    'Atualiza métodos de pagamento e remove cartões expirados',
  'Compile master document of all household accounts, policies, and access credentials':
    'Compilar documento mestre com todas as contas, apólices e credenciais da casa',
  'Review all family wills and power of attorney documents':
    'Rever testamentos e procurações da família',
  'Review and update guardianship nominations for children':
    'Rever e atualizar nomeações de tutores das crianças',
  'Review school catchment and future education pathway options':
    'Rever área escolar e opções futuras de educação',
  'Update beneficiary designations on pensions and investments':
    'Atualizar beneficiários em pensões e investimentos',
  'Verify life insurance cover is adequate for current circumstances':
    'Verificar se o seguro de vida cobre as necessidades atuais',
  'Brief co-adult on all critical upcoming dependencies':
    'Informar o/a parceiro/a sobre todas as dependências críticas futuras',
  'Create if-then plans for common disruptions':
    'Criar planos de contingência para imprevistos comuns',
  'Map single points of failure in household logistics':
    'Identificar pontos frágeis na logística da casa',
  'Review household cash float adequacy': 'Rever se o fundo de maneio da casa é suficiente',
  'Test backup childcare arrangements': 'Testar planos alternativos de cuidados das crianças',
  'Update key information pack for emergency carers':
    'Atualizar dossier de informação essencial para cuidadores de emergência',
  'Assess invisible labour burden': 'Avaliar a carga de trabalho invisível',
  'Audit current task distribution between adults':
    'Auditar a distribuição atual de tarefas entre adultos',
  'Evaluate whether any tasks can be outsourced':
    'Avaliar se alguma tarefa pode ser delegada externamente',
  'Identify tasks suitable for delegation to children':
    'Identificar tarefas adequadas para delegar às crianças',
  'Identify who is the \\"default parent\\" for each category and rebalance':
    'Identificar quem é o "pai/mãe de referência" em cada categoria e reequilibrar',
  'Negotiate rebalancing with co-adult constructively':
    'Negociar redistribuição de tarefas de forma construtiva',
  'Align on social media and technology boundaries for the family':
    'Alinhar regras de redes sociais e tecnologia para a família',
  'Discuss and agree financial priorities for next quarter':
    'Discutir e acordar prioridades financeiras para o próximo trimestre',
  'Discuss discipline approaches and agree shared strategy':
    'Discutir abordagens disciplinares e acordar estratégia comum',
  "Review children's responsibilities and update for age progression":
    'Rever responsabilidades das crianças e ajustar à idade',
  'Review household rules and ensure both adults are consistent':
    'Rever regras da casa e garantir consistência entre adultos',
  'Adjust savings and investment contributions if needed':
    'Ajusta as poupanças e investimentos se necessário',
  'Audit meal delivery and takeaway spending': 'Auditar gastos com entregas e takeaway',
  'Check all direct debits processed at correct amount':
    'Confirma que todos os débitos diretos passaram com o valor certo',
  'Compare spending to budget targets by category':
    'Compara os gastos com o orçamento previsto por categoria',
  'Flag any insurance or service contract expiries':
    'Assinala seguros ou contratos prestes a expirar',
  'Project large expenses in the next 60 days': 'Antecipa despesas grandes nos próximos 60 dias',
  "Pull and categorise prior month's transactions":
    'Descarregar e categorizar as transações do mês anterior',
  'Review childcare costs and tax relief claims': 'Rever custos com crianças e benefícios fiscais',
  'Review emergency fund adequacy': 'Verifica se o fundo de emergência está adequado',
  'Share financial summary with co-adult': 'Partilha o resumo financeiro com o outro adulto',
  'Adjust household schedule template for new season':
    'Adapta o horário da casa para a nova estação',
  'Audit clothing and gear before the season begins':
    'Faz uma revisão da roupa e equipamento antes da estação começar',
  'Book tradesperson visits before demand peaks':
    'Marca técnicos e serviços antes da época de maior procura',
  'Define the seasonal deep-clean scope for each transition':
    'Define o que precisa de limpeza a fundo em cada mudança de estação',
  'Identify the approaching seasonal transition 46 weeks ahead':
    'Identificar a transição sazonal que se aproxima com 4–6 semanas de antecedência',
  'Review and update emergency supplies for seasonal risks':
    'Revê e repõe os materiais de emergência para a estação',
  'Update the household maintenance log': 'Atualiza o registo de manutenção da casa',
  'Anticipate needs before they become tasks':
    'Antecipar necessidades antes de se tornarem urgências',
  'Assign named ownership for every task': 'Atribui um responsável concreto a cada tarefa',
  'Brief any external caregivers on the week ahead':
    'Põe os cuidadores externos a par da semana que aí vem',
  'Capture and formally reschedule carryovers':
    'Regista e reagenda formalmente o que ficou por fazer',
  'Draft the weekly meeting agenda': 'Prepara a agenda da reunião semanal',
  'Facilitate the household meeting': 'Conduz a reunião da casa',
  'Identify gaps in coverage for children': 'Descobre falhas na cobertura das crianças',
  'Identify upcoming weather-dependent tasks':
    'Identificar tarefas da semana que dependem do tempo',
  'Map dependencies between commitments': 'Liga os pontos entre compromissos',
  'Monitor household mood and stress level': 'Avalia o estado de espírito e o stress da casa',
  "Pre-order or reserve anything needed for the week's events":
    'Encomendar ou reservar antecipadamente o que for necessário para os eventos da semana',
  "Reconcile each adult's work travel or late meetings for the week":
    'Verificar viagens de trabalho ou reuniões tardias de cada adulto na semana',
  "Review previous week's task completion rate":
    'Rever a taxa de conclusão de tarefas da semana anterior',
  'Scan the full family calendar 710 days out':
    'Consultar o calendário familiar para os próximos 7–10 dias',
  'Update shared household calendar immediately': 'Atualiza o calendário partilhado de imediato',
  'Maintain arms-reach supervision near any water':
    'Manter supervisão ao alcance do braço perto de água',
  "Maintain constant awareness of children's safety and whereabouts":
    'Manter consciência constante da segurança e localização das crianças',
  'Manage handover of supervision between adults explicitly':
    'Fazer passagem explícita de supervisão entre adultos',
  'Monitor children during screen time for content and duration':
    'Monitorizar conteúdo e duração do tempo de ecrã',
  'Provide enriching interaction during supervision, not just safety monitoring':
    'Oferecer interação enriquecedora durante a supervisão, não só vigilância',
  'Supervise outdoor play and garden activities':
    'Supervisionar brincadeiras ao ar livre e no jardim',
  'Allow arriving parent 10 minutes to transition before full engagement':
    'Dar 10 minutos de transição ao adulto que chega antes de assumir tarefas',
  'Arrange alternative collection when needed': 'Organiza quem vai buscar quando tu não podes',
  'Arrive or arrange arrival before collection time':
    'Garante que alguém chega antes da hora de saída',
  'Brief child on the afternoon schedule': 'Explica à criança o plano para a tarde',
  'Coordinate with school on any incident or note from the day':
    'Verifica se a escola enviou alguma nota ou recado do dia',
  'Debrief child on school day while maintaining emotional availability':
    'Conversar sobre o dia escolar mantendo disponibilidade emocional',
  'Manage activity-to-activity transitions with correct kit':
    'Gere as transições entre atividades com o material certo',
  'Manage homework-snack-activity sequencing':
    'Gerir a sequência trabalhos de casa–lanche–atividades',
  'Provide after-school snack and decompression time':
    'Dá lanche e tempo de descompressão depois da escola',
  "Read the child's emotional state at collection":
    'Ler o estado emocional da criança ao ir buscá-la',
  'Track collection time and logistics every day':
    'Confirma diariamente a hora e a logística de ir buscar',
  'Clean and sterilise feeding equipment daily':
    'Lavar e esterilizar equipamento de alimentação diariamente',
  'Manage weaning progression and food introduction diary':
    'Gerir a progressão da diversificação alimentar e diário de introdução',
  'Monitor fluid intake and nappy output': 'Monitorizar ingestão de líquidos e fraldas molhadas',
  'Prepare age-appropriate meals with safe textures':
    'Preparar refeições adequadas à idade com texturas seguras',
  'Prepare bottles or breastfeed on schedule': 'Preparar biberões ou amamentar dentro do horário',
  'Deliver bedtime ritual: stories, songs, conversation':
    'Faz o ritual de adormecer: histórias, canções, conversa',
  'Determine which children need bath or shower tonight':
    'Decide quais crianças precisam de banho esta noite',
  'Dry, apply skin treatments, and dress in nightwear':
    'Seca, aplica cremes se necessário e veste o pijama',
  'Initiate bath at the right time relative to bedtime target':
    'Começa o banho à hora certa em relação à hora de deitar',
  'Manage night waking and re-settling': 'Gere os despertares noturnos e o voltar a adormecer',
  'Manage screen time wind-down 30 minutes before bath':
    'Gerir a redução de ecrãs 30 minutos antes do banho',
  'Manage teeth brushing: 2 minutes, correct technique':
    'Gere a lavagem dos dentes: 2 minutos, técnica correta',
  'Prepare next-day clothes and bags during bedtime routine':
    'Preparar roupa e mochilas do dia seguinte durante a rotina de deitar',
  "Prepare tomorrow's school items post-bedtime":
    'Preparar material escolar do dia seguinte após a hora de dormir',
  'Run bath to safe temperature and supervise young children':
    'Prepara o banho a uma temperatura segura e vigia os mais pequenos',
  'Stay present until child is settled': 'Fica presente até a criança estar calma e a adormecer',
  'Track sleep quality patterns and flag persistent problems':
    'Monitoriza padrões de sono e assinala problemas persistentes',
  'Wash hair: manage resistance, tangles, and timing':
    'Lava o cabelo: gere a resistência, os nós e o tempo',
  'Administer any morning medication on schedule': 'Administrar medicação matinal no horário certo',
  'Calculate correct wake-up time the night before':
    'Calcula a hora certa de acordar na noite anterior',
  'Check weather and adjust clothing layers accordingly':
    'Verificar a previsão do tempo e ajustar as camadas de roupa',
  'Conduct final bag-check against day-specific requirements':
    'Faz a verificação final da mochila conforme o dia',
  'Execute school transport  walk, drive, or carpool':
    'Executar o transporte para a escola — a pé, de carro ou boleia',
  'Issue departure warnings and manage exit timing':
    'Dá os avisos de saída e controla o tempo para sair',
  'Prepare and serve breakfast appropriate to each child':
    'Prepara e serve o pequeno-almoço adequado a cada criança',
  'Prepare the night before: bags, uniform, PE kit, lunchbox':
    'Prepara tudo na véspera: mochilas, farda, kit de desporto, lancheira',
  'Set own alarm to allow full pre-departure routine':
    'Põe o despertador para teres tempo de te preparar antes dos miúdos',
  'Sign in late or communicate attendance issues if applicable':
    'Comunica atrasos ou faltas à escola, se for o caso',
  'Supervise or assist with dressing (age-dependent)':
    'Ajuda ou supervisiona o vestir (conforme a idade)',
  'Supervise teeth brushing and face washing': 'Supervisiona a lavagem dos dentes e da cara',
  'Wake each child with appropriate lead time for their temperament':
    'Acorda cada criança com a antecedência certa para o feitio dela',
  'Communicate toileting status to all caregivers':
    'Comunicar o estado do controlo de esfíncteres a todos os cuidadores',
  'Maintain nappy changing supplies at home and in changing bag':
    'Manter stock de fraldas em casa e no saco de mudas',
  'Manage toilet training progression with consistency':
    'Gerir o treino de desfralde com consistência',
  'Monitor nappy rash and treat promptly': 'Monitorizar assaduras e tratar prontamente',
  'Stock and rotate spare clothes at nursery and in car':
    'Manter roupa suplente na creche e no carro',
  'Conduct handover conversation at school gate':
    'Fazer conversa de passagem com a professora no portão',
  'Confirm transport mode and departure time': 'Confirmar modo de transporte e hora de saída',
  'Handle separation anxiety or school refusal episodes':
    'Lidar com ansiedade de separação ou recusa escolar',
  'Manage sibling logistics when schools differ': 'Gerir logística de irmãos em escolas diferentes',
  'Manage traffic, weather, and school gate congestion':
    'Gerir trânsito, tempo e congestionamento no portão da escola',
  'Book holiday clubs, activities, and supplementary childcare':
    'Reserva campos de férias, atividades e apoio extra de cuidadores',
  'Brief all external caregivers on child-specific needs':
    'Informa todos os cuidadores externos sobre as necessidades de cada criança',
  'Build a visual day-by-day coverage map for each holiday':
    'Cria um mapa visual dia a dia de quem fica com as crianças em cada féria',
  'Coordinate annual leave to align with childcare gaps':
    'Coordena as férias do trabalho para cobrir as lacunas de cuidados',
  'Extract all school holiday dates at term start':
    'Aponta todas as datas de férias escolares no início do período',
  'Plan loose activity itinerary for unstructured holiday days':
    'Esboça um plano leve para os dias de férias sem atividades marcadas',
  'Prepare and pack what each child needs for each provision':
    'Prepara e embala o que cada criança precisa para cada dia',
  'Prepare holiday activity packs for home-based days':
    'Preparar pacotes de atividades para dias em casa nas férias',
  'Research and compare holiday club options by cost, quality, and location':
    'Pesquisar e comparar ATLs por preço, qualidade e localização',
  'Research holiday clubs by activity type, quality, and availability':
    'Pesquisa campos de férias por tipo de atividade, qualidade e vagas',
  'Balance structured activities with free play time':
    'Equilibrar atividades organizadas com tempo livre',
  'Coordinate weekend social commitments across family':
    'Coordenar compromissos sociais do fim de semana em família',
  'Ensure each child gets individual parent attention':
    'Garantir que cada criança tem atenção individual do adulto',
  'Maintain bedtime consistency on non-school nights':
    'Manter consistência na hora de deitar em noites sem escola',
  'Plan weekend activity schedule by Thursday evening':
    'Planear atividades do fim de semana até quinta-feira à noite',
  'Prepare weekend meals and snacks in advance':
    'Preparar refeições e snacks do fim de semana com antecedência',
  'Administer medication correctly and at scheduled intervals':
    'Administra a medicação corretamente e nos intervalos certos',
  'Arrange work coverage for the staying-home parent':
    'Organiza a cobertura no trabalho para quem fica em casa',
  'Assess illness symptoms and determine severity':
    'Avalia os sintomas e determina a gravidade da doença',
  'Decide care pathway: home, GP, 111, or A&E':
    'Decide o caminho a seguir: casa, médico de família, linha de saúde ou urgências',
  'Ensure adequate hydration and appropriate nutrition':
    'Garante hidratação adequada e alimentação apropriada',
  'Manage return-to-school decision': 'Gere a decisão de quando voltar à escola',
  'Monitor for deterioration requiring escalation':
    'Vigia sinais de agravamento que exijam ir ao médico',
  'Negotiate day-by-day coverage if illness spans multiple days':
    'Negocia dia a dia quem fica em casa se a doença durar vários dias',
  'Notify school of absence via required channel': 'Comunica a falta à escola pelo canal exigido',
  'Replenish medicine cabinet after illness depletes stock':
    'Repõe o stock da caixa de medicamentos depois de uma doença',
  'Check EpiPen expiry dates monthly': 'Verificar validade das EpiPens mensalmente',
  'Communicate allergy information to every caregiver':
    'Comunicar informação sobre alergias a todos os cuidadores',
  'Maintain up-to-date allergy action plan': 'Manter plano de ação para alergias atualizado',
  'Prepare safe alternatives for party and school food events':
    'Preparar alternativas seguras para festas e eventos escolares',
  'Read food labels before every new product purchase':
    'Ler rótulos alimentares antes de comprar produtos novos',
  'Administer post-vaccine comfort care and monitor reactions':
    'Dá conforto após a vacina e fica atento a reações',
  'Arrange work absence and sibling logistics for appointment day':
    'Organiza a falta ao trabalho e a logística dos irmãos no dia da consulta',
  'Book appointment if not via school': 'Marca consulta se a vacina não for dada pela escola',
  'Check whether school administers vaccines or separate appointment needed':
    'Confirma se a escola administra as vacinas ou se precisas de marcar consulta',
  'Notice seasonal risk window approaching': 'Fica atento à aproximação da época de vacinação',
  "Research current season's recommended vaccines by child's age":
    'Pesquisar vacinas recomendadas para a época, por idade',
  "Review each child's vaccination records for prior doses":
    'Rever o registo de vacinação de cada criança',
  'Transport child to appointment and manage anxiety':
    'Leva a criança à consulta e ajuda a gerir a ansiedade',
  'Update vaccination health file': 'Atualiza o registo de vacinação',
  'Administer daily medication on schedule without exception':
    'Administrar medicação diária no horário, sem exceção',
  'Attend all specialist clinic appointments and track outcomes':
    'Ir a todas as consultas de especialidade e registar resultados',
  'Communicate condition management plan to school in writing':
    'Comunicar por escrito à escola o plano de gestão da condição',
  'Coordinate between multiple specialists and GP':
    'Coordenar entre vários especialistas e médico de família',
  'Maintain comprehensive written care plan updated annually':
    'Manter plano de cuidados escrito e atualizado anualmente',
  'Manage dietary requirements specific to the condition':
    'Gerir requisitos alimentares específicos da condição',
  'Manage medication supply, prescription renewals, and pharmacy collection':
    'Gerir stock de medicação, renovação de receitas e levantamento na farmácia',
  'Manage own anxiety and emotional burden of caring for a chronically ill child':
    'Gerir a própria ansiedade e peso emocional de cuidar de uma criança com doença crónica',
  'Monitor symptoms daily and maintain health diary':
    'Monitorizar sintomas diariamente e manter diário de saúde',
  'Plan for school trips, sleepovers, and events requiring extra preparation':
    'Planear viagens escolares, dormidas fora e eventos que exigem preparação extra',
  'Research and apply for Disability Living Allowance if eligible':
    'Pesquisar e candidatar-se a prestações sociais por deficiência, se elegível',
  "Support child's emotional response to chronic illness":
    'Apoiar a resposta emocional da criança à doença crónica',
  'Teach progressive self-management skills as child matures':
    'Ensinar competências progressivas de autogestão à medida que a criança cresce',
  'Train all caregivers on emergency response for the condition':
    'Formar todos os cuidadores na resposta de emergência à condição',
  'Assess and limit sugar intake impact on dental health':
    'Avaliar e limitar o impacto do açúcar na saúde dentária',
  'Book routine dental check-ups every 6 months':
    'Marcar consultas dentárias de rotina a cada 6 meses',
  'Manage orthodontic appointments and compliance':
    'Gerir consultas de ortodontia e cumprimento do tratamento',
  'Monitor brushing technique and duration daily':
    'Monitorizar técnica e duração da escovagem diariamente',
  'Track tooth loss and permanent tooth eruption':
    'Registar a queda de dentes de leite e erupção dos definitivos',
  'Discuss observations openly with co-parent':
    'Discute as observações abertamente com o outro progenitor',
  'Maintain working knowledge of age-appropriate milestones per child':
    'Mantém-te informado sobre os marcos de desenvolvimento adequados à idade de cada criança',
  'Navigate referral process and waitlist management':
    'Navega o processo de referenciação e gere as listas de espera',
  'Observe and track any deviations or delays': 'Observa e acompanha quaisquer desvios ou atrasos',
  'Raise concerns with GP or paediatrician at the appropriate threshold':
    'Leva as preocupações ao médico quando o momento for o certo',
  'Research and implement home-based support strategies':
    'Pesquisa e aplica estratégias de apoio em casa',
  'Update school on any developmental concerns affecting learning':
    'Informa a escola sobre preocupações de desenvolvimento que afetem a aprendizagem',
  'Address fussy eating with structured approach':
    'Abordar a seletividade alimentar com estratégia estruturada',
  'Assess dietary variety and nutritional balance':
    'Avaliar variedade alimentar e equilíbrio nutricional',
  'Discuss growth concerns with GP if trajectory changes':
    'Discutir preocupações de crescimento com o médico se a trajetória mudar',
  'Monitor hydration habits': 'Monitorizar hábitos de hidratação',
  'Review vitamin and supplement needs seasonally':
    'Rever necessidades de vitaminas e suplementos por estação',
  'Track height and weight on growth percentile charts':
    'Registar altura e peso nos gráficos de percentis de crescimento',
  "Check children's hair weekly during school term":
    'Verificar o cabelo das crianças semanalmente durante o período escolar',
  'Notify school and close contacts': 'Notificar a escola e contactos próximos',
  'Stock treatment supplies before infestation occurs':
    'Ter material de tratamento em casa antes de ocorrer infestação',
  'Teach older children to self-check and report promptly':
    'Ensinar crianças mais velhas a verificar e reportar prontamente',
  'Treat confirmed infestation with correct protocol':
    'Tratar infestação confirmada com o protocolo correto',
  'Wash bedding and check all family members':
    'Lavar roupa de cama e verificar todos os membros da família',
  'Attend appointment and advocate for adequate discussion time':
    'Vai à consulta e garante tempo suficiente para discutir tudo',
  'Book appointment 46 weeks in advance': 'Marcar consulta com 4–6 semanas de antecedência',
  'Chase referrals proactively if not actioned within 2 weeks':
    'Insiste nas referenciações se não houver resposta em 2 semanas',
  'File results and update household health records':
    'Arquiva os resultados e atualiza os registos de saúde da família',
  'Prepare a health summary for each child before appointment':
    'Prepara um resumo de saúde de cada criança antes da consulta',
  'Process and action any referrals or recommendations':
    'Trata e dá seguimento a referenciações ou recomendações',
  'Track next scheduled check-up date per child':
    'Acompanha a data da próxima consulta de rotina de cada criança',
  'Write a list of questions and concerns to bring':
    'Escreve uma lista de perguntas e preocupações para levar',
  'Apply sunscreen before school during summer term':
    'Aplicar protetor solar antes da escola no período de verão',
  'Manage eczema or sensitive skin routines daily':
    'Gerir rotinas diárias de eczema ou pele sensível',
  'Manage insect bite reactions and prevention': 'Gerir reações a picadas de insetos e prevenção',
  'Monitor moles and skin changes at bath time':
    'Monitorizar sinais e alterações da pele durante o banho',
  'Provide sun hat and UV-protective clothing for outdoor events':
    'Levar chapéu e roupa com proteção UV para eventos ao ar livre',
  'Send labelled sunscreen to school for reapplication':
    'Enviar protetor solar identificado para a escola para reaplicação',
  'Coordinate nap schedules with nursery and childcare': 'Coordenar horários de sesta com a creche',
  'Ensure bedroom environment supports good sleep':
    'Garantir que o ambiente do quarto favorece um bom sono',
  'Establish and maintain age-appropriate bedtimes':
    'Estabelecer e manter horários de deitar adequados à idade',
  'Manage nighttime fears and anxiety age-appropriately':
    'Gerir medos noturnos e ansiedade de forma adequada à idade',
  'Monitor sleep quality and nighttime waking patterns':
    'Monitorizar qualidade do sono e padrões de despertar noturno',
  'Attend and actively participate in the session': 'Vai à sessão e participa ativamente',
  'Brief school on therapy programme for consistency':
    'Informa a escola sobre o programa terapêutico para haver consistência',
  'Execute daily home practice programme between sessions':
    'Faz os exercícios diários em casa entre sessões',
  'Maintain a master schedule for all therapy appointments':
    'Mantém um calendário atualizado de todas as consultas e terapias',
  'Manage insurance authorisation, NHS funding, and re-referrals':
    'Gere autorizações de seguros, comparticipações e novas referenciações',
  'Prepare child for each appointment': 'Prepara a criança para cada consulta',
  'Track progress and communicate observations to therapist':
    'Acompanha os progressos e comunica observações ao terapeuta',
  'Act on prescriptions: glasses, lenses, hearing aids':
    'Trata das prescrições: óculos, lentes, aparelhos auditivos',
  'Book appointments and prepare child': 'Marca consultas e prepara a criança',
  'Ensure school vision and hearing screening is completed':
    'Garantir que o rastreio escolar de visão e audição foi feito',
  'Observe child for squinting, head tilting, or sitting too close to screens':
    'Observar se a criança semicerra os olhos, inclina a cabeça ou se senta perto de ecrãs',
  'Store prescription and update health records':
    'Guarda a prescrição e atualiza os registos de saúde',
  'Track when each child is next due for vision/hearing screen':
    'Acompanha quando cada criança deve fazer o próximo rastreio de visão/audição',
  'Check for recalls on all car safety equipment':
    'Verifica se há recolhas de segurança para o equipamento do carro',
  'Decommission expired or recalled car seats correctly':
    'Desativa corretamente cadeirinhas expiradas ou recolhidas',
  'Maintain bikes: seasonal safety check':
    'Faz manutenção às bicicletas: verificação de segurança sazonal',
  'Purchase and install new car seat correctly': 'Compra e instala a nova cadeirinha corretamente',
  'Replace helmets after any impact event': 'Substitui capacetes após qualquer impacto',
  'Research and purchase sports/outdoor gear proactively':
    'Pesquisa e compra equipamento desportivo e de exterior com antecedência',
  'Research seat upgrade options 46 weeks before threshold reached':
    'Pesquisar opções de cadeirinha seguinte 4–6 semanas antes de atingir o limite',
  'Track weight, height, and age thresholds for each car seat':
    'Acompanha o peso, altura e idade de referência de cada cadeirinha',
  'Ensure every child has functioning waterproof coat and trousers':
    'Garantir que cada criança tem casaco e calças impermeáveis funcionais',
  'Ensure high-visibility and reflective elements on winter clothing':
    'Garantir elementos refletores e de alta visibilidade na roupa de inverno',
  'Ensure school has spare change of clothes for each child':
    'Garantir que a escola tem muda de roupa suplente para cada criança',
  'Maintain Wellington boots in correct sizes': 'Manter galochas no tamanho certo',
  'Stock appropriate gloves, hats, and scarves before winter':
    'Ter luvas, gorros e cachecóis adequados antes do inverno',
  "Waterproof and maintain children's school shoes":
    'Impermeabilizar e manter os sapatos da escola das crianças',
  'Check school uniform specification for any changes':
    'Verifica se houve alterações na farda da escola',
  'Establish a weekly uniform prep routine': 'Estabelece uma rotina semanal de preparação da farda',
  'Inventory current uniform stock and identify gaps':
    'Faz inventário da farda atual e identifica o que falta',
  'Label all items before first wear':
    'Marca todos os artigos com o nome antes de usar pela primeira vez',
  'Purchase correct items in appropriate sizes (size-up strategy)':
    'Compra os artigos certos nos tamanhos adequados (compra um tamanho acima se a criança cresce rápido)',
  'Replace lost items promptly before deficit compounds':
    'Substitui rapidamente o que se perdeu antes que a falta se acumule',
  'Research uniform supplier options and compare pricing':
    'Pesquisa fornecedores de fardas e compara preços',
  'Visit school lost property regularly': 'Vai regularmente aos perdidos e achados da escola',
  'Coordinate hand-me-downs between siblings or friends':
    'Coordenar passagem de roupa entre irmãos ou amigos',
  'Create a category gap list per child':
    'Faz uma lista do que falta por categoria para cada criança',
  'Donate or sell outgrown items in good condition':
    'Doa ou vende a roupa em bom estado que já não serve',
  'Manage hand-me-down pipeline between siblings': 'Gere as passagens de roupa entre irmãos',
  'Purchase replacements within budget and quality targets':
    'Compra o que falta dentro do orçamento e da qualidade pretendida',
  'Research and compare prices across retailers before purchasing':
    'Pesquisar e comparar preços entre lojas antes de comprar',
  "Research brands and sizes appropriate for each child's body type":
    'Pesquisar marcas e tamanhos adequados ao corpo de cada criança',
  'Schedule wardrobe audit 4 weeks before each season change':
    'Agenda a revisão do guarda-roupa 4 semanas antes de cada mudança de estação',
  'Store out-of-season clothing cleanly and accessibly':
    'Guarda a roupa fora de estação limpa e acessível',
  'Try all stored items on each child before the season begins':
    'Experimenta a roupa guardada em cada criança antes da estação começar',
  'Maintain complete swimming kit packed and ready':
    'Manter o equipamento de natação completo, arrumado e pronto',
  'Manage gum shield fitting and replacement for contact sports':
    'Gerir a adaptação e substituição do protetor bucal para desportos de contacto',
  'Replace sports equipment as children grow':
    'Substituir o equipamento desportivo à medida que as crianças crescem',
  'Stock and label PE kit for all required sports':
    'Preparar e etiquetar o equipamento de educação física para todos os desportos exigidos',
  'Track school PE timetable changes each half-term':
    'Acompanhar as alterações ao horário de educação física em cada interrupção letiva',
  'Wash sports kit same-day to prevent odour and bacteria':
    'Lavar o equipamento desportivo no próprio dia para evitar odores e bactérias',
  "Assess each child's interest and capacity for activities":
    'Avaliar o interesse e a capacidade de cada criança para as atividades',
  'Build kit and equipment readiness per activity':
    'Prepara o material e equipamento necessário para cada atividade',
  'Complete registration forms and pay term fees on time':
    'Preenche as fichas de inscrição e paga as mensalidades a tempo',
  'Manage competition entries, tournaments, and performances':
    'Gere inscrições em competições, torneios e espetáculos',
  'Manage transport to and from each activity':
    'Gere o transporte de ida e volta para cada atividade',
  "Monitor the child's engagement and enjoyment over time":
    'Acompanhar o envolvimento e satisfação da criança ao longo do tempo',
  'Research available activities each term': 'Pesquisa as atividades disponíveis em cada período',
  'Track registration opening dates and waiting lists':
    'Acompanha as datas de abertura de inscrições e listas de espera',
  'Check homework requirements and deadlines each day':
    'Verifica diariamente os trabalhos de casa e os prazos',
  'Contact teacher proactively when patterns of struggle emerge':
    'Contacta o professor proativamente quando surgirem dificuldades persistentes',
  'Create a consistent homework environment free from distractions':
    'Criar um ambiente de estudo consistente e sem distrações',
  'Create and protect a daily homework window':
    'Cria e protege um período diário para os trabalhos de casa',
  'Listen to reading and sign the reading record': 'Ouve a leitura e assina o registo de leitura',
  'Manage homework-related meltdowns without escalation':
    'Gerir as crises relacionadas com os trabalhos de casa sem escalar a situação',
  'Monitor academic progress across subjects over time':
    'Acompanha o progresso escolar ao longo do tempo em todas as disciplinas',
  'Monitor completion and quality before packing into bag':
    'Verifica se está feito e com qualidade antes de ir para a mochila',
  'Provide scaffolded support without over-helping':
    'Dá apoio orientado sem fazeres o trabalho por eles',
  'Set up the physical environment for concentration':
    'Prepara o espaço físico para a concentração',
  'Support school projects: materials, timelines, and research':
    'Apoia os projetos da escola: material, prazos e pesquisa',
  'Listen to child read for 10-15 minutes daily':
    'Ouvir a criança ler durante 10 a 15 minutos por dia',
  'Model reading behaviour as an adult': 'Dar o exemplo de hábitos de leitura enquanto adulto',
  'Rotate library books and manage library card':
    'Renovar os livros da biblioteca e gerir o cartão de leitor',
  'Select age-appropriate reading material that matches interests':
    'Escolher leituras adequadas à idade e aos interesses da criança',
  'Support spelling and phonics practice aligned with school method':
    'Apoiar a prática de ortografia e fonética de acordo com o método da escola',
  'Write in the reading record or home-school diary':
    'Preencher o registo de leitura ou a caderneta escola-casa',
  'Act on time-sensitive items on the day of receipt':
    'Trata de assuntos urgentes no próprio dia em que os recebes',
  'Attend all parent evenings and prepare for them':
    'Vai a todas as reuniões de pais e prepara-te para elas',
  'Complete and update all school admin forms annually':
    'Preenche e atualiza todos os formulários administrativos da escola anualmente',
  'Maintain relationship with class teacher': 'Mantém uma boa relação com o professor titular',
  'Monitor all school communication channels daily':
    'Consulta diariamente todos os canais de comunicação da escola',
  'Monitor and action school fund and event requests':
    'Acompanha e responde a pedidos de fundos e eventos da escola',
  'Track school INSET days and non-uniform days':
    'Marca no calendário os dias sem aulas e os dias sem farda',
  "Attend parents' evenings and record action points":
    'Ir às reuniões de pais e registar os pontos de ação',
  'Manage school trip permissions, payments, and packed lunches':
    'Gerir autorizações, pagamentos e almoços para passeios escolares',
  'Prepare costumes or materials for school performances':
    'Preparar figurinos ou materiais para as festas e espetáculos da escola',
  'Track school event dates and preparation requirements':
    'Acompanhar as datas dos eventos escolares e os respetivos preparativos',
  'Volunteer for school events equitably with other families':
    'Participar como voluntário nos eventos escolares de forma equilibrada com as outras famílias',
  'Attend open days and parent information evenings':
    'Ir a jornadas de portas abertas e sessões de informação para pais',
  'Complete and submit applications before deadlines':
    'Preencher e enviar as candidaturas antes dos prazos',
  'Manage waiting lists and appeal processes if needed':
    'Gerir listas de espera e processos de recurso, se necessário',
  'Prepare child emotionally for school transition':
    'Preparar a criança emocionalmente para a transição escolar',
  'Purchase complete new uniform and equipment list':
    'Comprar o uniforme e todo o material escolar da lista',
  'Research school options 12-18 months before transition':
    'Pesquisar opções de escolas 12 a 18 meses antes da transição',
  'Maintain unified approach with co-parent on all behaviour strategies':
    'Manter uma abordagem unificada com o outro progenitor em todas as estratégias de comportamento',
  'Model emotional regulation as an adult': 'Dar o exemplo de regulação emocional enquanto adulto',
  'Praise effort and process rather than outcome':
    'Elogiar o esforço e o processo em vez do resultado',
  'Respond to challenging behaviour consistently':
    'Responder ao comportamento desafiante de forma consistente',
  'Use natural consequences rather than arbitrary punishments':
    'Usar consequências naturais em vez de castigos arbitrários',
  'Address questions about race, gender, and difference age-appropriately':
    'Abordar questões sobre raça, género e diferença de forma adequada à idade',
  'Celebrate cultural and religious festivals beyond your own tradition':
    'Celebrar festividades culturais e religiosas para além da própria tradição',
  'Expose children to diverse cultures, languages, and perspectives':
    'Expor as crianças a culturas, línguas e perspetivas diversas',
  'Provide books, toys, and media that reflect diversity':
    'Disponibilizar livros, brinquedos e conteúdos que reflitam diversidade',
  'Support bilingual or heritage language development':
    'Apoiar o desenvolvimento bilingue ou de língua de herança',
  'Teach family heritage and cultural traditions':
    'Ensinar a herança familiar e as tradições culturais',
  'Enforce screen time limits consistently':
    'Aplicar os limites de tempo de ecrã de forma consistente',
  'Have age-appropriate conversations about online risks':
    'Ter conversas adequadas à idade sobre os riscos online',
  'Model healthy device usage as an adult':
    'Dar o exemplo de uma utilização saudável dos dispositivos enquanto adulto',
  'Monitor messaging and social media interactions':
    'Monitorizar as mensagens e interações nas redes sociais',
  'Review content consumed across all devices':
    'Rever os conteúdos consumidos em todos os dispositivos',
  'Adjust household triggers to support regulation':
    'Ajusta os fatores de stress da casa para apoiar a regulação emocional',
  'Create space for feelings without rushing to problem-solve':
    'Dá espaço para os sentimentos sem te precipitares a resolver',
  "Discuss each child's emotional state with co-parent weekly":
    'Discutir semanalmente o estado emocional de cada criança com o outro progenitor',
  'Filter parenting advice and protect family from comparison culture':
    'Filtrar conselhos sobre parentalidade e proteger a família da cultura de comparação',
  'Identify persistent emotional or behavioural patterns':
    'Identifica padrões emocionais ou comportamentais persistentes',
  'Model healthy emotional expression and regulation':
    'Dá o exemplo de expressão emocional saudável e autorregulação',
  "Read child's emotional state at daily transition points":
    'Ler o estado emocional da criança nos momentos de transição diários',
  'Seek professional input at the appropriate threshold':
    'Procura ajuda profissional quando a situação o justificar',
  'Create diverse social opportunities outside school':
    'Cria oportunidades sociais variadas fora da escola',
  'Liaise with school when social concerns persist':
    'Contacta a escola quando as preocupações sociais persistirem',
  'Monitor for bullying signs: withdrawal, anxiety, reluctance to attend school':
    'Fica atento a sinais de bullying: isolamento, ansiedade, resistência em ir à escola',
  'Proactively coach social skills through daily conversation':
    'Trabalha competências sociais de forma natural nas conversas do dia a dia',
  "Stay current with child's peer relationship landscape":
    'Manter-se a par das relações sociais da criança com os colegas',
  'Support child through exclusion or conflict episodes':
    'Apoia a criança em episódios de exclusão ou conflito',
  'Debrief with child after the playdate': 'Conversa com a criança depois do encontro',
  'Follow up with the other parent after the playdate':
    'Dá uma palavra ao outro pai/mãe depois do encontro',
  'Identify the appropriate parent or caregiver to contact':
    'Identifica o pai, mãe ou cuidador certo a quem falar',
  'Initiate and negotiate playdate arrangements': 'Propõe e combina encontros para brincar',
  'Manage dietary requirements and allergies for visiting child':
    'Toma em conta as alergias e necessidades alimentares da criança convidada',
  'Prepare home and activities for incoming playdate':
    'Prepara a casa e atividades para receber o encontro',
  'Supervise and actively manage playdate dynamics':
    'Supervisiona e gere ativamente a dinâmica do encontro',
  "Track child's social landscape and current friendships":
    'Acompanhar o contexto social e as amizades atuais da criança',
  'Avoid comparisons between siblings in any context':
    'Evitar comparações entre irmãos em qualquer contexto',
  'Create shared positive experiences between siblings':
    'Criar experiências positivas partilhadas entre irmãos',
  'Ensure equitable attention distribution': 'Garantir uma distribuição equitativa da atenção',
  'Mediate disputes with age-appropriate strategies':
    'Mediar conflitos com estratégias adequadas à idade',
  'Monitor for sustained bullying or power dynamics':
    'Estar atento a situações prolongadas de bullying ou dinâmicas de poder',
  "Protect each child's personal space and possessions":
    'Proteger o espaço pessoal e os pertences de cada criança',
  'Maintain freezer inventory list': 'Manter uma lista atualizada do conteúdo do congelador',
  'Plan batch cooking session around weekly schedule':
    'Planear sessões de cozinha em lote de acordo com o horário semanal',
  'Pre-chop vegetables and prepare snack boxes':
    'Cortar legumes antecipadamente e preparar caixas de snacks',
  'Prepare and portion freezer meals for busy evenings':
    'Preparar e porcionar refeições para congelar para noites mais ocupadas',
  'Prepare breakfast components for the week':
    'Preparar os componentes do pequeno-almoço para a semana',
  "Adapt the family diet as children's needs change with age":
    'Adaptar a alimentação da família à medida que as necessidades das crianças mudam com a idade',
  'Consult GP or dietitian if dietary concerns persist':
    'Consultar o médico ou nutricionista se as preocupações alimentares persistirem',
  'Maintain a complete, current allergy and intolerance record':
    'Manter um registo completo e atualizado de alergias e intolerâncias',
  'Research and plan dietary variety expansion': 'Pesquisar e planear a diversificação alimentar',
  "Track children's nutritional intake against age requirements":
    'Acompanhar a ingestão nutricional das crianças face aos requisitos da idade',
  'Conduct stock scan before every shopping trip': 'Verificar o stock antes de cada ida às compras',
  'Maintain a 3-day emergency non-perishable supply':
    'Manter um stock de emergência de não-perecíveis para 3 dias',
  "Maintain and update a household 'always in stock' list":
    'Manter e atualizar uma lista de artigos que devem estar sempre em casa',
  'Manage freezer contents to prevent frost-burn waste':
    'Gerir o congelador para evitar desperdício por queimaduras de gelo',
  'Monthly deep pantry audit and FIFO rotation':
    'Auditoria mensal profunda da despensa com rotação FIFO',
  'Organise fridge with use-first hierarchy':
    'Organizar o frigorífico com prioridade ao que expira primeiro',
  'Account for allergy policies and classroom food bans':
    'Ter em conta as políticas de alergias e as restrições alimentares da sala de aula',
  'Clean and inspect lunchbox and water bottle daily':
    'Limpar e inspecionar a lancheira e a garrafa de água diariamente',
  'Monitor what returns uneaten and adjust accordingly':
    'Verificar o que volta por comer e ajustar em conformidade',
  'Plan balanced lunchbox contents meeting school policy':
    'Planear o conteúdo equilibrado da lancheira de acordo com as regras da escola',
  'Prepare lunchbox the evening before': 'Preparar a lancheira na noite anterior',
  'Rotate lunchbox contents to prevent food fatigue':
    'Variar o conteúdo da lancheira para evitar monotonia alimentar',
  'Cater for multiple dietary requirements at family gatherings':
    'Acomodar diferentes necessidades alimentares em reuniões de família',
  'Coordinate dish contributions when hosting or attending potlucks':
    'Coordenar os pratos a levar quando se organiza ou participa em jantares partilhados',
  'Order specialist or bulk items in advance for events':
    'Encomendar artigos especiais ou em grande quantidade com antecedência para eventos',
  'Plan cooking timeline working backward from serving time':
    'Planear o cronograma de cozinha a partir da hora de servir',
  'Plan menus for family celebrations and holidays':
    'Planear ementas para celebrações familiares e feriados',
  'Stock non-perishable event supplies well in advance':
    'Abastecer-se de produtos não perecíveis para eventos com bastante antecedência',
  'Account for all household dietary requirements':
    'Ter em conta todas as necessidades alimentares da casa',
  'Account for evenings when cooking time is limited':
    'Ter em conta as noites em que o tempo para cozinhar é limitado',
  'Audit the fridge and freezer before planning':
    'Verificar o frigorífico e o congelador antes de planear',
  'Balance nutritional content across 7 dinners': 'Equilibrar a nutrição ao longo dos 7 jantares',
  'Check the household schedule for the week ahead':
    'Consultar a agenda da família para a semana seguinte',
  'Communicate the plan to all cooking-capable household adults':
    'Comunicar o plano a todos os adultos que cozinham em casa',
  'Draft 7-day dinner plan and lunch plan': 'Rascunhar o plano de jantares e almoços para 7 dias',
  'Generate a consolidated shopping list from the meal plan':
    'Fazer a lista de compras a partir do plano de refeições',
  'Plan meals that produce useful leftovers for next-day lunches':
    'Planear refeições que gerem sobras úteis para os almoços do dia seguinte',
  "Review last week's waste to refine this week's plan":
    'Rever o desperdício da semana anterior para ajustar o plano desta semana',
  'Adapt meals for different age groups simultaneously':
    'Adaptar as refeições para diferentes faixas etárias em simultâneo',
  'Batch cook when schedule allows  double quantities':
    'Cozinhar em lote quando o horário permitir — em quantidade dupla',
  'Clean cooking surfaces and utensils during and after cooking':
    'Limpar bancadas e utensílios durante e depois de cozinhar',
  'Defrost or pre-prepare ingredients in the morning':
    'Descongelar ou pré-preparar ingredientes de manhã',
  'Execute the planned meal to schedule and brief':
    'Preparar a refeição planeada dentro do horário previsto',
  'Manage food resistance and picky eating without conflict':
    'Lidar com recusas alimentares e comer esquisito sem conflito',
  'Manage mealtime behaviour and dynamics': 'Gerir o comportamento e a dinâmica à mesa',
  'Manage post-meal cleanup within 30 minutes': 'Concluir a limpeza após a refeição em 30 minutos',
  'Prepare school lunchboxes meeting all requirements':
    'Preparar as lancheiras da escola cumprindo todos os requisitos',
  'Serve meals at appropriate temperature and presentation':
    'Servir refeições à temperatura e apresentação adequadas',
  'Store leftovers correctly and label with date':
    'Guardar as sobras corretamente e etiquetar com a data',
  'Deep-clean oven quarterly': 'Limpeza profunda do forno a cada trimestre',
  'Empty dishwasher promptly so it remains available':
    'Esvaziar a máquina de lavar loiça logo para ficar disponível',
  'Hand-wash items not dishwasher safe': 'Lavar à mão o que não pode ir à máquina',
  'Load dishwasher correctly and run the cycle':
    'Carregar a máquina de lavar loiça corretamente e pôr a lavar',
  'Maintain dishwasher: salt, rinse aid, monthly filter clean':
    'Manutenção da máquina: sal, abrilhantador, limpeza mensal do filtro',
  'Check use-by dates before cooking and discard expired items':
    'Verificar os prazos de validade antes de cozinhar e descartar produtos fora de prazo',
  'Follow correct defrosting protocols': 'Seguir os procedimentos corretos de descongelação',
  'Maintain kitchen hand hygiene standards': 'Manter os padrões de higiene das mãos na cozinha',
  'Monitor fridge and freezer temperatures daily':
    'Verificar diariamente as temperaturas do frigorífico e do congelador',
  'Replace chopping boards, sponges, and cloths regularly':
    'Substituir tábuas de corte, esponjas e panos regularmente',
  'Compost or separate food waste per local council requirements':
    'Compostar ou separar resíduos alimentares conforme as regras locais',
  'Freeze surplus food before it expires': 'Congelar os excedentes alimentares antes de expirarem',
  'Monitor use-by dates and act within 24 hours of expiry':
    'Vigiar os prazos de validade e agir nas 24 horas antes de expirar',
  'Plan meals using ingredients approaching expiry first':
    'Planear refeições usando primeiro os ingredientes com prazo de validade mais próximo',
  'Teach children about food waste and portion awareness':
    'Ensinar as crianças sobre o desperdício alimentar e a noção de porções',
  'Track weekly food waste and feed back into meal planning':
    'Registar o desperdício semanal e usar para melhorar o plano de refeições',
  'Clean and sanitise food waste bin thoroughly':
    'Limpar e desinfetar o caixote do lixo orgânico a fundo',
  'Clean behind and under major appliances':
    'Limpar atrás e por baixo dos eletrodomésticos grandes',
  'Deep clean oven including racks and glass': 'Limpar o forno a fundo, incluindo grelhas e vidro',
  'Descale kettle, coffee machine, and taps':
    'Descalcificar a chaleira, a máquina de café e as torneiras',
  'Reorganise cupboards and discard expired items':
    'Reorganizar os armários e descartar produtos fora de prazo',
  'Choose shopping method: in-store vs. delivery vs. click-and-collect':
    'Escolher o método de compras: loja, entrega ao domicílio ou recolha',
  'Execute the shop: in-store or online': 'Fazer as compras: na loja ou online',
  'Finalise and organise shopping list by category':
    'Finalizar e organizar a lista de compras por categoria',
  'Manage fresh produce quality assessment': 'Avaliar a qualidade dos produtos frescos',
  'Manage top-up shops mid-week as needed':
    'Gerir compras de reposição a meio da semana, se necessário',
  'Track weekly spend against grocery budget':
    'Controlar o gasto semanal em relação ao orçamento de supermercado',
  'Unpack, date, and store all items correctly': 'Desembalar, datar e arrumar tudo corretamente',
  'Check under beds and in corners for hidden food or mess':
    'Verificar debaixo das camas e nos cantos se há comida escondida ou sujidade',
  'Clean and sanitise frequently touched toys':
    'Limpar e desinfetar os brinquedos tocados com mais frequência',
  'Maintain age-appropriate tidying expectations':
    'Manter expectativas de arrumação adequadas à idade',
  'Rotate toy selection to maintain engagement':
    'Fazer rotação dos brinquedos para manter o interesse',
  'Supervise weekly toy declutter and organisation':
    'Supervisionar a arrumação e triagem semanal dos brinquedos',
  'Clear and wipe kitchen surfaces after every meal':
    'Limpar e passar um pano nas bancadas depois de cada refeição',
  'Clear entrance, hallway, and high-traffic zones':
    'Desimpedir a entrada, o corredor e as zonas de maior passagem',
  'Define the household daily tidying standard': 'Definir o padrão diário de arrumação da casa',
  'Empty kitchen bin before it overflows':
    'Esvaziar o caixote do lixo da cozinha antes de transbordar',
  'Maintain toilet hygiene throughout the day': 'Manter a higiene da sanita ao longo do dia',
  "Return children's toys and items to their storage zones":
    'Devolver os brinquedos e objetos das crianças aos respetivos locais de arrumação',
  'Sanitise high-touch surfaces in illness season':
    'Desinfetar superfícies de contacto frequente na época de doenças',
  'Spot-clean any spills or accidents immediately': 'Limpar manchas e acidentes no imediato',
  'Wipe dining table and chair surfaces after meals':
    'Limpar a mesa e as cadeiras depois das refeições',
  'Clean floors in high-traffic entrance areas':
    'Limpar os pisos nas zonas de entrada com maior circulação',
  'Clear shoes, coats, and bags from entrance daily':
    'Retirar sapatos, casacos e malas da entrada diariamente',
  'Maintain coat hooks, shoe storage, and key hooks':
    'Manter os cabides, sapateiras e porta-chaves em ordem',
  'Manage seasonal entry challenges: mud, rain, snow, leaves':
    'Gerir os desafios sazonais na entrada: lama, chuva, neve, folhas',
  'Sort and process incoming items daily':
    'Separar e tratar da correspondência e itens recebidos diariamente',
  'Wipe down door handles, light switches, and banister rails':
    'Limpar puxadores de portas, interruptores e corrimões',
  'Break down and dispose of cardboard and packaging':
    'Desmontar e deitar fora cartão e embalagens',
  'Empty internal kitchen and bathroom bins to external bins':
    'Esvaziar caixotes interiores da cozinha e casa de banho para os exteriores',
  'Set correct bins out the night before collection':
    'Colocar os contentores certos na rua na noite anterior à recolha',
  'Sort recycling correctly per local council rules':
    'Separar a reciclagem corretamente conforme as regras da junta',
  'Track bin collection schedule including bank holiday variations':
    'Acompanhar o calendário de recolha do lixo, incluindo feriados',
  'Basin, mirror, taps, and surrounding tiled surfaces':
    'Lavatório, espelho, torneiras e azulejos em redor',
  'Bath or shower: tiles, screen or curtain, tray, and fixtures':
    'Banheira ou duche: azulejos, resguardo ou cortina, base e acessórios',
  'Empty and reline bathroom bins': 'Esvaziar e repor saco nos caixotes da casa de banho',
  'Restock bathroom consumables': 'Repor consumíveis da casa de banho',
  'Schedule bathroom clean and stock cleaning products in advance':
    'Agendar a limpeza da casa de banho e garantir produtos em stock',
  'Toilet: bowl, under rim, seat, lid, base, and floor surround':
    'Sanita: interior, debaixo do rebordo, tampo, base e chão à volta',
  'Wash bath mat and hand towels': 'Lavar o tapete de banho e as toalhas de mão',
  'Allow full drying before foot traffic': 'Deixar secar completamente antes de pisar',
  'Clear all floor zones before cleaning': 'Desimpedir o chão todo antes de limpar',
  'Hard floors: sweep then mop with correct product for floor type':
    'Chão duro: varrer e depois lavar com o produto certo para o tipo de piso',
  'Under furniture, dining table, and kitchen floor beneath appliances':
    'Debaixo dos móveis, da mesa de jantar e dos eletrodomésticos da cozinha',
  'Vacuum all carpeted areas systematically room by room':
    'Aspirar todas as áreas com carpete, divisão a divisão',
  'Clean dishwasher filter, spray arms, and door edges':
    'Limpar o filtro, os braços aspersores e os rebordes da porta da máquina de lavar loiça',
  'Clean extractor hood and replace or clean filters':
    'Limpar o exaustor e substituir ou lavar os filtros',
  'Clean refrigerator coils and check door seals':
    'Limpar as serpentinas do frigorífico e verificar as borrachas da porta',
  'Deep clean washing machine drum, detergent drawer, and seal':
    'Limpar a fundo o tambor, a gaveta do detergente e a borracha da máquina de lavar roupa',
  'Defrost freezer and clean interior': 'Descongelar o congelador e limpar o interior',
  'Execute replacement, run test cycle, and record date in log':
    'Fazer a substituição, correr um ciclo de teste e registar a data',
  'Maintain a master list of all filters and consumables needing replacement':
    'Manter uma lista principal de todos os filtros e consumíveis a substituir',
  'Purchase correct replacement parts before existing filter fails':
    'Comprar as peças de substituição antes de o filtro atual falhar',
  'Record model numbers and correct replacement specifications':
    'Registar números de modelo e especificações corretas para substituição',
  'Set calendar reminders per appliance at correct intervals':
    'Definir lembretes no calendário por aparelho, nos intervalos corretos',
  "Address black mould in children's bedrooms as urgent health priority":
    'Tratar o bolor negro nos quartos das crianças como prioridade urgente de saúde',
  'Apply correct treatment: anti-mould spray, ventilation improvement, or structural remedy':
    'Aplicar o tratamento correto: spray anti-bolor, melhoria da ventilação ou obra estrutural',
  'Change ventilation habits to prevent recurrence':
    'Mudar hábitos de ventilação para evitar que volte',
  "Check for mould in children's bedrooms specifically":
    'Verificar especificamente a existência de bolor nos quartos das crianças',
  'Conduct monthly 5-minute visual check of all risk zones':
    'Fazer uma inspeção visual de 5 minutos a todas as zonas de risco, mensalmente',
  'Identify and map all high-risk mould zones in the home':
    'Identificar e mapear todas as zonas de risco de bolor em casa',
  'Identify root cause of any mould found': 'Identificar a causa raiz de qualquer bolor encontrado',
  'Annual sealing of entry points': 'Vedação anual dos pontos de entrada',
  'Engage qualified pest control professional when needed':
    'Contratar um profissional de controlo de pragas quando necessário',
  'Maintain food storage in sealed containers in kitchen and pantry':
    'Manter os alimentos em recipientes fechados na cozinha e despensa',
  'Remove standing water and decaying organic matter from garden':
    'Eliminar água parada e matéria orgânica em decomposição do jardim',
  'Respond promptly to first signs of infestation: within 48 hours':
    'Reagir rapidamente aos primeiros sinais de infestação: dentro de 48 horas',
  'Seasonal vulnerability assessment by pest type and season':
    'Avaliação sazonal de vulnerabilidade por tipo de praga e estação',
  'Clean inside kitchen appliances: fridge, oven, microwave':
    'Limpar por dentro os eletrodomésticos: frigorífico, forno, micro-ondas',
  'Clean windows and window frames inside': 'Limpar vidros e caixilhos das janelas por dentro',
  'Create a room-by-room task scope list': 'Criar uma lista de tarefas divisão a divisão',
  'Execute deep clean zone by zone: top-down, inside-out':
    'Executar a limpeza profunda zona a zona: de cima para baixo, de dentro para fora',
  'Log any maintenance issues discovered during the clean':
    'Anotar problemas de manutenção descobertos durante a limpeza',
  'Schedule deep clean dates before each quarter begins':
    'Agendar as datas de limpeza profunda antes de cada trimestre',
  'Verify specialist cleaning supply stock before the clean day':
    'Confirmar o stock de produtos especiais antes do dia de limpeza',
  'Deep clean all upholstered furniture': 'Limpar a fundo todos os estofos',
  'Flip and rotate mattresses': 'Virar e rodar os colchões',
  'Inspect carpet edges and underlay for moth or beetle damage':
    'Inspecionar os bordos das alcatifas e o revestimento inferior para detetar danos por traças ou carunchos',
  'Professional carpet cleaning for high-traffic areas':
    'Limpeza profissional de alcatifas nas zonas de maior circulação',
  'Treat and protect high-wear fabric areas':
    'Tratar e proteger as zonas de tecido com maior desgaste',
  'Treat pet odour in fabrics with enzyme-based cleaners':
    'Tratar o odor de animais nos tecidos com produtos enzimáticos',
  'Address condensation-related window damage promptly':
    'Resolver rapidamente os danos nas janelas causados pela condensação',
  'Clean all interior window surfaces including frames and tracks':
    'Limpar todas as superfícies interiores das janelas, incluindo caixilhos e calhas',
  'Clean blinds, shutters, and curtain rails during window clean':
    'Limpar estores, portadas e varões de cortinas durante a limpeza das janelas',
  'Clean exterior windows or book professional window cleaner':
    'Limpar as janelas exteriores ou contratar um serviço profissional de limpeza de vidros',
  'Clean mirrors, glass doors, and glass shower screens':
    'Limpar espelhos, portas de vidro e resguardos de duche em vidro',
  'Inspect window seals for deterioration':
    'Inspecionar as vedações das janelas para detetar deterioração',
  'Maintain linen cupboard organisation': 'Manter a organização do armário da roupa de casa',
  'Manage mattress protector hygiene': 'Gerir a higiene dos protetores de colchão',
  'Pillow hygiene: wash covers weekly, pillows themselves monthly':
    'Higiene das almofadas: fronhas semanalmente, almofadas mensalmente',
  'Seasonal duvet weight changeover': 'Troca sazonal do edredão conforme o peso adequado',
  'Strip, wash, and remake beds on the same day': 'Tirar, lavar e refazer as camas no mesmo dia',
  'Track bedding change frequency per bed':
    'Acompanhar a frequência de mudança de roupa de cama por cama',
  'Assess repair vs. replace decisions for damaged items':
    'Avaliar se compensa reparar ou substituir os itens danificados',
  'Manage dry cleaning drop-off and collection': 'Gerir a entrega e recolha da lavagem a seco',
  'Manage shoe repairs: re-heeling, re-soling, zip repair':
    'Gerir reparações de calçado: trocar tacões, meias-solas e fechos',
  'Sew buttons, repair hems, and fix minor garment damage':
    'Coser botões, reparar bainhas e arranjar pequenos danos em peças de roupa',
  'Take garments to tailor or alteration service':
    'Levar peças de roupa ao alfaiate ou a um serviço de arranjos',
  'Identify and stage items requiring ironing':
    'Identificar e separar peças que precisam de ser passadas a ferro',
  'Iron and hang or fold immediately': 'Passar a ferro e pendurar ou dobrar logo de seguida',
  'Maintain iron and ironing board in working condition':
    'Manter o ferro e a tábua de engomar em bom estado de funcionamento',
  'Prioritise ironing by urgency: school uniform and work clothes first':
    'Dar prioridade à roupa a engomar por urgência: uniforme escolar e roupa de trabalho primeiro',
  'Set correct iron temperature per fabric type':
    'Acertar a temperatura do ferro conforme o tecido',
  'Use steamer or tumble dryer de-wrinkle as time-saving alternatives':
    'Usar vaporizador ou função anti-rugas da máquina de secar como alternativas mais rápidas',
  'Identify all textiles for storage vs. active use rotation':
    'Identificar todos os têxteis para arrumação vs. uso ativo',
  'Label all storage bags clearly with contents, season, and size':
    'Etiquetar todos os sacos de arrumação com conteúdo, estação e tamanho',
  'Pack with appropriate moth deterrents': 'Embalar com repelentes de traças adequados',
  'Store in accessible, low-humidity location': 'Guardar num local acessível e com pouca humidade',
  'Wash and fully dry everything before storage':
    'Lavar e secar completamente tudo antes de arrumar',
  "Check children's shoe fit monthly":
    'Verificar mensalmente se os sapatos das crianças ainda servem',
  'Clean and waterproof school shoes weekly in winter':
    'Limpar e impermeabilizar os sapatos da escola semanalmente no inverno',
  'Ensure appropriate footwear exists for every activity':
    'Garantir que existe calçado adequado para cada atividade',
  'Manage shoe odour with regular cleaning and deodorising':
    'Gerir o odor do calçado com limpeza e desodorização regulares',
  'Organise shoe storage and discard outgrown pairs':
    'Organizar a arrumação dos sapatos e descartar os pares que já não servem',
  'Track school shoe replacement cycle and budget accordingly':
    'Acompanhar o ciclo de substituição dos sapatos da escola e orçamentar em conformidade',
  'Assess whether garments can be saved or should be replaced':
    'Avaliar se as peças de roupa podem ser recuperadas ou devem ser substituídas',
  'Keep a stain treatment quick-reference guide accessible':
    'Ter acessível um guia rápido de tratamento de nódoas',
  'Know which stains require cold water vs hot water treatment':
    'Saber quais as nódoas que requerem tratamento com água fria ou água quente',
  'Maintain stain treatment supplies': 'Manter stock de produtos para remoção de nódoas',
  'Manage school uniform emergency replacements':
    'Gerir substituições de emergência do uniforme escolar',
  'Treat stains immediately before they set': 'Tratar as nódoas imediatamente antes que fixem',
  'Assign coloured towels per family member to track usage':
    'Atribuir toalhas de cor diferente a cada membro da família para controlar o uso',
  'Maintain adequate towel inventory for rotation':
    'Manter um stock adequado de toalhas para rotação',
  'Replace bath towels every 3-4 uses maximum':
    'Trocar as toalhas de banho a cada 3-4 utilizações no máximo',
  'Replace hand towels in kitchen and bathroom every 2 days':
    'Trocar os toalhetes de mão na cozinha e casa de banho a cada 2 dias',
  'Replace worn towels annually before they lose absorbency':
    'Substituir as toalhas gastas anualmente antes que percam absorção',
  'Wash bath mats weekly on hot cycle':
    'Lavar os tapetes de banho semanalmente em programa de alta temperatura',
  'Descale washing machine monthly with drum clean cycle':
    'Descalcificar a máquina mensalmente com ciclo de limpeza do tambor',
  'Dry appropriately: tumble vs. air dry vs. flat dry by garment':
    'Secar adequadamente: máquina, estendal ou secagem horizontal conforme a peça',
  'Fold immediately after drying to prevent creasing':
    'Dobrar imediatamente após secar para evitar vincos',
  'Involve children in age-appropriate laundry tasks':
    'Envolver as crianças em tarefas de roupa adequadas à idade',
  'Manage school uniform turnaround for next-day wear':
    'Gerir a lavagem rápida do uniforme escolar para uso no dia seguinte',
  'Monitor and maintain detergent, fabric softener, and wash ball supplies':
    'Controlar e repor o stock de detergente, amaciador e bolas de lavagem',
  'Monitor laundry accumulation and prioritise by urgency':
    'Monitorizar a roupa acumulada e dar prioridade por urgência',
  'Pre-treat stains before loading': 'Pré-tratar nódoas antes de meter na máquina',
  'Put away in correct locations  complete the cycle':
    'Guardar nos locais corretos — completar o ciclo',
  'Select correct wash programme and temperature':
    'Selecionar o programa e a temperatura de lavagem corretos',
  'Sort by colour, fabric type, and temperature requirement':
    'Separar por cor, tipo de tecido e temperatura de lavagem',
  'Sort into individual family member piles': 'Separar em montes por pessoa da família',
  'Teach age-appropriate children to participate in laundry tasks':
    'Ensinar as crianças, de forma adequada à idade, a participar nas tarefas de lavandaria',
  'Transfer promptly from drum after cycle completes':
    'Tirar a roupa do tambor logo que o ciclo acabe',
  'Wash contaminated items from illness immediately on hot cycle':
    'Lavar imediatamente as peças contaminadas por doença em programa de alta temperatura',
  'Bleed radiators before first heating use of the season':
    'Purgar os radiadores antes da primeira utilização da estação',
  'Book service engineer in late summer before heating season':
    'Marcar o técnico de manutenção no fim do verão, antes da época de aquecimento',
  'Check boiler pressure and top up if below operating range':
    'Verificar a pressão da caldeira e repor se estiver abaixo do intervalo de funcionamento',
  'Document findings and file the Gas Safety Certificate':
    'Documentar as conclusões e arquivar o Certificado de Segurança do Gás',
  'Ensure adult access availability for the service visit':
    'Garantir que um adulto está disponível para a visita do técnico',
  'Programme thermostat for winter schedule': 'Programar o termóstato para o horário de inverno',
  'Audit cleaning product and medication storage security':
    'Verificar a segurança do armazenamento de produtos de limpeza e medicamentos',
  'Check stair gates, window locks, and cupboard locks':
    'Verificar cancelas de escadas, fechos de janelas e trincos de armários',
  'Reassess childproofing as children develop new abilities':
    'Reavaliar a segurança infantil à medida que as crianças desenvolvem novas capacidades',
  'Review garden and outdoor area safety': 'Rever a segurança do jardim e das áreas exteriores',
  'Secure furniture, TVs, and heavy items to walls':
    'Fixar móveis, televisores e objetos pesados às paredes',
  'Clean dryer lint filter and vent annually':
    'Limpar o filtro de cotão e a ventilação da máquina de secar anualmente',
  'Inspect all visible electrical cables and sockets':
    'Inspecionar todos os cabos elétricos e tomadas visíveis',
  'PAT test or visually inspect portable appliances':
    'Testar ou inspecionar visualmente os aparelhos elétricos portáteis',
  'Register all new appliances for warranty and recall alerts':
    'Registar todos os novos eletrodomésticos para garantia e alertas de recolha',
  'Test all RCD/trip switches on the consumer unit':
    'Testar todos os disjuntores diferenciais no quadro elétrico',
  'Apply seasonal lawn and garden treatments': 'Aplicar tratamentos sazonais ao relvado e jardim',
  'Boundary, fence, and gate inspection and maintenance':
    'Inspeção e manutenção de limites, vedações e portões',
  'Define a seasonal garden task calendar at the start of each season':
    'Definir um calendário de tarefas de jardim no início de cada estação',
  'Gutter clearance in autumn after leaf fall':
    'Limpar as caleiras no outono depois da queda das folhas',
  'Maintain child-safe garden: check play equipment annually':
    'Manter o jardim seguro para crianças: inspecionar equipamentos de recreio anualmente',
  'Ongoing weed management': 'Gestão contínua de ervas daninhas',
  'Outdoor furniture: seasonal clean, cover, and winter storage':
    'Móveis de exterior: limpeza sazonal, cobrir e arrumar no inverno',
  'Weekly lawn mowing during growing season':
    'Cortar a relva semanalmente durante a época de crescimento',
  'Clear blocked drains before they back up': 'Desentupir ralos antes que entupam de vez',
  'Drain and insulate outdoor taps and exposed pipework before winter':
    'Drenar e isolar torneiras exteriores e canalizações expostas antes do inverno',
  'Locate and ensure all adults can operate the water stopcock':
    'Localizar a torneira de corte geral e garantir que todos os adultos a sabem operar',
  'Monitor water bill for unexplained increases':
    'Vigiar a conta da água para detetar aumentos inexplicáveis',
  'Monthly visual inspection of all plumbing risk zones':
    'Inspeção visual mensal de todas as zonas de risco de canalização',
  'Respond immediately to any active leak: stopcock off first':
    'Reagir de imediato a qualquer fuga ativa: primeiro fechar a torneira geral',
  'Address condensation and ventilation issues proactively':
    'Resolver proativamente problemas de condensação e ventilação',
  'Address damp patches before decorating over them':
    'Resolver manchas de humidade antes de pintar por cima',
  'Maintain paint colour records and leftover paint storage':
    'Manter registos das cores de tinta e armazenar os restos de tinta',
  'Maintain sealant around baths, showers, and sinks':
    'Manter o vedante em redor de banheiras, duches e lavatórios',
  'Plan and budget for decoration refresh cycle':
    'Planear e orçamentar o ciclo de renovação da decoração',
  'Touch up scuffed walls and damaged paintwork': 'Retocar paredes riscadas e pintura danificada',
  'Check and maintain exterior paintwork and woodwork':
    'Verificar e manter a pintura e as madeiras exteriores',
  'Clear gutters and downpipes before winter': 'Limpar caleiras e tubos de queda antes do inverno',
  'Inspect and maintain fencing, gates, and boundaries':
    'Inspecionar e manter vedações, portões e muros limítrofes',
  'Inspect roof tiles and flashing from ground level':
    'Inspecionar telhas e rufos a partir do nível do solo',
  'Service and winterise outdoor taps and irrigation':
    'Fazer a manutenção e preparar para o inverno as torneiras exteriores e a rega',
  'Create and maintain a detector register with all locations and dates':
    'Criar e manter um registo de detetores com localizações e datas',
  'Know and communicate the procedure when an alarm sounds':
    'Saber e comunicar o procedimento quando o alarme dispara',
  'Replace batteries in all units annually  on the same day':
    'Substituir as pilhas de todos os dispositivos anualmente — no mesmo dia',
  'Replace expired smoke detector units proactively':
    'Substituir detetores de fumo expirados antes que falhem',
  'Test all detectors monthly by pressing the test button':
    'Testar todos os detetores mensalmente pressionando o botão de teste',
  'Verify CO detector placement against appliance map':
    'Verificar a colocação dos detetores de CO face ao mapa dos aparelhos a gás',
  'Annual audit: sharpen, service, and replace worn tools':
    'Auditoria anual: afiar, manter e substituir ferramentas gastas',
  'Both adults must know locations and operation of all utility shut-offs':
    'Ambos os adultos devem saber a localização e operação de todos os cortes de serviços',
  'Maintain a household consumables spares kit':
    'Manter um kit de sobressalentes de consumíveis domésticos',
  'Maintain an organised tool storage system':
    'Manter um sistema organizado de arrumação de ferramentas',
  'Maintain basic toolkit accessible for common repairs':
    'Manter uma caixa de ferramentas básica acessível para reparações comuns',
  'Store tools safely and inaccessibly to children':
    'Guardar as ferramentas em segurança e fora do alcance das crianças',
  'Collect and organise tax documents from April onwards':
    'Reunir e organizar os documentos fiscais a partir de abril',
  'Engage accountant or prepare tax return':
    'Contratar contabilista ou preparar a declaração de IRS',
  'Review and update LPAs (Lasting Power of Attorney)':
    'Rever e atualizar as procurações (poder de representação legal)',
  'Review and update wills for both adults': 'Rever e atualizar os testamentos de ambos os adultos',
  'Review pension contributions and annual allowances':
    'Rever contribuições para a reforma e limites anuais de benefícios fiscais',
  'Track self-assessment filing requirements for each adult':
    'Acompanhar as obrigações fiscais de cada adulto',
  'Claim all eligible tax deductions and allowances':
    'Reclamar todas as deduções e benefícios fiscais a que se tem direito',
  'Monitor changes to government childcare policy':
    'Acompanhar as alterações às políticas governamentais de apoio à infância',
  'Submit reconfirmation for 30 hours free childcare on time':
    'Enviar a reconfirmação do apoio de 30 horas de creche gratuita dentro do prazo',
  'Track and claim child benefit correctly':
    'Acompanhar e reclamar corretamente o abono de família',
  'Verify eligibility for all available childcare subsidies':
    'Verificar a elegibilidade para todos os subsídios de apoio à infância disponíveis',
  'Annual document audit: purge, shred, and reorganise':
    'Auditoria anual de documentos: eliminar, destruir e reorganizar',
  'Create digital backup of all critical documents':
    'Criar cópia de segurança digital de todos os documentos essenciais',
  'Design and maintain a document filing system':
    'Criar e manter um sistema de arquivo de documentos',
  'File every important document within 48 hours of receipt':
    'Arquivar todos os documentos importantes até 48 horas depois de os receber',
  'Maintain an accessible emergency document pack':
    'Ter sempre acessível uma pasta de documentos de emergência',
  'Maintain organised physical filing system for essential documents':
    'Manter um sistema de arquivo físico organizado para documentos essenciais',
  'Track all appliance warranties and service records':
    'Registar todas as garantias de eletrodomésticos e historial de assistência',
  'Track passport and ID expiry dates for all family members':
    'Controlar as datas de validade dos passaportes e cartões de cidadão de toda a família',
  'Chase billing errors and discrepancies in writing':
    'Reclamar erros de faturação e discrepâncias por escrito',
  'Maintain a complete bill register with amounts and due dates':
    'Manter um registo completo de todas as contas com valores e datas de vencimento',
  'Monitor utility consumption against prior period':
    'Comparar o consumo de serviços com o período anterior',
  'Review council tax banding and discount eligibility annually':
    'Rever anualmente o escalão do IMI e a elegibilidade para descontos ou isenções',
  'Submit meter readings before billing cycle closes':
    'Enviar leituras dos contadores antes do fecho do ciclo de faturação',
  'Verify all direct debits cleared at the expected amount':
    'Confirmar que todos os débitos diretos foram cobrados no valor esperado',
  'Check all family passport expiry dates 6 months ahead':
    'Verificar as datas de validade dos passaportes da família com 6 meses de antecedência',
  'Ensure EHIC/GHIC cards are valid for European travel':
    'Garantir que os cartões europeus de seguro de doença estão válidos para viagens na Europa',
  'Maintain digital and physical copies of all travel documents':
    'Manter cópias digitais e físicas de todos os documentos de viagem',
  'Register with embassy or consulate for high-risk destinations':
    'Registar-se na embaixada ou consulado para destinos de alto risco',
  'Research and apply for visas well in advance':
    'Pesquisar e solicitar vistos com bastante antecedência',
  'Complete and submit school consent and admin forms':
    'Preencher e entregar os formulários de consentimento e administrativos da escola',
  "Maintain all children's official documents":
    'Manter atualizados todos os documentos oficiais das crianças',
  'Manage benefit entitlements: childcare hours, child benefit, tax credits':
    'Gerir os apoios sociais: creche, abono de família, deduções fiscais',
  'Track childcare invoices and funding claims':
    'Acompanhar faturas de creche e pedidos de comparticipação',
  'Track school registration and transfer application deadlines':
    'Controlar os prazos de inscrição e transferência escolar',
  'Book and attend vehicle service appointments': 'Marcar e comparecer às revisões do veículo',
  'Compare fuel prices and plan efficient refuelling':
    'Comparar preços de combustível e planear abastecimentos eficientes',
  'Keep vehicle documents, breakdown cover, and emergency kit current':
    'Manter atualizados os documentos do veículo, o seguro de assistência e o kit de emergência',
  'Maintain vehicle cleanliness inside and out':
    'Manter a limpeza do veículo por dentro e por fora',
  'Monitor tyre pressure, tread depth, and condition monthly':
    'Verificar mensalmente a pressão, a profundidade do piso e o estado dos pneus',
  'Track MOT, road tax, and insurance renewal dates':
    'Acompanhar as datas de renovação da inspeção, imposto de circulação e seguro automóvel',
  'Address recurring pain or mobility issues proactively':
    'Tratar proativamente dores recorrentes ou problemas de mobilidade',
  'Complete minimum 150 minutes moderate activity per week':
    'Completar no mínimo 150 minutos de atividade moderada por semana',
  'Incorporate movement into daily routine beyond formal exercise':
    'Incorporar movimento na rotina diária para além do exercício formal',
  'Manage gym membership, class bookings, or equipment':
    'Gerir a inscrição no ginásio, marcações de aulas ou equipamento',
  'Schedule and protect exercise time in the weekly plan':
    'Agendar e proteger o tempo de exercício no plano semanal',
  'Track physical health metrics periodically':
    'Monitorizar periodicamente os indicadores de saúde física',
  'Have regular honest conversations about household load imbalance':
    'Ter conversas honestas e regulares sobre o desequilíbrio de tarefas em casa',
  'Maintain access to professional mental health support':
    'Manter acesso a apoio profissional de saúde mental',
  "Monitor each other's stress indicators and burnout early signs":
    'Estar atento aos sinais de stress e aos primeiros sinais de esgotamento do parceiro',
  'Protect individual recovery time for each adult in the weekly schedule':
    'Reservar tempo de descanso individual para cada adulto no horário semanal',
  'Recognise signs of burnout before crisis point':
    'Reconhecer os sinais de esgotamento antes de chegar ao ponto de crise',
  'Address any disordered eating patterns developing under stress':
    'Abordar quaisquer padrões alimentares desregulados que surjam sob stress',
  'Eat at the table with the family rather than standing in the kitchen':
    'Comer à mesa com a família em vez de ficar de pé na cozinha',
  'Maintain adequate hydration throughout the day':
    'Manter uma hidratação adequada ao longo do dia',
  'Monitor own dietary quality amidst family feeding demands':
    'Monitorizar a própria qualidade alimentar no meio das exigências de alimentar a família',
  'Plan adult-specific meals when children eat separately':
    'Planear refeições específicas para adultos quando as crianças comem à parte',
  'Book and attend annual flu vaccination': 'Marcar e ir à vacinação anual contra a gripe',
  'Maintain personal vaccination record': 'Manter registo pessoal de vacinação',
  'Research and book travel vaccinations 8 weeks before trips':
    'Pesquisar e marcar vacinas de viagem 8 semanas antes da partida',
  'Track and maintain own vaccination schedule':
    'Acompanhar e manter o próprio calendário de vacinação',
  'Act on all referrals, investigations, and follow-ups':
    'Dar seguimento a todas as referenciações, exames e consultas de acompanhamento',
  'Attend all screening invitations promptly':
    'Responder rapidamente a todas as convocatórias de rastreio',
  'Book GP appointment proactively, not reactively':
    'Marcar consulta no médico de família de forma preventiva, não só quando há problema',
  'Book a double appointment for comprehensive discussion':
    'Pedir consulta alargada para ter tempo de discutir tudo',
  'Prepare a comprehensive health history update for the appointment':
    'Preparar um resumo atualizado do historial de saúde para levar à consulta',
  'Track which preventive screenings are due per adult':
    'Saber que rastreios preventivos estão em falta para cada adulto',
  'Write a complete list of concerns to bring to the appointment':
    'Escrever uma lista completa de preocupações para levar à consulta',
  'Act on dental treatment recommendations within the advised timeframe':
    'Seguir as recomendações de tratamento dentário dentro do prazo aconselhado',
  'Book and attend check-ups at 6-month intervals':
    'Marcar e ir às consultas de rotina de 6 em 6 meses',
  'Maintain dental emergency protocol: know nearest emergency dentist':
    'Ter um plano para urgências dentárias: saber onde fica o dentista de urgência mais próximo',
  'Track 6-monthly check-up dates per adult':
    'Controlar as datas de revisão semestral ao dentista por adulto',
  'Track dental insurance coverage limits and claim windows':
    'Acompanhar os limites do seguro dentário e os prazos para reembolsos',
  'Attend contraception review appointments': 'Comparecer às consultas de revisão de contraceção',
  'Discuss family planning decisions as a couple openly':
    'Discutir abertamente as decisões de planeamento familiar a dois',
  'Manage contraception method consistently and reliably':
    'Gerir o método contracetivo de forma consistente e fiável',
  'Manage fertility investigations if difficulty conceiving':
    'Gerir exames de fertilidade em caso de dificuldade em conceber',
  'Research and compare contraception options together':
    'Pesquisar e comparar opções de contraceção em conjunto',
  'Collect prescription and store medication correctly':
    'Levantar a receita e guardar a medicação corretamente',
  'Flag medication interactions before any new prescription':
    'Alertar para interações medicamentosas antes de qualquer nova prescrição',
  'Maintain a complete household medication register':
    'Manter um registo completo da medicação de toda a família',
  'Order repeat prescriptions 710 days before running out':
    'Pedir renovação de receitas 7–10 dias antes de acabarem',
  'Track side effects and efficacy over time':
    'Registar efeitos secundários e eficácia ao longo do tempo',
  'Assess readiness: financial need, emotional readiness, childcare availability':
    'Avaliar preparação: situação financeira, disponibilidade emocional e opções de cuidados infantis',
  'Manage identity shift from full-time carer to working parent':
    'Gerir a transição de identidade de cuidador(a) a tempo inteiro para mãe/pai trabalhador(a)',
  'Plan the childcare transition gradually for child and parent':
    'Planear a transição para os cuidados infantis de forma gradual para a criança e o adulto',
  'Renegotiate household task distribution for dual-working setup':
    'Renegociar a distribuição de tarefas domésticas quando ambos trabalham',
  'Research returner programmes and family-friendly employers':
    'Pesquisar programas de regresso ao trabalho e empregadores com políticas familiares',
  'Update CV and professional profile to address career gap positively':
    'Atualizar CV e perfil profissional apresentando a pausa na carreira de forma positiva',
  'Address night waking causes (children, noise, anxiety)':
    'Identificar causas dos despertares noturnos (crianças, ruído, ansiedade)',
  'Create and protect wind-down routine before bed':
    'Criar e proteger uma rotina de relaxamento antes de dormir',
  'Maintain consistent sleep and wake times': 'Manter horários de sono e despertar consistentes',
  'Monitor own sleep patterns and duration': 'Monitorizar os próprios padrões e duração do sono',
  'Negotiate fair night waking distribution with co-parent':
    'Negociar distribuição justa dos despertares noturnos com o(a) parceiro(a)',
  'Prioritise sleep over late-night productivity when depleted':
    'Dar prioridade ao sono em vez de produtividade noturna quando esgotado(a)',
  'Act on prescriptions for glasses, lenses, or hearing aids':
    'Cumprir as prescrições de óculos, lentes ou aparelhos auditivos',
  'Address hearing concerns without delay': 'Tratar preocupações auditivas sem demora',
  'Book and attend routine eye and hearing tests':
    'Marcar e ir às consultas de rotina de visão e audição',
  'Book eye test every 2 years minimum': 'Marcar exame oftalmológico no mínimo a cada 2 anos',
  'Track when each adult is next due for optometrist and audiology':
    'Saber quando é a próxima consulta de oftalmologia e audiologia de cada adulto',
  'Handle practical administration following a death':
    'Tratar da parte administrativa após um falecimento',
  'Know how to access bereavement support services':
    'Saber como aceder a serviços de apoio ao luto',
  'Manage ongoing grief anniversaries sensitively':
    'Gerir datas e aniversários de luto com sensibilidade',
  'Manage own grief while maintaining household function':
    'Gerir o próprio luto mantendo o funcionamento da casa',
  'Support children through loss of family members or pets':
    'Apoiar as crianças na perda de familiares ou animais de estimação',
  'Support partner through their grief appropriately':
    'Apoiar o(a) parceiro(a) no seu luto de forma adequada',
  'Maintain a comprehensive birthday and anniversary calendar':
    'Manter um calendário completo de aniversários e datas importantes',
  "Manage children's party gift contribution logistics":
    'Gerir a logística de prendas para festas de outras crianças',
  "Manage own children's birthday party logistics":
    'Gerir a logística das festas de aniversário dos filhos',
  'Purchase, wrap, and send gifts before the event':
    'Comprar, embrulhar e enviar as prendas antes do evento',
  'Research gifts in advance with knowledge of the recipient':
    'Pesquisar prendas com antecedência, tendo em conta os gostos de quem as recebe',
  'Track what gifts were given previously to avoid repetition':
    'Registar as prendas já oferecidas para não repetir',
  'Contribute to school parent-teacher association or governing body':
    'Participar na associação de pais ou órgão diretivo da escola',
  'Maintain awareness of local community resources and services':
    'Manter-se informado(a) sobre recursos e serviços da comunidade local',
  'Manage commitments to avoid volunteering burnout':
    'Gerir compromissos para evitar esgotamento por voluntariado',
  'Participate in local community groups or neighbourhood initiatives':
    'Participar em grupos comunitários locais ou iniciativas de bairro',
  'Support charitable causes as a family': 'Apoiar causas solidárias em família',
  'Coordinate family visits and hosting logistics':
    'Coordenar visitas familiares e logística de receção',
  'Maintain regular contact with grandparents and extended family':
    'Manter contacto regular com avós e família alargada',
  'Manage family group communications and photo sharing':
    'Gerir comunicações de grupo familiar e partilha de fotos',
  'Navigate intergenerational parenting disagreements diplomatically':
    'Lidar diplomaticamente com desacordos intergeracionais sobre educação',
  'Remember and acknowledge milestones for extended family':
    'Lembrar e assinalar datas importantes da família alargada',
  'Acknowledge and reciprocate acts of kindness from neighbours and friends':
    'Reconhecer e retribuir gestos de amabilidade de vizinhos e amigos',
  'Model gratitude behaviour for children daily':
    'Dar o exemplo de gratidão às crianças diariamente',
  'Organise end-of-year teacher and carer gifts':
    'Organizar prendas de fim de ano para professores e educadores',
  'Purchase and maintain stock of greeting cards and stamps':
    'Comprar e manter stock de cartões de parabéns e selos',
  'Send thank-you notes within 1 week of receiving gifts':
    'Enviar agradecimentos até 1 semana após receber prendas',
  'Create and maintain family traditions that build belonging':
    'Criar e manter tradições familiares que fortaleçam o sentido de pertença',
  "Manage children's expectations around gifts and celebrations":
    'Gerir as expectativas das crianças em relação a prendas e celebrações',
  'Manage extended family diplomacy around holidays':
    'Gerir a diplomacia familiar nas festas e feriados',
  'Manage extended family visit logistics': 'Organizar a logística das visitas de família alargada',
  'Plan seasonal holiday logistics 68 weeks in advance':
    'Planear a logística das férias sazonais com 6–8 semanas de antecedência',
  'Protect and execute child-facing rituals':
    'Proteger e manter os rituais familiares para os filhos',
  'Purchase seasonal supplies category by category':
    'Comprar artigos sazonais categoria a categoria',
  'Write, address, and send seasonal cards': 'Escrever, endereçar e enviar postais de ocasião',
  'Address boundary disputes and noise issues calmly and early':
    'Resolver disputas de limites e problemas de ruído com calma e antecipação',
  'Collect parcels for neighbours and maintain reciprocal trust':
    'Receber encomendas dos vizinhos e manter confiança recíproca',
  'Maintain positive relationships with immediate neighbours':
    'Manter boas relações com os vizinhos mais próximos',
  'Manage school gate social obligations': 'Gerir as obrigações sociais à porta da escola',
  'Notify neighbours in advance of noisy works or events':
    'Avisar os vizinhos com antecedência sobre obras ou eventos ruidosos',
  'Participate in community events and school fundraisers':
    'Participar em eventos comunitários e angariações de fundos da escola',
  'Brief children on guest expectations and house rules during visit':
    'Preparar as crianças sobre as regras da casa e o que esperar durante visitas',
  'Manage household routine disruption during guest stay':
    'Gerir a alteração da rotina doméstica durante a estadia de convidados',
  'Manage post-guest reset: laundry, deep clean, routine restoration':
    'Gerir a reposição pós-visita: roupa, limpeza profunda, restauro da rotina',
  'Plan meals accommodating guest dietary requirements':
    'Planear refeições tendo em conta restrições alimentares dos convidados',
  'Prepare guest room with fresh bedding, towels, and essentials':
    'Preparar o quarto de hóspedes com roupa de cama lavada, toalhas e essenciais',
  "Acknowledge and express appreciation for the other adult's contributions":
    'Reconhecer e expressar apreço pelas contribuições do(a) outro(a) adulto(a)',
  "Check in on partner's emotional state and workload":
    'Verificar o estado emocional e a carga de trabalho do(a) parceiro(a)',
  'Conduct regular explicit household load check-in conversations':
    'Fazer conversas regulares e francas sobre a divisão de tarefas domésticas',
  'Express appreciation for specific contributions':
    'Expressar apreço por contribuições específicas',
  'Maintain physical and emotional intimacy practices':
    'Manter práticas de intimidade física e emocional',
  'Plan and execute a monthly date or intentional shared experience':
    'Planear e concretizar pelo menos um encontro a dois por mês',
  'Protect a minimum of 30 minutes of non-logistics adult conversation daily':
    'Garantir pelo menos 30 minutos diários de conversa a dois que não seja sobre logística',
  'Schedule regular date nights or couple time':
    'Agendar regularmente noites a dois ou tempo de casal',
  'Contribute to school and community events': 'Participar em eventos da escola e da comunidade',
  "Maintain awareness of friends' and family's significant events":
    'Manter-se atento(a) a eventos importantes de amigos e familiares',
  'Reciprocate hosting within a reasonable timeframe':
    'Retribuir a hospitalidade dentro de um prazo razoável',
  'Respond promptly to all social invitations  within 48 hours':
    'Responder a todos os convites sociais prontamente — em 48 horas',
  'Write thank-you notes for gifts, hospitality, and favours':
    'Escrever notas de agradecimento por prendas, hospitalidade e favores',
  'Cat enrichment and play sessions': 'Sessões de brincadeira e estímulo para o gato',
  'Clean litter tray, cage, or pet area daily':
    'Limpar diariamente a caixa de areia, gaiola ou zona do animal',
  'Dog walks: minimum 2 per day, appropriate duration for breed':
    'Passeios do cão: mínimo 2 por dia, com duração adequada à raça',
  'Monitor appetite as a health indicator': 'Vigiar o apetite como indicador de saúde',
  'Monitor pet behaviour for signs of pain or illness':
    'Estar atento ao comportamento do animal para sinais de dor ou doença',
  'Prepare and serve correct meals at scheduled times':
    'Preparar e servir as refeições certas nos horários definidos',
  'Track feeding schedule, portion size, and dietary requirements':
    'Controlar horários de alimentação, doses e necessidades dietéticas',
  'Book and attend professional grooming appointments':
    'Marcar e ir às sessões de tosquia ou banho profissional',
  'Conduct at-home brushing, nail checks, and ear inspection':
    'Fazer escovagem, verificação das unhas e inspeção dos ouvidos em casa',
  'Maintain current knowledge of breed-specific grooming requirements':
    'Estar a par das necessidades de higiene específicas da raça',
  'Manage seasonal shedding impact on household':
    'Gerir o impacto da queda de pelo sazonal na casa',
  'Ensure pet insurance covers emergency treatment adequately':
    'Garantir que o seguro do animal cobre tratamentos de emergência adequadamente',
  'Keep pet medical records and vaccination certificates accessible':
    'Manter os registos médicos e certificados de vacinação do animal acessíveis',
  'Know common household toxins dangerous to pets':
    'Conhecer os produtos domésticos tóxicos e perigosos para animais',
  'Know nearest 24-hour emergency vet location and route':
    'Saber a localização e o caminho para o veterinário de urgência 24 horas mais próximo',
  'Know signs of common pet emergencies':
    'Conhecer os sinais de emergências comuns em animais de estimação',
  'Maintain pet first aid kit': 'Manter kit de primeiros socorros para o animal de estimação',
  'Arrange cremation or burial according to local regulations':
    'Organizar cremação ou enterro de acordo com a regulamentação local',
  'Cancel insurance, microchip registration, and veterinary records':
    'Cancelar seguro, registo de microchip e registos veterinários',
  'Decide as a family about getting another pet with appropriate timing':
    'Decidir em família sobre ter outro animal de estimação no momento adequado',
  'Make euthanasia decision with veterinary guidance when appropriate':
    'Tomar a decisão de eutanásia com orientação veterinária quando apropriado',
  'Recognise signs of declining quality of life in aging pets':
    'Reconhecer sinais de declínio da qualidade de vida em animais idosos',
  'Support children through pet loss with age-appropriate honesty':
    'Apoiar as crianças na perda do animal com honestidade adequada à idade',
  "Brief boarding provider fully on the animal's needs":
    'Informar detalhadamente o alojamento sobre as necessidades do animal',
  'Monitor and reorder pet supplies before running out':
    'Vigiar o stock e encomendar artigos do animal antes de acabarem',
  'Post-holiday reintegration: monitor for stress and health changes':
    'Após as férias: vigiar sinais de stress e alterações de saúde do animal',
  'Research and book boarding 46 weeks before family holidays':
    'Pesquisar e reservar alojamento para o animal 4–6 semanas antes das férias',
  'Settle pet in and confirm arrangements with boarding provider':
    'Entregar o animal e confirmar todos os detalhes com quem vai cuidar dele',
  'Address behavioural issues before they become entrenched':
    'Resolver problemas comportamentais antes que se tornem enraizados',
  'Clean up after pet in all environments': 'Limpar os dejetos do animal em todos os ambientes',
  'Maintain consistent training commands across all family members':
    'Manter comandos de treino consistentes entre todos os membros da família',
  'Manage pet-child interaction safety continuously':
    'Supervisionar continuamente a segurança na interação entre animal e crianças',
  'Socialise pet appropriately with other animals and people':
    'Socializar o animal adequadamente com outros animais e pessoas',
  'Book and attend annual veterinary health check': 'Marcar e ir à consulta anual no veterinário',
  'Maintain flea, tick, and worm prevention on correct schedule':
    'Manter a desparasitação e proteção contra pulgas e carraças em dia',
  'Manage acute illness and emergency vet visits':
    'Lidar com doenças agudas e idas de urgência ao veterinário',
  'Register the pet with a new vet if household relocates':
    'Registar o animal num novo veterinário se a família mudar de casa',
  'Review and renew pet insurance annually': 'Rever e renovar o seguro do animal todos os anos',
  'Track all vaccination and health check schedules':
    'Controlar o calendário de vacinação e consultas de rotina',
  'Maintain a household device inventory with age and warranty details':
    'Manter um inventário dos dispositivos da casa com idade e garantia',
  "Manage children's educational apps, platforms, and login credentials":
    'Gerir aplicações educativas, plataformas e credenciais de acesso das crianças',
  'Organise and back up the family photo archive proactively':
    'Organizar e fazer backup do arquivo de fotos da família de forma preventiva',
  'Run software and firmware updates on all household devices monthly':
    'Fazer atualizações de software em todos os dispositivos da casa mensalmente',
  'Test backup restore process annually': 'Testar anualmente o processo de restauro de backup',
  'Verify automatic backup is functioning on all critical devices':
    'Verificar que o backup automático está a funcionar em todos os dispositivos importantes',
  'Audit existing photos of children posted across all platforms':
    'Rever as fotos das crianças publicadas em todas as plataformas',
  "Establish a family policy on posting children's images online":
    'Estabelecer uma política familiar sobre publicar imagens das crianças online',
  "Manage children's digital footprint from birth":
    'Gerir a pegada digital das crianças desde o nascimento',
  "Request extended family respect the family's posting policy":
    'Pedir à família alargada que respeite a política de publicação da família',
  'Review privacy settings on all family social media accounts quarterly':
    'Rever as definições de privacidade de todas as redes sociais da família trimestralmente',
  'Back up phone photos to secure cloud storage monthly':
    'Fazer cópia de segurança das fotos do telemóvel para a nuvem mensalmente',
  'Organise and curate family photos by event and date':
    'Organizar e selecionar fotos de família por evento e data',
  'Print or create photo books of key milestones':
    'Imprimir ou criar álbuns de fotos dos momentos mais importantes',
  'Share selected photos with extended family regularly':
    'Partilhar fotos selecionadas com a família alargada regularmente',
  "Configure and maintain children's device restrictions":
    'Configurar e manter restrições nos dispositivos das crianças',
  'Manage smart home devices and automations':
    'Gerir dispositivos inteligentes e automações da casa',
  'Monitor internet speed and troubleshoot connectivity issues':
    'Monitorizar a velocidade da internet e resolver problemas de conectividade',
  'Update router firmware and review connected devices':
    'Atualizar o firmware do router e rever os dispositivos ligados',
  'Cancel or downgrade unused or over-priced subscriptions':
    'Cancelar ou reduzir subscrições que não usas ou que estão caras demais',
  'Categorise subscriptions by value and usage':
    'Categorizar as subscrições por valor e utilização real',
  'Identify and consolidate duplicate services': 'Identificar e eliminar serviços duplicados',
  'Research alternatives where current subscription cost is high':
    'Pesquisar alternativas quando o custo de uma subscrição é elevado',
  'Review all active subscriptions against the bank statement':
    'Cruzar todas as subscrições ativas com o extrato bancário',
  'Compare prices and reviews before significant purchases':
    'Comparar preços e avaliações antes de compras significativas',
  'Manage returns within return windows': 'Gerir devoluções dentro do prazo permitido',
  'Track all outstanding orders and expected delivery dates':
    'Acompanhar todas as encomendas pendentes e datas de entrega previstas',
  'Conduct ongoing age-appropriate digital safety education':
    'Fazer educação contínua sobre segurança digital adequada à idade',
  "Implement and test parental controls from the child's account perspective":
    'Implementar e testar controlos parentais a partir da conta da criança',
  'Maintain consistent rules between both adults around devices':
    'Manter regras consistentes entre os dois adultos sobre o uso de dispositivos',
  'Research age-appropriate content controls per device and platform':
    'Pesquisar controlos de conteúdo adequados à idade em cada dispositivo e plataforma',
  'Review weekly screen time reports and discuss with child':
    'Rever os relatórios semanais de tempo de ecrã e conversar com a criança',
  'Update controls as children age and needs change':
    'Atualizar os controlos à medida que as crianças crescem e as necessidades mudam',
  'Audit password strength and uniqueness quarterly':
    'Verificar trimestralmente a segurança e unicidade das palavras-passe',
  'Enable two-factor authentication on all financial accounts':
    'Ativar autenticação de dois fatores em todas as contas financeiras',
  'Maintain a shared household password manager for all accounts':
    'Manter um gestor de palavras-passe partilhado para todas as contas da casa',
  'Maintain emergency access to all household digital accounts':
    'Manter acesso de emergência a todas as contas digitais do agregado',
  'Manage account access as family circumstances change':
    'Gerir os acessos às contas quando as circunstâncias familiares mudam',
  'Update passwords immediately after any suspected breach':
    'Alterar imediatamente as palavras-passe após qualquer suspeita de violação',
  'Brief every babysitter and new caregiver before leaving them alone':
    'Informar todos os babysitters e novos cuidadores antes de os deixar sozinhos com as crianças',
  'Compile and maintain a comprehensive emergency contact list':
    'Compilar e manter uma lista completa de contactos de emergência',
  'Ensure children know their own home address from age 4':
    'Garantir que as crianças sabem a morada de casa a partir dos 4 anos',
  'Store in two formats: printed on fridge and digital in shared notes':
    'Guardar em dois formatos: impresso no frigorífico e digital em notas partilhadas',
  'Update the list within 30 days of any change in service providers':
    'Atualizar a lista até 30 dias após qualquer mudança de prestador de serviços',
  'Annual expiry audit of all emergency supplies':
    'Verificação anual das validades de todos os artigos de emergência',
  'Include critical medications in emergency kit with current expiry':
    'Incluir medicação crítica no kit de emergência, sempre dentro da validade',
  'Maintain a 72-hour household emergency supply':
    'Manter um kit de emergência para 72 horas em casa',
  'Maintain a waterproof grab-bag with essential documents':
    'Ter um saco impermeável pronto com os documentos essenciais',
  'Replenish emergency supplies immediately after any use':
    'Repor os artigos de emergência imediatamente após qualquer utilização',
  'Know how to administer CPR and the Heimlich manoeuvre':
    'Saber fazer reanimação cardiopulmonar (RCP) e a manobra de Heimlich',
  'Know the 999 vs. 111 vs. GP vs. A&E decision tree':
    'Saber decidir quando ligar o 112, ir às urgências ou ir ao médico de família',
  'Locate the first aid kit and audit contents quarterly':
    'Localizar a caixa de primeiros socorros e verificar o conteúdo trimestralmente',
  'Maintain a standard kit: plasters, gauze, bandages, gloves, antiseptic, eye wash, thermal blanket':
    'Manter um kit básico: pensos, compressas, ligaduras, luvas, antissético, soro fisiológico, manta térmica',
  'Maintain current paediatric first aid certification for at least one adult':
    'Pelo menos um adulto deve ter formação atualizada em primeiros socorros pediátricos',
  'Store kit in a location known by all adults and caregivers':
    'Guardar o kit num local conhecido por todos os adultos e cuidadores',
  'Agree and mark a family meeting point outside the home':
    'Combinar e marcar um ponto de encontro familiar fora de casa',
  'Assign emergency responsibilities to each adult':
    'Atribuir responsabilidades de emergência a cada adulto',
  'Both adults must demonstrate ability to operate all utility shut-offs':
    'Os dois adultos têm de saber operar todos os cortes gerais de água, gás e eletricidade',
  'Practice a fire drill annually with all children':
    'Praticar um simulacro de incêndio anualmente com todas as crianças',
  'Walk all exit routes with all adults and children':
    'Percorrer todas as saídas de emergência com todos os adultos e crianças',
  'Brief children on personal safety appropriate to age':
    'Instruir as crianças sobre segurança pessoal de forma adequada à idade',
  'Ensure adequate external lighting for security':
    'Garantir iluminação exterior adequada para segurança',
  'Manage key copies and access control': 'Gerir cópias de chaves e controlo de acessos',
  'Review and maintain home alarm or security system':
    'Rever e manter o alarme ou sistema de segurança da casa',
  'Test all door and window locks monthly':
    'Testar todas as fechaduras de portas e janelas mensalmente',
  'Have backup heating and cooking plan for extended outages':
    'Ter plano alternativo de aquecimento e cozinha para falhas prolongadas',
  'Know location of stopcock, electricity main switch, and gas shutoff':
    'Saber a localização da torneira de corte geral, quadro elétrico e válvula de gás',
  'Maintain phone power bank charged and accessible':
    'Manter a bateria externa do telemóvel carregada e acessível',
  'Maintain torch and battery supply in accessible locations':
    'Manter lanternas e pilhas em locais acessíveis',
  'Maintain awareness of flood risk and response plan':
    'Manter conhecimento do risco de inundação e plano de resposta',
  'Plan alternative school routes during weather disruption':
    'Planear rotas alternativas para a escola durante perturbações meteorológicas',
  'Prepare for extreme heat events': 'Preparar-se para eventos de calor extremo',
  'Prepare home for storm warnings': 'Preparar a casa para avisos de tempestade',
  'Ensure and enforce helmet use for every ride':
    'Garantir e exigir o uso de capacete em todos os passeios',
  "Maintain children's bicycles and scooters in safe condition":
    'Manter as bicicletas e trotinetas das crianças em bom estado',
  'Manage scooter safety and age-appropriate riding rules':
    'Gerir a segurança das trotinetas e regras de uso adequadas à idade',
  'Plan and practise safe cycling routes to school':
    'Planear e praticar percursos seguros de bicicleta até à escola',
  'Secure storage for bicycles and prevent theft':
    'Garantir arrumação segura das bicicletas e prevenir furtos',
  'Teach road safety and cycling proficiency age-appropriately':
    'Ensinar segurança rodoviária e competências de ciclismo de forma adequada à idade',
  'Coordinate carpool arrangements and rotations': 'Coordenar boleias partilhadas e rotações',
  'Ensure correct car seats installed for each journey':
    'Garantir as cadeirinhas corretas instaladas em cada viagem',
  'Maintain backup transport plan for breakdowns or disruption':
    'Manter plano de transporte alternativo para avarias ou imprevistos',
  "Manage children's behaviour and safety during journeys":
    'Gerir o comportamento e a segurança das crianças durante viagens',
  'Manage parking permits and school zone restrictions':
    'Gerir dísticos de estacionamento e restrições de zona escolar',
  'Manage public transport passes and top-ups':
    'Gerir passes de transporte público e carregamentos',
  'Plan optimal route accounting for traffic and weather':
    'Planear a melhor rota tendo em conta trânsito e meteorologia',
  'Budget for transport costs across all family members':
    'Orçamentar custos de transporte de todos os membros da família',
  'Maintain familiarity with backup transport routes':
    'Manter conhecimento de rotas de transporte alternativas',
  'Manage season tickets and travel card renewals':
    'Gerir passes sazonais e renovações de cartões de transporte',
  'Plan journeys with young children accounting for pushchair access':
    'Planear viagens com crianças pequenas tendo em conta o acesso de carrinho',
  'Teach children public transport skills age-appropriately':
    'Ensinar às crianças competências de transporte público de forma adequada à idade',
  'Manage jet lag and routine disruption for children after travel':
    'Gerir o jet lag e a alteração de rotina das crianças após viagens',
  'Pack travel entertainment and comfort items':
    'Preparar entretenimento e artigos de conforto para viagem',
  'Plan journey breaks and child-friendly stops for long trips':
    'Planear paragens e locais adequados a crianças em viagens longas',
  'Prepare travel document checklist and verify before departure':
    'Preparar checklist de documentos de viagem e verificar antes da partida',
  'Research and book airport transfers, car hire, or rail tickets early':
    'Pesquisar e reservar transfers, aluguer de carro ou bilhetes de comboio com antecedência',
  'Check fuel/charge level and plan refuelling around schedule':
    'Verificar nível de combustível/carga e planear abastecimento conforme a agenda',
  'Clean car windows and mirrors for visibility safety':
    'Limpar vidros e espelhos do carro para garantir visibilidade',
  'Clear vehicle of accumulated clutter weekly':
    'Arrumar e limpar a tralha acumulada no carro semanalmente',
  'Maintain in-car entertainment and comfort for children':
    'Manter entretenimento e conforto para crianças dentro do carro',
  'Restock vehicle emergency and convenience supplies':
    'Reabastecer material de emergência e conveniência do veículo',
  "Brief arriving parent on day's events and decisions needed":
    'Informar o(a) adulto(a) que chega sobre os eventos do dia e decisões pendentes',
  'Maintain central household noticeboard or digital board':
    'Manter quadro de avisos central da casa, físico ou digital',
  "Maintain master contact list for all children's friends' parents":
    'Manter lista de contactos atualizada dos pais dos amigos das crianças',
  'Manage school app notifications and class group chats':
    'Gerir notificações da app escolar e grupos de turma',
  'Process incoming post and school bag contents daily':
    'Verificar diariamente o correio e o conteúdo das mochilas escolares',
  'Respond to school communications within 24 hours':
    'Responder às comunicações da escola em 24 horas',
  'File and digitise all warranty and receipt documents':
    'Arquivar e digitalizar todos os documentos de garantia e recibos',
  'Maintain inventory of high-value household items with serial numbers':
    'Manter inventário de bens domésticos de valor elevado com números de série',
  'Maintain spare parts and consumables stock for key appliances':
    'Manter stock de peças e consumíveis dos eletrodomésticos principais',
  'Review contents insurance valuation annually':
    'Rever anualmente a avaliação do seguro de recheio',
  'Track appliance ages and anticipated replacement timelines':
    'Acompanhar a idade dos eletrodomésticos e prazos previstos de substituição',
  "Document children's medical history in one accessible location":
    'Documentar o historial médico das crianças num local acessível',
  'Document household operating procedures for backup carers':
    'Documentar os procedimentos da casa para cuidadores substitutos',
  'Keep running list of household improvements and repairs needed':
    'Manter lista atualizada de melhorias e reparações necessárias na casa',
  'Maintain appliance manuals and warranty documents':
    'Manter manuais de eletrodomésticos e documentos de garantia',
  'Record tradesperson contacts and service history':
    'Registar contactos de técnicos e histórico de serviços',
  'Maintain gift idea list throughout the year':
    'Manter lista de ideias para prendas ao longo do ano',
  'Maintain household chore rota visible to all family members':
    'Manter a escala de tarefas domésticas visível para todos',
  'Maintain running home improvement and repair list':
    'Manter lista atualizada de melhorias e reparações da casa',
  'Maintain running shopping list accessible to both adults':
    'Manter lista de compras atualizada e acessível a ambos os adultos',
  "Track children's clothing sizes and upcoming needs":
    'Acompanhar os tamanhos de roupa das crianças e necessidades futuras',
  'Track household consumables replacement cycles':
    'Acompanhar os ciclos de reposição de consumíveis domésticos',
  'Collect, open, and sort all incoming post daily':
    'Recolher, abrir e organizar todo o correio diariamente',
  'Manage junk mail reduction and unsubscribe from unwanted catalogues':
    'Reduzir o correio indesejado e cancelar catálogos não solicitados',
  'Process action-required mail within 48 hours': 'Tratar o correio que requer ação em 48 horas',
  'Process returns and manage refund tracking': 'Processar devoluções e acompanhar reembolsos',
  'Track incoming package deliveries and manage failed deliveries':
    'Acompanhar entregas de encomendas e gerir entregas falhadas',
  'Add recurring commitments and review annually':
    'Adicionar compromissos recorrentes e rever anualmente',
  'Add travel time to all off-site appointments':
    'Incluir tempo de deslocação em todos os compromissos fora de casa',
  'Colour-code entries by category and family member':
    'Usar código de cores por categoria e membro da família',
  'Resolve calendar conflicts within 24 hours': 'Resolver conflitos de agenda em 24 horas',
  'Sync work calendars with household shared calendar':
    'Sincronizar calendários de trabalho com o calendário partilhado da família',
  'Update shared calendar with all new commitments immediately':
    'Atualizar o calendário partilhado com todos os novos compromissos de imediato',
  'Assign age-appropriate chores for the week to each child':
    'Atribuir tarefas semanais adequadas à idade de cada criança',
  'Confirm external caregiver schedules for the week':
    'Confirmar os horários dos cuidadores externos para a semana',
  "Identify and communicate the week's critical deadlines":
    'Identificar e comunicar os prazos críticos da semana',
  "Identify the week's highest-stress day and plan accordingly":
    'Identificar o dia mais exigente da semana e planear em conformidade',
  'Prepare and share weekly schedule summary with all family members':
    'Preparar e partilhar o resumo do horário semanal com toda a família',
  'Review meal plan with all family members for the week':
    'Rever o plano de refeições da semana com todos',
  'Book and attend haircuts on regular schedule': 'Marcar e ir ao cabeleireiro com regularidade',
  'Maintain and replace personal clothing as needed':
    'Manter e substituir roupa pessoal conforme necessário',
  'Maintain work wardrobe appropriate for professional role':
    'Manter guarda-roupa de trabalho adequado à função profissional',
  'Manage personal toiletries and products inventory':
    'Gerir o stock de produtos de higiene e cuidados pessoais',
  'Schedule dentist and optician appointments for self':
    'Marcar consultas de dentista e oftalmologia para si próprio(a)',
  'Communicate own needs clearly to partner and family':
    'Comunicar as próprias necessidades de forma clara ao(à) parceiro(a) e à família',
  'Engage in at least one activity purely for personal enjoyment':
    'Praticar pelo menos uma atividade puramente por prazer pessoal',
  'Maintain at least one friendship actively': 'Manter pelo menos uma amizade de forma ativa',
  'Monitor own stress levels and burnout indicators':
    'Monitorizar os próprios níveis de stress e sinais de esgotamento',
  'Protect at least 2 hours of personal hobby or leisure time per week':
    'Reservar pelo menos 2 horas por semana para passatempos ou lazer pessoal',
  'Protect phone-free time during family interactions':
    'Proteger momentos sem telemóvel durante interações em família',
  'Build new friendships through shared parenting contexts':
    'Construir novas amizades através de contextos de parentalidade partilhados',
  'Maintain friendships that predate parenthood': 'Manter amizades anteriores à parentalidade',
  'Recognise social isolation and take action before it deepens':
    'Reconhecer o isolamento social e agir antes que se agrave',
  'Say no to social obligations that deplete rather than restore':
    'Dizer não a compromissos sociais que esgotam em vez de restaurar',
  'Schedule social activities independently from partner':
    'Agendar atividades sociais independentes do/a parceiro/a',
  'Audit wardrobe seasonally and identify gaps':
    'Rever o guarda-roupa a cada estação e identificar lacunas',
  'Budget for own clothing as a legitimate household expense':
    'Orçamentar roupa própria como despesa legítima do agregado',
  'Maintain capsule wardrobe for work and social occasions':
    'Manter guarda-roupa cápsula para trabalho e ocasiões sociais',
  'Rotate seasonal clothing and store off-season items properly':
    'Trocar roupa sazonal e arrumar peças fora de época adequadamente',
  'Evaluate flexible working arrangements periodically':
    'Avaliar periodicamente modalidades de trabalho flexível',
  'Maintain professional skills and training currency':
    'Manter competências profissionais e formação atualizadas',
  'Maintain updated CV and professional profile': 'Manter o CV e perfil profissional atualizados',
  'Manage work-life boundary setting proactively':
    'Gerir proativamente os limites entre vida profissional e pessoal',
  'Network and maintain professional relationships':
    'Fazer networking e manter relações profissionais',
  'Review career trajectory and satisfaction quarterly':
    'Rever trajetória e satisfação profissional trimestralmente',
  'Audit app screen time report weekly and set personal limits':
    'Rever o relatório de tempo de ecrã semanalmente e definir limites pessoais',
  'Establish technology-free spaces in the home': 'Estabelecer zonas livres de tecnologia em casa',
  'Limit news and social media consumption to defined windows':
    'Limitar o consumo de notícias e redes sociais a horários definidos',
  'Manage notification settings to reduce interruptions':
    'Gerir as definições de notificações para reduzir interrupções',
  'Model the digital behaviour you expect from children':
    'Dar o exemplo do comportamento digital que se espera das crianças',
  'Unsubscribe from unnecessary email lists regularly':
    'Cancelar regularmente a subscrição de listas de email desnecessárias',
  'Maintain individual savings independent of joint accounts':
    'Manter poupanças individuais independentes das contas conjuntas',
  'Review and update personal insurance cover': 'Rever e atualizar os seguros pessoais',
  'Review personal pension contributions and projections':
    'Rever as contribuições e projeções da reforma pessoal',
  'Track career earnings trajectory and negotiate pay appropriately':
    'Acompanhar a evolução salarial e negociar o ordenado adequadamente',
  "Arrange childcare coverage to enable partner's personal time":
    'Organizar quem fica com as crianças para o parceiro ter tempo pessoal',
  'Identify and name one activity that is purely for personal fulfilment':
    'Identificar uma atividade que seja exclusivamente para realização pessoal',
  'Protect personal time from guilt, interruption, and erosion':
    'Proteger o tempo pessoal da culpa, interrupções e desgaste',
  'Review whether personal time is actually happening each month':
    'Verificar mensalmente se o tempo pessoal está a ser cumprido',
  'Schedule personal time in the shared calendar as non-negotiable':
    'Marcar o tempo pessoal no calendário partilhado como inegociável',
  'Coordinate childcare during adult social events':
    'Coordenar quem fica com as crianças durante eventos sociais de adultos',
  'Manage alcohol and non-alcoholic options for guests':
    'Gerir as opções de bebidas alcoólicas e não alcoólicas para convidados',
  'Manage whole-house presentation before guests arrive':
    'Preparar toda a casa antes da chegada dos convidados',
  'Plan activities or conversation beyond just eating together':
    'Planear atividades ou temas de conversa para além da refeição',
  'Plan and prepare meals for dinner guests': 'Planear e preparar refeições para convidados',
  'Send thank-you messages and reciprocate invitations':
    'Enviar mensagens de agradecimento e retribuir convites',
  'Create magical moments for milestone events': 'Criar momentos mágicos para ocasiões especiais',
  'Manage the Santa/Tooth Fairy truth transition age-appropriately':
    'Gerir a revelação da verdade sobre o Pai Natal/Fada dos Dentes de forma adequada à idade',
  'Photograph and document magic moments for future memories':
    'Fotografar e registar momentos mágicos para futuras recordações',
  'Plan and execute Tooth Fairy, Santa Claus, and Easter Bunny rituals':
    'Planear e executar os rituais da Fada dos Dentes, Pai Natal e Coelhinho da Páscoa',
  'Prepare advent calendars and countdown activities':
    'Preparar calendários do Advento e atividades de contagem decrescente',
  'Source, hide, and wrap gifts without children discovering':
    'Comprar, esconder e embrulhar prendas sem que as crianças descubram',
  'Clean and prepare venue before and after party':
    'Limpar e preparar o espaço antes e depois da festa',
  'Manage dietary requirements of all attending children':
    'Gerir as necessidades alimentares de todas as crianças convidadas',
  'Manage post-party gift acknowledgement':
    'Gerir os agradecimentos pelas prendas recebidas após a festa',
  'Plan party concept, budget, and guest list 6 weeks ahead':
    'Planear o tema, orçamento e lista de convidados da festa com 6 semanas de antecedência',
  'Prepare party bags and thank-you notes':
    'Preparar saquinhos de lembranças e cartões de agradecimento',
  'Purchase and wrap birthday gifts': 'Comprar e embrulhar prendas de aniversário',
  'Research and book venue or entertainment early':
    'Pesquisar e reservar espaço ou animação com antecedência',
  'Send invitations and track RSVPs': 'Enviar convites e acompanhar as confirmações de presença',
  'Coordinate with extended family on visiting schedule':
    'Coordenar com a família alargada o calendário de visitas',
  'Decorate home appropriately for the season': 'Decorar a casa de acordo com a época festiva',
  "Manage children's excitement and behaviour through holiday season":
    'Gerir a excitação e o comportamento das crianças durante a época festiva',
  'Manage post-holiday cleanup and decoration storage':
    'Gerir a arrumação pós-festas e a guarda das decorações',
  'Plan and budget gift purchasing across all recipients':
    'Planear e orçamentar a compra de prendas para todos os destinatários',
  'Plan holiday meal logistics: menu, shopping, preparation timeline':
    'Planear a logística da refeição festiva: ementa, compras e cronograma de preparação',
  'Purchase and wrap all gifts before the final week':
    'Comprar e embrulhar todas as prendas antes da última semana',
  'Write and send holiday cards or family updates':
    'Escrever e enviar postais de festas ou novidades da família',
  'Bake or prepare items for school fundraisers':
    'Fazer bolos ou preparar artigos para angariações de fundos da escola',
  'Donate to and participate in school charity events':
    'Contribuir e participar em eventos solidários da escola',
  'Manage class gift collections for teachers':
    'Gerir as recolhas de dinheiro para prendas dos professores',
  'Prepare costumes for themed school days': 'Preparar disfarces para dias temáticos na escola',
  'Prepare harvest festival, food bank, or charity donations':
    'Preparar donativos para recolhas alimentares ou campanhas solidárias',
  'Check and replace draught excluders and window seals':
    'Verificar e substituir vedantes de portas e janelas',
  'Clear gardens of summer equipment and prepare for wet season':
    'Retirar do jardim o equipamento de verão e preparar para a época de chuvas',
  'Deep clean gutters and check roof drainage':
    'Limpar a fundo as caleiras e verificar a drenagem do telhado',
  'Ensure all outdoor lighting works before darker evenings':
    'Garantir que toda a iluminação exterior funciona antes dos dias mais curtos',
  'Stock up on cold and flu remedies before illness season':
    'Reabastecer medicamentos para constipações e gripes antes do inverno',
  'Label every item of clothing, equipment, and stationery':
    'Etiquetar cada peça de roupa, equipamento e material escolar',
  "Manage child's anxiety about new class, teacher, or school year":
    'Gerir a ansiedade da criança quanto à nova turma, professor ou ano letivo',
  "Meet new teachers and understand new year's expectations":
    'Conhecer os novos professores e compreender as expectativas do novo ano',
  'Purchase all required school supplies from the school list':
    'Comprar todo o material escolar da lista fornecida pela escola',
  'Re-establish school-year sleep routine 2 weeks before term starts':
    'Restabelecer a rotina de sono do período escolar 2 semanas antes do início das aulas',
  'Register for new academic year extracurricular activities':
    'Inscrever nas atividades extracurriculares do novo ano letivo',
  'Review and update school emergency contacts, medical forms, and permissions':
    'Rever e atualizar os contactos de emergência, fichas médicas e autorizações escolares',
  'Try on all uniform items and replace outgrown pieces before term':
    'Experimentar todas as peças da farda e substituir as que já não servem antes das aulas',
  "Adjust children's bedtime routine gradually before clock change":
    'Ajustar gradualmente a rotina de deitar das crianças antes da mudança de hora',
  'Adjust commute and outdoor activity timing for daylight changes':
    'Ajustar os horários das deslocações e atividades ao ar livre à mudança de luz',
  'Update all non-automatic clocks and timers':
    'Acertar todos os relógios e temporizadores não automáticos',
  'Assess winter damage to exterior: fences, paths, render, roof':
    'Avaliar danos do inverno no exterior: vedações, caminhos, reboco e telhado',
  'Open windows and air the house after winter closure':
    'Abrir as janelas e arejar a casa após o inverno',
  'Plan and begin garden planting schedule':
    'Planear e iniciar o calendário de plantação do jardim',
  'Reset household cleaning schedule for longer daylight hours':
    'Reorganizar o plano de limpeza da casa para aproveitar os dias mais longos',
  'Service lawnmower and garden equipment before growing season':
    'Fazer a manutenção do corta-relva e equipamento de jardim antes da primavera',
  'Manage increased pest activity during warm months':
    'Gerir o aumento de pragas durante os meses quentes',
  'Plan outdoor water safety measures for children':
    'Planear medidas de segurança aquática ao ar livre para as crianças',
  'Prepare garden and outdoor areas for family use':
    'Preparar o jardim e as áreas exteriores para uso da família',
  'Service air conditioning or fans before heatwave season':
    'Fazer a manutenção do ar condicionado ou ventoinhas antes da época de calor',
  'Stock sun protection and insect repellent': 'Abastecer protetor solar e repelente de insetos',
  'Check and maintain chimney and fireplace if used':
    'Verificar e fazer a manutenção da chaminé e lareira, se utilizadas',
  "Ensure adequate heating and draft-proofing in children's bedrooms":
    'Garantir aquecimento adequado e isolamento contra correntes de ar nos quartos das crianças',
  'Insulate pipes and protect outdoor taps from freezing':
    'Isolar canos e proteger torneiras exteriores da geada',
  'Service boiler and bleed radiators before heating season':
    'Fazer a manutenção da caldeira e purgar os radiadores antes do inverno',
  'Stock winter supplies: salt, de-icer, warm layers':
    'Reabastecer provisões de inverno: sal, descongelante e roupa quente',
  'Book babysitters well in advance for key dates':
    'Reservar babysitters com bastante antecedência para datas importantes',
  'Debrief babysitter on return and note any issues':
    'Conversar com a babysitter ao chegar a casa e anotar qualquer ocorrência',
  'Pay fairly and on time to retain good sitters':
    'Pagar de forma justa e pontual para manter boas babysitters',
  'Prepare comprehensive briefing notes for babysitters':
    'Preparar instruções completas para as babysitters',
  'Recruit and vet regular babysitters':
    'Recrutar e verificar referências de babysitters regulares',
  "Attend nursery parents' evenings and development reviews":
    'Comparecer nas reuniões de pais e avaliações de desenvolvimento da creche',
  'Maintain daily communication with childcare providers':
    'Manter comunicação diária com os cuidadores das crianças',
  'Manage transition between childcare settings':
    'Gerir a transição entre diferentes contextos de cuidados infantis',
  'Provide required items: nappies, wipes, spare clothes, sunscreen':
    'Fornecer os artigos necessários: fraldas, toalhitas, roupa suplente e protetor solar',
  'Track and pay nursery fees on time': 'Acompanhar e pagar as mensalidades da creche a tempo',
  'Maintain relationship and address issues promptly':
    'Manter a relação e resolver problemas prontamente',
  'Manage payment, holiday cover, and tax obligations':
    'Gerir pagamentos, cobertura durante férias e obrigações fiscais',
  'Provide clear written instructions and expectations':
    'Fornecer instruções e expectativas escritas de forma clara',
  'Recruit, interview, and onboard household help':
    'Recrutar, entrevistar e integrar ajuda doméstica',
  'Check qualifications, insurance, and registration before hiring':
    'Verificar qualificações, seguros e registos antes de contratar',
  'Get multiple quotes for non-emergency work':
    'Pedir vários orçamentos para trabalhos não urgentes',
  'Maintain records of all work done with dates and guarantees':
    'Manter registos de todos os trabalhos realizados com datas e garantias',
  'Maintain vetted list of reliable tradespeople':
    'Manter uma lista verificada de profissionais de confiança',
  'Review online and word-of-mouth before engaging new tradespeople':
    'Consultar avaliações online e referências antes de contratar novos profissionais',
  'Supervise work quality and address issues before final payment':
    'Supervisionar a qualidade do trabalho e resolver problemas antes do pagamento final',
  'Facilitate home practice between sessions': 'Facilitar a prática em casa entre sessões',
  'Monitor progress and value for money': 'Acompanhar o progresso e a relação qualidade-preço',
  'Research, select, and onboard tutors or specialists':
    'Pesquisar, selecionar e integrar explicadores ou especialistas',
  'Schedule sessions and manage cancellations': 'Agendar sessões e gerir cancelamentos',
  'Compare tariffs and switch supplier when contract ends':
    'Comparar tarifas e mudar de fornecedor quando o contrato terminar',
  'Keep records of all contracts, tariff details, and switch dates':
    'Manter registos de todos os contratos, detalhes de tarifas e datas de mudança',
  'Manage supplier complaints and escalation process':
    'Gerir reclamações a fornecedores e processos de escalamento',
  'Monitor bills for errors and unexpected charges':
    'Verificar as faturas para detetar erros e cobranças inesperadas',
  'Register for Priority Services if anyone in household is eligible':
    'Registar-se nos Serviços Prioritários se alguém no agregado for elegível',
  'Submit energy and water meter readings on schedule':
    'Enviar as leituras dos contadores de energia e água dentro dos prazos',
  'Consider solar panels, heat pumps, or EV as household investment':
    'Considerar painéis solares, bombas de calor ou veículo elétrico como investimento doméstico',
  'Maintain draught-proofing and insulation effectiveness':
    'Manter a eficácia do isolamento térmico e vedação contra correntes de ar',
  'Monitor energy consumption via smart meter':
    'Monitorizar o consumo de energia através do contador inteligente',
  'Optimise heating schedule for occupancy patterns':
    'Otimizar o horário do aquecimento conforme a ocupação da casa',
  'Research and apply for government energy efficiency grants':
    'Pesquisar e candidatar-se a subsídios governamentais de eficiência energética',
  'Review energy tariff and switch provider if beneficial':
    'Rever a tarifa de energia e mudar de fornecedor se for vantajoso',
  'Switch off standby appliances and phantom loads':
    'Desligar aparelhos em standby e consumos fantasma',
  'Compost food waste where facilities exist':
    'Compostar resíduos alimentares onde existam condições para tal',
  'Dispose of hazardous waste correctly: batteries, paint, chemicals':
    'Eliminar resíduos perigosos corretamente: pilhas, tintas e produtos químicos',
  'Manage nappy waste impact if using disposables':
    'Gerir o impacto dos resíduos de fraldas descartáveis',
  'Manage textile and electronic waste disposal responsibly':
    'Gerir o descarte de resíduos têxteis e eletrónicos de forma responsável',
  'Reduce single-use plastic in household purchasing':
    'Reduzir o plástico descartável nas compras domésticas',
  'Sort recycling correctly according to local authority rules':
    'Separar a reciclagem corretamente de acordo com as regras do município',
  'Choose reusable alternatives for common disposables':
    'Escolher alternativas reutilizáveis para descartáveis comuns',
  'Prioritise quality and repairability over disposable purchases':
    'Priorizar qualidade e possibilidade de reparação em vez de compras descartáveis',
  "Sell or donate outgrown children's items promptly":
    'Vender ou doar prontamente artigos de criança que já não servem',
  'Support local businesses and reduce delivery carbon footprint':
    'Apoiar comércio local e reduzir a pegada de carbono das entregas',
  "Use second-hand marketplaces for children's items":
    'Utilizar mercados de segunda mão para artigos de criança',
  'Fix dripping taps and running toilets promptly':
    'Reparar torneiras a pingar e autoclismos a correr sem demora',
  'Install and maintain water-saving devices': 'Instalar e manter dispositivos de poupança de água',
  'Monitor water meter for unusual consumption indicating leaks':
    'Monitorizar o contador de água para detetar consumos anormais que indiquem fugas',
  'Submit meter readings regularly to avoid estimated bills':
    'Enviar leituras do contador regularmente para evitar faturas estimadas',
  'Use rainwater collection for garden watering':
    'Utilizar recolha de água da chuva para regar o jardim',
  'Arrange childcare and pet care for moving day':
    'Organizar quem fica com as crianças e os animais no dia da mudança',
  'Complete utility meter readings at both properties':
    'Registar as leituras dos contadores em ambas as propriedades',
  'Conduct final check of old property: every room, cupboard, loft, garden':
    'Fazer uma verificação final da casa antiga: cada divisão, armário, sótão e jardim',
  'Pack essentials box for first night in new home':
    'Preparar uma caixa com essenciais para a primeira noite na casa nova',
  'Supervise loading priorities and room labelling':
    'Supervisionar as prioridades de carga e a etiquetagem por divisão',
  'Childproof new home before children explore unsupervised':
    'Colocar proteções de segurança na casa nova antes de as crianças explorarem sozinhas',
  'Establish new household routines within the first week':
    'Estabelecer novas rotinas domésticas na primeira semana',
  'Introduce yourselves to immediate neighbours': 'Apresentarem-se aos vizinhos mais próximos',
  'Register with new GP, dentist, and optician immediately':
    'Registar-se imediatamente num novo médico de família, dentista e oculista',
  'Set up utilities, broadband, and council tax at new address':
    'Ativar serviços de água, luz, gás, internet e imposto municipal na nova morada',
  'Update address on all accounts, subscriptions, and official documents':
    'Atualizar a morada em todas as contas, subscrições e documentos oficiais',
  'Begin school application process for new area immediately':
    'Iniciar imediatamente o processo de candidatura escolar na nova zona',
  'Create master timeline of all move-related deadlines':
    'Criar um cronograma geral com todos os prazos relacionados com a mudança',
  'Declutter systematically room by room before packing':
    'Desarrumar e organizar sistematicamente divisão a divisão antes de embalar',
  'Obtain and compare removal company quotes':
    'Obter e comparar orçamentos de empresas de mudanças',
  'Prepare children emotionally for the move': 'Preparar as crianças emocionalmente para a mudança',
  'Research neighbourhoods: schools, transport, amenities, safety':
    'Pesquisar bairros: escolas, transportes, serviços e segurança',
  'Budget for reduced income during leave period':
    'Orçamentar para a redução de rendimento durante o período de licença',
  'Manage emotional transition of returning to work':
    'Gerir a transição emocional do regresso ao trabalho',
  'Negotiate flexible return-to-work arrangements with employer':
    'Negociar condições flexíveis de regresso ao trabalho com a entidade patronal',
  'Plan return-to-work timeline and childcare arrangements':
    'Planear o cronograma de regresso ao trabalho e a organização dos cuidados infantis',
  'Understand and claim full statutory maternity and paternity leave entitlements':
    'Compreender e usufruir de todos os direitos legais de licença de maternidade e paternidade',
  'Install car seat correctly before due date':
    'Instalar corretamente a cadeirinha do carro antes da data prevista do parto',
  'Pack hospital bag 4 weeks before due date':
    'Preparar a mala da maternidade 4 semanas antes da data prevista',
  'Research and purchase essential newborn equipment':
    'Pesquisar e comprar o equipamento essencial para o recém-nascido',
  'Set up safe sleeping environment following current guidelines':
    'Preparar um ambiente de sono seguro seguindo as diretrizes atuais',
  'Stock household supplies for first 2 weeks postpartum':
    'Abastecer a casa com provisões para as primeiras 2 semanas pós-parto',
  'Wash and prepare all newborn clothing and bedding':
    'Lavar e preparar toda a roupa e cama do recém-nascido',
  'Apply for child benefit and update tax credits':
    'Requerer o abono de família e atualizar os benefícios fiscais',
  'Attend postnatal health visitor checks for baby':
    'Comparecer às consultas pós-natais de vigilância do bebé',
  'Establish feeding routine: breast, bottle, or combination':
    'Estabelecer a rotina de alimentação: peito, biberão ou mista',
  'Manage visitor expectations and protect recovery time':
    'Gerir as expectativas das visitas e proteger o tempo de recuperação',
  'Monitor for postnatal depression and anxiety symptoms':
    'Estar atento a sintomas de depressão e ansiedade pós-parto',
  'Prioritise physical recovery: rest, nutrition, hydration':
    'Priorizar a recuperação física: descanso, alimentação e hidratação',
  'Rebalance household responsibilities during the newborn period':
    'Reequilibrar as responsabilidades domésticas durante o período de recém-nascido',
  'Register birth within 42 days': 'Registar o nascimento dentro de 42 dias',
  'Attend all scheduled midwife and scan appointments':
    'Comparecer a todas as consultas e ecografias agendadas',
  'Attend antenatal classes or online equivalent':
    'Frequentar aulas de preparação para o parto ou equivalente online',
  "Manage existing children's care around pregnancy fatigue and appointments":
    'Gerir os cuidados dos outros filhos conciliando com o cansaço e consultas da gravidez',
  'Manage pregnancy nutrition, supplements, and dietary restrictions':
    'Gerir a nutrição, suplementos e restrições alimentares da gravidez',
  'Monitor and report warning signs promptly':
    'Monitorizar e reportar sinais de alerta prontamente',
  'Research and write birth preferences document': 'Pesquisar e redigir o plano de parto',
  'Book local staycation accommodation for school holiday breaks':
    'Reservar alojamento local para as férias escolares',
  'Check opening hours, booking requirements, and costs before departure':
    'Verificar horários, requisitos de reserva e custos antes de sair',
  'Manage energy levels and nap logistics on day trips':
    'Gerir os níveis de energia e a logística das sestas nos passeios de um dia',
  'Pack a standard day trip bag kept ready to go':
    'Preparar um saco padrão para passeios sempre pronto a sair',
  'Plan meals and snacks to avoid expensive venue food':
    'Planear refeições e lanches para evitar comida cara nos locais',
  'Research local family-friendly destinations and maintain an ideas list':
    'Pesquisar destinos locais adequados para famílias e manter uma lista de ideias',
  'Maintain basic routines for children despite holiday flexibility':
    'Manter rotinas básicas das crianças apesar da flexibilidade das férias',
  'Manage holiday budget and track spending daily':
    'Gerir o orçamento de férias e acompanhar os gastos diariamente',
  'Manage sun exposure, hydration, and food safety throughout':
    'Gerir a exposição solar, hidratação e segurança alimentar durante toda a viagem',
  'Supervise water safety at pools, beaches, and water parks':
    'Supervisionar a segurança na água em piscinas, praias e parques aquáticos',
  'Book flights, accommodation, and transfers within budget':
    'Reservar voos, alojamento e transfers dentro do orçamento',
  'Compare accommodation options: hotel vs. villa vs. apartment':
    'Comparar opções de alojamento: hotel vs. moradia vs. apartamento',
  'Purchase or verify travel insurance covers all family members':
    'Contratar ou verificar que o seguro de viagem cobre todos os membros da família',
  'Research destination health requirements: vaccines, medication, water safety':
    'Pesquisar requisitos de saúde do destino: vacinas, medicação e segurança da água',
  "Research family-friendly destinations matching children's ages":
    'Pesquisar destinos adequados para famílias de acordo com as idades das crianças',
  'Process holiday photos and share key memories':
    'Organizar as fotos das férias e partilhar as melhores recordações',
  'Re-establish school and work routines immediately':
    'Restabelecer imediatamente as rotinas de escola e trabalho',
  'Review travel insurance for any claims needed':
    'Rever o seguro de viagem para eventuais pedidos de reembolso',
  'Unpack, wash, and reset household within 24 hours':
    'Desfazer as malas, lavar a roupa e repor a casa em 24 horas',
  'Arrange home security during absence: mail, lights, plants':
    'Organizar a segurança da casa durante a ausência: correio, luzes e plantas',
  'Arrange pet care for duration of absence':
    'Organizar os cuidados dos animais durante a ausência',
  'Confirm all bookings 48 hours before departure':
    'Confirmar todas as reservas 48 horas antes da partida',
  'Create comprehensive packing list by family member':
    'Criar uma lista de bagagem completa por membro da família',
  'Prepare medication kit for travel: prescription and over-the-counter':
    'Preparar um kit de medicamentos para a viagem: receita médica e venda livre',
  'Prepare travel entertainment and snacks for children':
    'Preparar entretenimento e lanches para as crianças durante a viagem',
  'Arrange financing: savings, remortgage, or home improvement loan':
    'Organizar o financiamento: poupanças, renegociação do crédito habitação ou empréstimo para obras',
  'Create detailed budget with 15-20% contingency':
    'Criar um orçamento detalhado com 15-20% de margem para imprevistos',
  'Obtain building regulations completion certificate':
    'Obter o certificado de conclusão de acordo com as normas de construção',
  'Research and compare material costs independently':
    'Pesquisar e comparar custos de materiais de forma independente',
  'Track all expenditure against budget weekly':
    'Acompanhar semanalmente todas as despesas face ao orçamento',
  'Update home insurance to cover increased property value':
    'Atualizar o seguro da casa para cobrir o aumento do valor do imóvel',
  'Agree and sign detailed written contract before work starts':
    'Acordar e assinar contrato escrito detalhado antes do início das obras',
  'Conduct regular quality inspections during the build':
    'Realizar inspeções regulares de qualidade durante a obra',
  'Establish payment schedule linked to completion milestones':
    'Estabelecer um plano de pagamentos ligado a marcos de conclusão da obra',
  'Maintain daily or weekly communication with contractor':
    'Manter comunicação diária ou semanal com o empreiteiro',
  'Manage scope creep and variation requests formally':
    'Gerir formalmente alterações ao âmbito e pedidos de variação',
  'Obtain minimum 3 detailed written quotes with itemised costs':
    'Obter no mínimo 3 orçamentos escritos detalhados com custos discriminados',
  'Verify contractor credentials, insurance, and references':
    'Verificar credenciais, seguros e referências do empreiteiro',
  'Maintain access to essential facilities: toilet, running water, heating':
    'Manter acesso a instalações essenciais: casa de banho, água corrente e aquecimento',
  'Manage dust, noise, and disruption impact on sleep and routine':
    'Gerir o impacto do pó, barulho e perturbações no sono e na rotina',
  'Manage relationship stress caused by renovation decisions and disruption':
    'Gerir o stress relacional causado pelas decisões e perturbações das obras',
  'Protect children from construction hazards daily':
    'Proteger diariamente as crianças dos perigos da obra',
  'Protect furniture, belongings, and flooring from damage':
    'Proteger móveis, pertences e pavimentos contra danos',
  'Set up temporary kitchen if main kitchen is affected':
    'Montar uma cozinha provisória se a principal for afetada',
  'Assess whether planning permission or building regulations approval is needed':
    'Avaliar se é necessário licenciamento ou aprovação de regulamentos de construção',
  'Commission architectural drawings or plans if needed':
    'Encomendar desenhos ou projetos arquitetónicos, se necessário',
  'Consider impact on family daily life during works':
    'Considerar o impacto das obras no dia a dia da família',
  'Define project scope with clear written requirements':
    'Definir o âmbito do projeto com requisitos escritos e claros',
  'Design with child safety integrated from the start':
    'Projetar com segurança infantil integrada desde o início',
  'Research and compile design inspiration and references':
    'Pesquisar e reunir inspiração e referências de design',
  'Submit planning application with sufficient lead time':
    'Submeter o pedido de licenciamento com antecedência suficiente',
  'Conduct systematic snagging inspection room by room':
    'Fazer uma inspeção sistemática de defeitos, divisão a divisão',
  'Deep clean entire property post-construction':
    'Fazer limpeza profunda de toda a propriedade após a obra',
  'Document snags with photos and written list for contractor':
    'Documentar defeitos com fotografias e lista escrita para o empreiteiro',
  'File all documentation for future property sale':
    'Arquivar toda a documentação para futura venda do imóvel',
  'Obtain all warranties, certificates, and guarantees':
    'Obter todas as garantias, certificados e termos de garantia',
  'Review the project: lessons learned for future works':
    'Rever o projeto: lições aprendidas para obras futuras',
  'Commission survey: choose appropriate level for property age':
    'Encomendar vistoria: escolher o nível adequado à idade do imóvel',
  'Complete mortgage application with full documentation':
    'Completar o pedido de crédito habitação com toda a documentação',
  'Instruct solicitor immediately upon offer acceptance':
    'Contactar o solicitador imediatamente após aceitação da proposta',
  'Monitor the chain status weekly and manage risks':
    'Monitorizar semanalmente o estado da cadeia de compra e gerir riscos',
  'Research comparable sale prices before making an offer':
    'Pesquisar preços de venda comparáveis antes de fazer uma proposta',
  'Review and respond to solicitor enquiries promptly':
    'Rever e responder prontamente aos pedidos do solicitador',
  'Understand and budget for all purchase costs beyond price':
    'Compreender e orçamentar todos os custos de compra além do preço',
  'Check planning applications for the area and neighbouring properties':
    'Verificar pedidos de licenciamento na zona e propriedades vizinhas',
  'Define non-negotiable property requirements as a family':
    'Definir em família os requisitos inegociáveis do imóvel',
  'Obtain mortgage agreement in principle before viewing':
    'Obter pré-aprovação de crédito habitação antes das visitas',
  'Research areas: schools, transport, crime, flooding, development plans':
    'Pesquisar zonas: escolas, transportes, criminalidade, inundações, planos urbanísticos',
  'View properties systematically and score against criteria':
    'Visitar imóveis sistematicamente e pontuar segundo os critérios',
  'Visit preferred area at different times of day and week':
    'Visitar a zona preferida em diferentes horas do dia e da semana',
  'Arrange buildings insurance from exchange date':
    'Contratar seguro do edifício a partir da data de troca de contratos',
  'Coordinate completion day logistics across the chain':
    'Coordenar a logística do dia de conclusão ao longo da cadeia',
  'Manage emotional impact of moving on children':
    'Gerir o impacto emocional da mudança nas crianças',
  'Set up Royal Mail redirection for minimum 6 months':
    'Configurar reencaminhamento de correspondência por pelo menos 6 meses',
  'Transfer deposit funds to solicitor account on time':
    'Transferir o sinal para a conta do solicitador atempadamente',
  'Verify all contract details before exchange':
    'Verificar todos os detalhes do contrato antes da troca',
  'Complete minor repairs and cosmetic improvements':
    'Concluir pequenas reparações e melhorias estéticas',
  'Declutter and depersonalise the property for viewings':
    'Desarrumar e despersonalizar o imóvel para as visitas',
  'Maintain EPC and prepare all legal documentation':
    'Manter o certificado energético e preparar toda a documentação legal',
  'Manage viewings around family life with children and pets':
    'Gerir as visitas conciliando com a vida familiar, crianças e animais',
  'Prepare property for professional photography': 'Preparar o imóvel para fotografia profissional',
  'Select estate agent: compare fees, marketing, and track record':
    'Escolher agência imobiliária: comparar comissões, marketing e historial',
  'Discuss student loans and their long-term implications':
    'Discutir empréstimos estudantis e as suas implicações a longo prazo',
  'Explain Buy Now Pay Later risks and predatory lending':
    'Explicar os riscos do "compre agora, pague depois" e crédito predatório',
  'Explain how debt and interest work using real examples':
    'Explicar como funcionam dívidas e juros com exemplos reais',
  'Introduce the concept of credit scores and their life impact':
    'Introduzir o conceito de scoring de crédito e o seu impacto na vida',
  'Model financial transparency as a family where age-appropriate':
    'Dar o exemplo de transparência financeira em família, quando adequado à idade',
  'Teach the difference between good debt and bad debt':
    'Ensinar a diferença entre dívida boa e dívida má',
  "Monitor children's transactions and discuss spending patterns":
    'Monitorizar as transações dos filhos e discutir padrões de gasto',
  'Prepare teenagers for first current account and debit card':
    'Preparar os adolescentes para a primeira conta à ordem e cartão de débito',
  "Set up age-appropriate children's banking app (age 8+)":
    'Configurar uma app bancária infantil adequada à idade (a partir dos 8 anos)',
  'Teach online purchasing safety and scam awareness':
    'Ensinar segurança em compras online e como identificar burlas',
  'Transition from cash to digital payment understanding':
    'Fazer a transição da compreensão do dinheiro físico para os pagamentos digitais',
  'Establish age-appropriate pocket money system':
    'Estabelecer um sistema de mesada adequado à idade',
  'Offer additional earning opportunities beyond base pocket money':
    'Oferecer oportunidades de ganho extra além da mesada base',
  'Pay consistently on the same day every week':
    'Pagar consistentemente no mesmo dia todas as semanas',
  'Review and increase pocket money annually with age-appropriate explanation':
    'Rever e aumentar a mesada anualmente com explicação adequada à idade',
  'Set clear rules: what pocket money covers and what parents still pay for':
    'Definir regras claras: o que a mesada cobre e o que os pais continuam a pagar',
  'Celebrate savings milestones and completed goals':
    'Celebrar marcos de poupança e objetivos alcançados',
  'Help children set and track savings goals':
    'Ajudar os filhos a definir e acompanhar objetivos de poupança',
  "Match children's savings contributions as incentive":
    'Igualar as contribuições de poupança dos filhos como incentivo',
  "Open children's savings account and explain how it works":
    'Abrir conta poupança para os filhos e explicar como funciona',
  'Teach the save-spend-give framework': 'Ensinar o método poupar-gastar-dar',
  'Discuss wants vs. needs in everyday situations':
    'Discutir desejos vs. necessidades em situações do dia a dia',
  'Explain household costs in age-appropriate terms':
    'Explicar os custos domésticos em termos adequados à idade',
  'Give children small budgets for specific events':
    'Dar às crianças pequenos orçamentos para eventos específicos',
  'Involve children in age-appropriate shopping decisions':
    'Envolver as crianças em decisões de compras adequadas à idade',
  'Teach older children about advertising and marketing influence':
    'Ensinar às crianças mais velhas sobre a influência da publicidade e do marketing',
  'Manage exam stress and result-day emotional support':
    'Gerir o stress dos exames e dar apoio emocional no dia dos resultados',
  'Navigate UCAS university applications process':
    'Orientar o processo de candidatura à universidade',
  'Provide appropriate study environment and revision support':
    'Proporcionar um ambiente de estudo adequado e apoio na revisão da matéria',
  'Research and support apprenticeship or vocational pathways':
    'Pesquisar e apoiar percursos de aprendizagem profissional ou vocacional',
  'Support GCSE and A-Level subject choices with informed guidance':
    'Apoiar as escolhas de disciplinas com orientação informada',
  'Support first CV writing and job application process':
    'Apoiar a elaboração do primeiro currículo e processo de candidatura a emprego',
  'Allow age-appropriate home-alone time with safety rules':
    'Permitir que fiquem sozinhos em casa com regras de segurança adequadas à idade',
  'Gradually extend freedoms with matched responsibility':
    'Alargar gradualmente as liberdades com responsabilidade correspondente',
  'Maintain connection during the withdrawal-from-family phase':
    'Manter a ligação durante a fase de afastamento da família',
  'Navigate the shift from authority to advisory role':
    'Navegar a transição do papel de autoridade para o de conselheiro',
  'Set boundaries around household contribution and respect':
    'Definir limites quanto à contribuição doméstica e ao respeito',
  'Support driving licence process and early driving supervision':
    'Apoiar o processo da carta de condução e supervisionar a condução inicial',
  'Address questions about sex, consent, and relationships honestly':
    'Responder honestamente a perguntas sobre sexo, consentimento e relações',
  'Initiate age-appropriate puberty conversations before physical changes begin':
    'Iniciar conversas sobre a puberdade adequadas à idade antes das mudanças físicas',
  'Manage period preparation and support for menstruating children':
    'Preparar e apoiar as crianças para a menstruação',
  'Monitor emotional impact of puberty-related body changes':
    'Monitorizar o impacto emocional das mudanças corporais da puberdade',
  'Provide puberty supplies proactively and privately':
    'Fornecer produtos de higiene para a puberdade de forma proativa e discreta',
  'Teach hygiene routines appropriate to puberty stage':
    'Ensinar rotinas de higiene adequadas à fase da puberdade',
  'Address online gambling, gaming addiction, and spending risks':
    'Abordar os riscos do jogo online, vício em videojogos e gastos associados',
  'Create a no-questions-asked safe pickup agreement':
    'Criar um acordo de recolha segura sem perguntas',
  'Educate about alcohol and drug risks without creating forbidden-fruit appeal':
    'Educar sobre os riscos do álcool e drogas sem criar o apelo do fruto proibido',
  'Establish clear rules about going out: where, who, when home':
    'Estabelecer regras claras para sair: onde, com quem, hora de regresso',
  'Monitor social media and online relationships age-appropriately':
    'Monitorizar redes sociais e relações online de forma adequada à idade',
  'Recognise signs of mental health deterioration specific to adolescence':
    'Reconhecer sinais de deterioração da saúde mental específicos da adolescência',
  'Teach personal safety strategies for independent outings':
    'Ensinar estratégias de segurança pessoal para saídas independentes',
  'Address social exclusion, peer pressure, and identity struggles':
    'Abordar a exclusão social, pressão dos pares e dificuldades de identidade',
  "Know your teenager's friends and their parents":
    'Conhecer os amigos do adolescente e os respetivos pais',
  'Manage the social schedule of an active teenager':
    'Gerir a agenda social de um adolescente ativo',
  'Support LGBTQ+ identity exploration if it arises':
    'Apoiar a exploração da identidade LGBTQ+, se surgir',
  'Support first romantic relationships with openness not panic':
    'Apoiar as primeiras relações amorosas com abertura e sem pânico',
  'Allow natural consequences when safety is not at risk':
    'Permitir consequências naturais quando a segurança não está em risco',
  'Give children ownership of pet care, plant care, or room management':
    'Dar às crianças responsabilidade pelo cuidado de animais, plantas ou do quarto',
  'Involve children in household planning discussions age-appropriately':
    'Envolver as crianças nas discussões de planeamento doméstico de forma adequada à idade',
  'Offer age-appropriate choices to build decision-making skills':
    'Oferecer escolhas adequadas à idade para desenvolver competências de tomada de decisão',
  'Resist the urge to intervene when children struggle productively':
    'Resistir ao impulso de intervir quando as crianças enfrentam dificuldades produtivas',
  'Teach time management using visual timers and schedules':
    'Ensinar gestão do tempo com temporizadores visuais e horários',
  'Create age-appropriate life skills checklist and track progress':
    'Criar lista de competências para a vida adequada à idade e acompanhar o progresso',
  'Teach basic first aid and emergency response':
    'Ensinar primeiros socorros básicos e resposta a emergências',
  'Teach cleaning and tidying skills with clear standards':
    'Ensinar competências de limpeza e arrumação com padrões claros',
  'Teach cooking progressively from age 5':
    'Ensinar a cozinhar progressivamente a partir dos 5 anos',
  'Teach laundry skills from age 6': 'Ensinar a tratar da roupa a partir dos 6 anos',
  'Teach personal hygiene self-management progressively':
    'Ensinar progressivamente a autonomia na higiene pessoal',
  'Agree and practise \\"what to do if lost\\" protocol':
    'Combinar e praticar o protocolo "o que fazer se te perderes"',
  'Ensure children know their full address and parent phone numbers':
    'Garantir que as crianças sabem a morada completa e os números de telefone dos pais',
  'Teach children to navigate familiar routes independently':
    'Ensinar as crianças a percorrer trajetos familiares de forma independente',
  'Teach public transport use progressively from age 10':
    'Ensinar a usar transportes públicos progressivamente a partir dos 10 anos',
  'Teach road safety appropriate to independence level':
    'Ensinar segurança rodoviária adequada ao nível de independência',
  'Childproof the home office for safety and document security':
    'Proteger o escritório em casa para segurança infantil e dos documentos',
  'Ensure reliable broadband and backup connectivity plan':
    'Garantir internet fiável e um plano de conectividade de reserva',
  'Establish a dedicated workspace with door or visual boundary':
    'Criar um espaço de trabalho dedicado com porta ou barreira visual',
  'Maintain professional-quality equipment: screen, chair, lighting, audio':
    'Manter equipamento de qualidade profissional: ecrã, cadeira, iluminação, áudio',
  'Coordinate WFH days between both adults to share holiday cover':
    'Coordenar os dias de teletrabalho entre os dois adultos para partilhar a cobertura nas férias',
  'Manage own guilt about screen time used as childcare during WFH':
    'Gerir a culpa pelo tempo de ecrã usado como distração durante o teletrabalho',
  'Plan childcare or activity coverage for every working day':
    'Planear cuidados infantis ou atividades para cada dia de trabalho',
  'Pre-prepare activity boxes and entertainment for independent play':
    'Preparar antecipadamente caixas de atividades e entretenimento para brincadeira autónoma',
  'Reduce meeting load during school holidays where possible':
    'Reduzir a carga de reuniões durante as férias escolares, sempre que possível',
  'Create visual signals for availability status':
    'Criar sinais visuais para indicar disponibilidade',
  'Establish and communicate working hours to all family members':
    'Estabelecer e comunicar o horário de trabalho a todos os membros da família',
  'Manage video call interruptions without overreacting':
    'Gerir interrupções em videochamadas sem reagir exageradamente',
  "Schedule breaks to align with children's needs":
    'Agendar pausas para coincidir com as necessidades das crianças',
  'Transition deliberately between work mode and parent mode':
    'Fazer a transição deliberada entre o modo de trabalho e o modo de pai/mãe',
  'Navigate NHS waiting lists and consider private assessment':
    'Navegar as listas de espera do SNS e considerar avaliação privada',
  'Prepare for and attend diagnostic assessments':
    'Preparar e comparecer às avaliações de diagnóstico',
  'Process the emotional impact of a diagnosis on the family':
    'Processar o impacto emocional de um diagnóstico na família',
  'Recognise early signs that a child may have additional needs':
    'Reconhecer sinais precoces de que uma criança pode ter necessidades adicionais',
  'Request initial assessment from GP or school SENCO':
    'Solicitar avaliação inicial ao médico de família ou ao coordenador de necessidades educativas da escola',
  'Research the condition thoroughly from evidence-based sources':
    'Pesquisar a condição de forma aprofundada em fontes baseadas em evidências',
  'Adapt daily routines for predictability and reduced anxiety':
    'Adaptar as rotinas diárias para previsibilidade e redução da ansiedade',
  'Communicate daily with school about needs and incidents':
    'Comunicar diariamente com a escola sobre necessidades e incidentes',
  'Implement and maintain therapeutic strategies at home':
    'Implementar e manter estratégias terapêuticas em casa',
  'Manage medication for ADHD, epilepsy, or other conditions':
    'Gerir a medicação para PHDA, epilepsia ou outras condições',
  'Manage sensory environment to reduce overload and meltdowns':
    'Gerir o ambiente sensorial para reduzir sobrecarga e crises',
  'Support siblings who may feel overlooked or resentful':
    'Apoiar os irmãos que possam sentir-se negligenciados ou ressentidos',
  'Apply for Disability Living Allowance or Personal Independence Payment':
    'Candidatar-se ao subsídio por deficiência ou prestação de autonomia pessoal',
  'Apply for Education, Health and Care Plan assessment':
    'Candidatar-se a uma avaliação para PEI (Plano Educativo Individual)',
  'Attend annual EHCP review and ensure provision is being delivered':
    'Comparecer à revisão anual do PEI (Plano Educativo Individual) e garantir que as medidas estão a ser aplicadas',
  'Contribute to EHCP drafting and ensure outcomes are specific and measurable':
    'Contribuir para a elaboração do PEI (Plano Educativo Individual) e garantir que os objetivos são específicos e mensuráveis',
  'Maintain comprehensive evidence file of all reports, assessments, and correspondence':
    'Manter um dossiê completo de todos os relatórios, avaliações e correspondência',
  'Prepare for and navigate SEND Tribunal if local authority refuses':
    'Preparar e conduzir o processo de recurso se a autoridade local recusar',
  'Connect with parent support groups for the specific condition':
    'Contactar grupos de apoio a pais para a condição específica',
  'Coordinate between multiple professionals: SALT, OT, EP, CAMHS, paediatrician':
    'Coordenar entre vários profissionais: terapeuta da fala, terapeuta ocupacional, psicólogo educacional, pedopsiquiatra, pediatra',
  'Manage parental burnout specific to SEND caregiving':
    'Gerir o esgotamento parental específico dos cuidados a crianças com necessidades especiais',
  'Plan for transition points: nursery to school, primary to secondary, school to adult services':
    'Planear os momentos de transição: creche para escola, 1.º para 2.º ciclo, escola para serviços de adultos',
  'Research and apply for respite care provision':
    'Pesquisar e candidatar-se a serviços de descanso do cuidador',
  "Train and brief all caregivers on the child's specific needs":
    'Formar e informar todos os cuidadores sobre as necessidades específicas da criança',
  "Clear, sort, and manage parent's property and possessions":
    'Esvaziar, organizar e gerir os bens e pertences dos pais idosos',
  'Manage end-of-life planning and funeral arrangements when the time comes':
    'Gerir o planeamento de fim de vida e preparativos do funeral quando chegar a altura',
  'Manage property sale or rental if parent moves to care':
    'Gerir a venda ou arrendamento do imóvel se o pai/mãe for para um lar',
  'Manage the emotional process of a parent moving into care':
    'Gerir o processo emocional de um pai/mãe ir para um lar',
  'Research care home options and visit shortlisted facilities':
    'Pesquisar opções de lares e visitar as instalações pré-selecionadas',
  'Accompany elderly parents to medical appointments': 'Acompanhar pais idosos a consultas médicas',
  'Coordinate between multiple healthcare providers':
    'Coordenar entre vários prestadores de cuidados de saúde',
  'Manage hospital admissions and discharge planning':
    'Gerir internamentos hospitalares e planeamento de altas',
  'Monitor medication compliance and manage prescriptions':
    'Monitorizar o cumprimento da medicação e gerir receitas',
  'Recognise and respond to cognitive decline indicators':
    'Reconhecer e reagir a indicadores de declínio cognitivo',
  'Research and arrange assistive equipment and home adaptations':
    'Pesquisar e providenciar equipamento assistivo e adaptações na casa',
  'Apply for Attendance Allowance and other elderly benefits':
    'Candidatar-se ao complemento por dependência e outros apoios para idosos',
  'Arrange Lasting Power of Attorney while parent has capacity':
    'Constituir procuração duradoura enquanto o pai/mãe tem capacidade',
  "Manage parent's finances if LPA is activated":
    'Gerir as finanças do pai/mãe se a procuração for ativada',
  'Navigate care home funding and local authority assessments':
    'Navegar o financiamento de lares e avaliações da autoridade local',
  "Review and update parent's will and estate planning":
    'Rever e atualizar o testamento e planeamento patrimonial do pai/mãe',
  'Assist with household tasks parent can no longer manage':
    'Ajudar nas tarefas domésticas que o pai/mãe já não consegue fazer',
  'Coordinate with siblings on care responsibilities equitably':
    'Coordenar com irmãos a partilha equitativa das responsabilidades de cuidado',
  'Maintain regular social contact to combat isolation':
    'Manter contacto social regular para combater o isolamento',
  'Monitor home safety and fall prevention':
    'Monitorizar a segurança em casa e a prevenção de quedas',
  'Provide or arrange regular meals and nutrition monitoring':
    'Providenciar ou organizar refeições regulares e monitorizar a nutrição',
  'Provide transport to appointments, shops, and social activities':
    'Providenciar transporte para consultas, compras e atividades sociais',
  "Access Carer's Assessment from local authority":
    'Solicitar uma avaliação de cuidador à autoridade local',
  'Protect family time from being entirely consumed by elder care':
    'Proteger o tempo em família de ser totalmente absorvido pelos cuidados aos idosos',
  'Recognise the unique burnout risk of caring for children AND parents simultaneously':
    'Reconhecer o risco particular de esgotamento ao cuidar de filhos E pais em simultâneo',
  'Set boundaries on caregiving availability without guilt':
    'Definir limites na disponibilidade para cuidar sem sentir culpa',
  'Create new family traditions while respecting existing ones':
    'Criar novas tradições familiares respeitando as já existentes',
  'Introduce new partners to children gradually and with care':
    'Apresentar novos parceiros às crianças de forma gradual e cuidadosa',
  'Manage jealousy and fairness between biological and step-children':
    'Gerir ciúmes e equidade entre filhos biológicos e enteados',
  'Navigate the step-parent role without overstepping':
    'Navegar o papel de padrasto/madrasta sem ultrapassar limites',
  'Protect couple relationship amidst blended family complexity':
    'Proteger a relação do casal no meio da complexidade da família recomposta',
  'Facilitate ongoing relationship with both parents actively':
    'Facilitar ativamente a relação contínua com ambos os progenitores',
  "Manage children's relationships with step-parents and step-siblings":
    'Gerir as relações das crianças com padrastos/madrastas e meio-irmãos',
  'Monitor for emotional and behavioural changes during adjustment':
    'Monitorizar alterações emocionais e comportamentais durante a adaptação',
  'Never disparage the other parent in front of children':
    'Nunca denegrir o outro progenitor à frente das crianças',
  'Seek professional family mediation when co-parenting communication breaks down':
    'Procurar mediação familiar profissional quando a comunicação coparental se deteriora',
  'Support children through the transition with age-appropriate honesty':
    'Apoiar as crianças durante a transição com honestidade adequada à idade',
  'Agree on consistent rules and boundaries across both households':
    'Acordar regras e limites consistentes em ambas as casas',
  'Coordinate school communications and events between both parents':
    'Coordenar comunicações e eventos escolares entre ambos os progenitores',
  'Ensure children have essentials at both homes':
    'Garantir que as crianças têm o essencial em ambas as casas',
  'Maintain respectful, business-like communication with co-parent':
    'Manter uma comunicação respeitosa e objetiva com o coprigenitor',
  'Manage holiday and birthday scheduling equitably':
    'Gerir de forma equitativa o calendário de férias e aniversários',
  'Manage the custody schedule and handover logistics':
    'Gerir o calendário de custódia e a logística das entregas',
  'Arrange child maintenance payments fairly':
    'Organizar os pagamentos de pensão de alimentos de forma justa',
  'Establish formal custody and child arrangement orders':
    'Estabelecer ordens formais de custódia e regulação das responsabilidades parentais',
  'Manage financial separation: assets, debts, and property':
    'Gerir a separação financeira: bens, dívidas e propriedade',
  'Update all legal documents: will, life insurance beneficiaries, emergency contacts':
    'Atualizar todos os documentos legais: testamento, beneficiários do seguro de vida, contactos de emergência',
  'Balance religious observance with secular family life':
    'Equilibrar a prática religiosa com a vida familiar secular',
  'Communicate religious needs to school and employers':
    'Comunicar necessidades religiosas à escola e empregadores',
  'Maintain religious dietary requirements in household meal planning':
    'Manter os requisitos alimentares religiosos no planeamento das refeições',
  'Manage religious fasting periods around family needs':
    'Gerir os períodos de jejum religioso em torno das necessidades da família',
  'Plan and celebrate religious holidays and festivals':
    'Planear e celebrar feriados e festividades religiosas',
  'Manage religious education choices: faith schools, supplementary schools':
    'Gerir as escolhas de educação religiosa: escolas confessionais, catequese',
  'Navigate interfaith family decisions respectfully':
    'Navegar respeitosamente as decisões em famílias inter-religiosas',
  'Prepare children for religious milestones: baptism, first communion, bar/bat mitzvah, confirmation':
    'Preparar as crianças para marcos religiosos: batismo, primeira comunhão, bar/bat mitzvah, crisma',
  'Maintain religious education at home aligned with family values':
    'Manter a educação religiosa em casa alinhada com os valores da família',
  'Participate in faith community activities and events':
    'Participar em atividades e eventos da comunidade religiosa',
  'Prepare family for and attend weekly worship or spiritual gathering':
    'Preparar a família e comparecer ao culto semanal ou encontro espiritual',
  'Brush pet teeth 23 times per week': 'Escovar os dentes do animal 2–3 vezes por semana',
};

/** Subtask description translations keyed by English description */
export const SUBTASK_DESCRIPTIONS_PT: Record<string, string> = {
  'Every confirmed date in the shared calendar; colour-coded by category for visual scannability and conflict detection':
    'Cada data confirmada no calendário partilhado; com cores por categoria para fácil leitura e deteção de conflitos',
  'Map school holidays against work calendars; find every day where children are off school but adults are working  1216 weeks ahead':
    'Cruza as férias escolares com os calendários de trabalho; encontra todos os dias em que os miúdos estão em casa mas os adultos trabalham — com 12 a 16 semanas de avanço',
  'Research, compare, and book holiday clubs, childminders, or grandparent support before spaces fill  good clubs open in January':
    'Pesquisa, compara e reserva campos de férias, amas ou apoio dos avós antes de esgotar — os bons programas abrem inscrições em janeiro',
  'Research destinations, book accommodation, transport, and key activities well in advance of family holiday dates':
    'Pesquisa destinos, reserva alojamento, transportes e atividades com bastante antecedência em relação às férias da família',
  'Block dedicated adult-only time and individual recovery time in the calendar  it will not self-generate amid family demands':
    'Bloquear tempo exclusivo para adultos e tempo de recuperação individual no calendário — não surge sozinho no meio das exigências familiares',
  'Submit leave requests early; coordinate with co-adult to ensure holiday coverage aligns; check school holiday overlap with work peak periods':
    'Submete os pedidos de férias cedo; coordena com o outro adulto para que a cobertura encaixe; verifica se as férias escolares coincidem com picos de trabalho',
  'Joint review of the annual calendar  identify any periods of overload, conflicting commitments, or under-resourced care gaps':
    'Revisão conjunta do calendário anual — identificar períodos de sobrecarga, compromissos conflituantes ou falhas de cobertura',
  'For every subscription: verify usage in past 3 months. If unused or barely used, cancel  do not renew passively':
    'Para cada subscrição: verifica o uso nos últimos 3 meses. Se não usaste ou mal usaste, cancela — não renoves passivamente',
  'Run comparison quotes well before renewal date; auto-renewal virtually never returns the best premium':
    'Pede orçamentos comparativos bem antes da data de renovação; a renovação automática quase nunca dá o melhor preço',
  'Home, contents, car, life, health, pet, travel, income protection  list every active policy with insurer, premium, renewal date':
    'Casa, recheio, carro, vida, saúde, animal, viagem, proteção de rendimento — listar cada apólice ativa com seguradora, prémio e data de renovação',
  'Streaming, software, apps, gym, clubs, news, storage  exhaustive list with monthly and annual cost totals':
    'Streaming, software, apps, ginásio, clubes, notícias, armazenamento — lista exaustiva com custos mensais e anuais',
  'Call providers to negotiate; cancellation requests often unlock retention offers. Complete each cancellation fully and confirm':
    'Liga aos fornecedores para negociar; os pedidos de cancelamento muitas vezes desbloqueiam ofertas de retenção. Conclui cada cancelamento na totalidade e confirma',
  "Set reminders 6 weeks before each renewal  next year's audit should be triggered proactively, not by the renewal invoice":
    'Criar lembretes 6 semanas antes de cada renovação — a auditoria do próximo ano deve ser proativa, não reativa à fatura',
  'Ensure all active services have current payment details; remove any still billing to expired or cancelled cards':
    'Garante que todos os serviços ativos têm dados de pagamento atuais; remove os que ainda cobram a cartões expirados ou cancelados',
  'If the primary admin adult is suddenly unavailable, can the other adult access every bank account, insurance policy, and utility provider? Document it.':
    'Se o adulto que trata da burocracia ficar indisponível, o outro consegue aceder a todas as contas bancárias, seguros e serviços? Documentar tudo.',
  'If either adult died tomorrow, would the surviving adult and children be legally and financially protected? Review annually.':
    'Se um dos adultos morresse amanhã, o sobrevivente e as crianças estariam legal e financeiramente protegidos? Rever anualmente.',
  'If both adults were incapacitated, who has legal authority to care for the children? This must be documented and the nominated guardians must agree.':
    'Se ambos os adultos ficassem incapacitados, quem tem autoridade legal para cuidar das crianças? Deve estar documentado e os tutores nomeados devem concordar.',
  'Secondary school catchment, grammar school eligibility, private school bursary deadlines - decisions made now constrain options in 2-3 years.':
    'Área de escola secundária, elegibilidade, prazos de bolsas — decisões de agora condicionam opções em 2–3 anos.',
  'Marriage, divorce, new children - any life change requires beneficiary updates. Default designations may not reflect current wishes.':
    'Casamento, divórcio, novos filhos — qualquer mudança de vida requer atualização de beneficiários. As designações padrão podem não refletir os desejos atuais.',
  'Cover should reflect current mortgage, childcare costs, and income replacement needs. A policy taken out 5 years ago may be woefully inadequate.':
    'A cobertura deve refletir hipoteca atual, custos com crianças e necessidades de substituição de rendimento. Uma apólice de há 5 anos pode ser insuficiente.',
  'If one adult were suddenly unavailable for a week, could the other run every system? If not, the briefing gap is the crisis.':
    'Se um adulto ficasse indisponível durante uma semana, o outro conseguiria gerir tudo? Se não, a falha de informação é a crise.',
  'Car breakdown, school closure, adult illness, boiler failure, pipe burst - each needs a pre-decided response plan, not improvisation under stress.':
    'Avaria do carro, encerramento escolar, doença de adulto, avaria da caldeira, rebentamento de cano — cada um precisa de plano pré-definido, não improvisação sob stress.',
  'Identify every task that only one adult can do - if that adult is ill or away, the household fails. Build redundancy for each.':
    'Identificar cada tarefa que só um adulto sabe fazer — se esse adulto adoecer ou se ausentar, a casa falha. Criar redundância para cada uma.',
  'Ensure physical cash and instant-access funds can cover 72 hours of emergency spending without relying on card payments or bank transfers.':
    'Garantir que dinheiro físico e fundos de acesso imediato cobrem 72 horas de despesas de emergência sem depender de cartões ou transferências.',
  "Confirm that backup carers (grandparents, neighbours, emergency contacts) are still available and willing - do not assume last year's arrangement still holds.":
    'Confirmar que cuidadores de reserva (avós, vizinhos, contactos de emergência) ainda estão disponíveis — não assumir que o arranjo do ano passado se mantém.',
  'Allergies, medications, school gate codes, alarm codes, pet feeding, GP details - all in one document a substitute carer can use immediately.':
    'Alergias, medicação, códigos do portão da escola, código do alarme, alimentação do animal, dados do médico — tudo num documento que um cuidador substituto possa usar de imediato.',
  'Track mental load tasks (planning, remembering, anticipating) separately from physical tasks - the invisible load is where burnout originates.':
    'Registar tarefas de carga mental (planear, lembrar, antecipar) separadamente das físicas — a carga invisível é a origem do burnout.',
  'Count actual tasks completed by each adult in the past month - perception of fairness and reality of fairness rarely match without data.':
    'Contar as tarefas realmente concluídas por cada adulto no último mês — a perceção de justiça e a realidade raramente coincidem sem dados.',
  'Cleaning service, meal kit delivery, ironing service, gardener - calculate cost vs. time saved vs. burnout reduction.':
    'Serviço de limpeza, kits de refeições, engomadoria, jardineiro — calcular custo vs. tempo poupado vs. redução de burnout.',
  'Age-appropriate chore assignment builds responsibility and reduces adult load - but requires initial training investment and ongoing quality monitoring.':
    'Atribuir tarefas adequadas à idade constrói responsabilidade e reduz a carga adulta — mas requer investimento inicial de formação e monitorização contínua.',
  'The default parent is the one children go to, the one school calls, the one who \\"just knows\\" what needs doing. If it is always the same adult, the system is failing.':
    'O progenitor principal é aquele a quem as crianças recorrem, a quem a escola liga, aquele que assume tudo por defeito. Identificar esta dinâmica é o primeiro passo para a mudar.',
  'Present data, not accusations. Use task counts not feelings. Agree specific transfers with named ownership and review dates.':
    'Apresentar dados, não acusações. Usar contagens de tarefas, não sentimentos. Acordar transferências específicas com responsável nomeado e datas de revisão.',
  "Posting children's photos, family privacy, device-free zones and times - both adults must agree and model the same standards.":
    'Publicar fotos das crianças, privacidade familiar, zonas e horários sem dispositivos — ambos os adultos devem concordar e dar o exemplo.',
  'Savings goals, large purchases, holiday budget, home improvements - financial disagreements are a leading source of relationship stress.':
    'Objetivos de poupança, grandes compras, orçamento de férias, melhorias da casa — divergências financeiras são uma das principais fontes de stress na relação.',
  'Consequences, tone, escalation - if adults disagree on approach, children exploit the gap and neither strategy works.':
    'Consequências, tom, escalada — se os adultos discordam na abordagem, as crianças exploram a falha e nenhuma estratégia funciona.',
  'A 6-year-old can set the table; a 10-year-old can load the dishwasher. Update expectations annually and train new skills actively.':
    'Uma criança de 6 pode pôr a mesa; uma de 10 pode carregar a máquina. Atualizar expectativas anualmente e treinar novas competências ativamente.',
  'Screen time rules, bedtime rules, pocket money rules, chore expectations - inconsistency between adults undermines every rule.':
    'Regras de ecrãs, hora de deitar, mesada, tarefas domésticas — inconsistência entre adultos mina todas as regras.',
  'Revise standing orders or scheduled transfers if household income or priorities have shifted':
    'Revê as transferências automáticas se os rendimentos ou prioridades da casa tiverem mudado',
  'Track how often convenience food replaces cooking. High frequency signals time poverty or burnout rather than preference.':
    'Registar a frequência com que comida de conveniência substitui cozinhar. Alta frequência indica falta de tempo ou burnout, não preferência.',
  'Verify every scheduled payment cleared at the expected value; flag any unexplained amount changes to providers':
    'Verifica que todos os pagamentos agendados passaram com o valor esperado; contacta os fornecedores se houver alterações inexplicadas',
  'Identify overspend categories; conduct root-cause analysis rather than just noting the variance':
    'Identifica as categorias onde gastaste a mais; analisa a causa em vez de apenas notar a diferença',
  'Note every subscription, insurance policy, and service contract expiring in the next 90 days requiring comparison or renewal decision':
    'Aponta cada subscrição, seguro e contrato que expira nos próximos 90 dias e que precisa de comparação ou decisão de renovação',
  'Review calendar forward: school fees, car service, insurance renewals, birthday gifts, holiday deposits  before they arrive':
    'Olha para o calendário: propinas, revisão do carro, renovação de seguros, prendas de aniversário, reservas de férias — antecipa antes que cheguem',
  'Download bank/card statements; categorise every transaction into household budget categories  groceries, childcare, utilities, clothing, etc.':
    'Descarrega extratos bancários; organiza cada movimento por categoria do orçamento — compras, crianças, contas de casa, roupa, etc.',
  'Childcare vouchers, tax-free childcare portal, employer schemes - ensure every eligible pound is being claimed. Unclaimed relief is lost money.':
    'Vales de crianças, portal de apoios, benefícios do empregador — garantir que todos os apoios elegíveis são reclamados. Benefícios não reclamados são dinheiro perdido.',
  'Confirm emergency fund covers at least 3 months of essential household costs; flag if a large recent expense has depleted it':
    'Confirma que o fundo de emergência cobre pelo menos 3 meses de custos essenciais; assinala se uma despesa recente o reduziu',
  "Ensure full financial transparency  both adults must understand the household's financial position. Opacity is a relationship risk":
    'Garantir transparência financeira total — ambos os adultos devem compreender a situação financeira da casa. Opacidade é um risco para a relação',
  'School year vs. summer holiday has completely different daily logistics  build the new template in advance, not reactively':
    'Ano letivo vs. férias de verão têm logísticas diárias completamente diferentes — construir o novo modelo com antecedência, não reativamente',
  'Assess what still fits, what is worn out, what needs replacing before the season demands it  growth in children is non-linear':
    'Avalia o que ainda serve, o que está gasto e o que precisa de substituição antes de a estação o exigir — o crescimento das crianças não é linear',
  'Boiler engineer in August (not October), chimney sweep in September, garden clearance in autumn  demand makes late booking impossible':
    'Técnico da caldeira em agosto (não em outubro), limpeza da chaminé em setembro, jardim no outono — a procura torna impossível marcar em cima da hora',
  'Identify which home systems, rooms, or areas require seasonal attention: gutters, heating, AC, garden furniture, insulation':
    'Identifica que sistemas, divisões ou áreas da casa precisam de atenção sazonal: caleiras, aquecimento, ar condicionado, mobília de jardim, isolamento',
  'September, January, April, July each bring fundamentally different household rhythms  anticipate the transition before it arrives':
    'Setembro, janeiro, abril e julho trazem ritmos completamente diferentes à casa — antecipa a transição antes de ela chegar',
  'Winter: ice scraper, thermal blankets, salt for paths. Summer: sun protection, insect repellent, travel first aid. Replenish before needed':
    'Inverno: raspador de gelo, cobertores térmicos, sal para caminhos. Verão: protetor solar, repelente, kit de primeiros socorros de viagem. Repõe antes de precisar',
  'Record what was done and when; build institutional memory so maintenance intervals are tracked accurately, not estimated from recollection':
    'Regista o que foi feito e quando; cria memória da casa para que os intervalos de manutenção sejam medidos com precisão, não estimados de cabeça',
  'The cognitive labour of noticing that shoes are getting tight, the medicine cabinet is low, the birthday is next week, the coat zip is broken. Anticipation IS the mental load.':
    'O trabalho cognitivo de reparar que os sapatos estão apertados, o armário dos medicamentos está vazio, o aniversário é na próxima semana, o fecho do casaco está estragado. Antecipar É a carga mental.',
  "One name per task  not 'we will do it' or 'someone should do it'. Shared ownership without a named lead means the task fails":
    "Um nome por tarefa — não 'nós fazemos' ou 'alguém devia fazer'. Responsabilidade partilhada sem líder nomeado significa que a tarefa falha",
  'Inform childminders, au pairs, grandparents of school collection times, activity changes, medical needs, and household schedule':
    'Informa amas, avós e outros cuidadores sobre horários de recolha, mudanças nas atividades, necessidades médicas e o plano da semana',
  'Anything not completed must be explicitly rescheduled with a new owner and date  not silently re-absorbed by one adult':
    'Tudo o que ficou por fazer tem de ser explicitamente reagendado com novo responsável e data — não pode ser silenciosamente reabsorvido por um só adulto',
  'Capture open items from last week, decisions needed this week, and anything any family member needs to raise':
    'Reúne o que ficou pendente da semana passada, as decisões necessárias para esta semana e o que alguém da família precisa de trazer à mesa',
  'Run a structured 1520 min check-in involving all adults; include age-appropriate items for children (weekend plans, chores, upcoming events)':
    'Fazer check-in estruturado de 15–20 min com todos os adultos; incluir pontos adequados às crianças (planos de fim de semana, tarefas, eventos)',
  "Find any slot where a child's whereabouts are unaccounted for and arrange cover before the gap becomes a crisis":
    'Encontrar qualquer intervalo onde a localização de uma criança não está assegurada e arranjar cobertura antes de se tornar crise',
  'Check forecast for the week - garden work, outdoor events, drying laundry, school walk vs. drive decisions all depend on weather awareness.':
    'Verificar previsão para a semana — jardim, eventos ao ar livre, secar roupa, ir a pé ou de carro à escola — tudo depende da previsão do tempo.',
  'Identify which events require advance action: packed sports kits, medications collected, signed forms returned, carpool arrangements, childcare cover':
    'Identifica que eventos exigem preparação antecipada: kits de desporto prontos, medicação levantada, autorizações assinadas, boleias combinadas, quem fica com as crianças',
  "Assess whether the current week's load is sustainable; flag overload early rather than reacting to breakdown":
    'Avaliar se a carga da semana corrente é sustentável; sinalizar sobrecarga cedo em vez de reagir ao colapso',
  'Birthday cake collection, fancy dress costume, specific ingredients for school bake sale - if it needs ordering, order by Sunday evening.':
    'Bolo de aniversário, fato de Carnaval, ingredientes específicos para venda da escola — se precisa de ser encomendado, encomendar até domingo à noite.',
  'Identify evenings where one adult will be absent - these are single-parent evenings requiring adjusted routines and possibly external support.':
    'Identificar noites em que um adulto estará ausente — são noites de progenitor único que requerem rotinas ajustadas e possivelmente apoio externo.',
  'Assess which tasks were completed, which were dropped, and why - patterns of repeated failure indicate systemic overload, not laziness.':
    'Avaliar quais tarefas foram concluídas, quais foram abandonadas e porquê — padrões de falha repetida indicam sobrecarga sistémica, não preguiça.',
  'Identify every commitment, appointment, activity, and obligation across all family members before the week starts  not during it':
    'Identifica todos os compromissos, consultas e atividades de toda a família antes da semana começar — não durante',
  'Sync any decisions, new bookings, or changed arrangements to the shared calendar while context is fresh':
    'Sincroniza decisões, marcações ou alterações no calendário partilhado enquanto tudo está fresco na memória',
  'Bath, paddling pool, pond, pool, beach. Drowning is silent and takes seconds. No phone, no distraction, no reliance on older siblings. Arms reach, eyes on.':
    'Banho, piscina insuflável, lago, piscina, praia. Afogamento é silencioso e demora segundos. Sem telemóvel, sem distrações, sem depender de irmãos mais velhos. Ao alcance do braço, olhos postos.',
  'The background cognitive load of always knowing where each child is and what they are doing. This is not a task you start and finish - it runs continuously during all waking hours.':
    'A carga cognitiva constante de saber sempre onde está cada criança e o que está a fazer. Não é uma tarefa com início e fim — funciona continuamente durante todas as horas de vigília.',
  'When one parent leaves a room or house, supervision responsibility must be explicitly transferred. Assumed handovers are how accidents happen.':
    'Quando um adulto sai da divisão ou da casa, a responsabilidade de supervisão deve ser explicitamente transferida. Passagens assumidas são a causa de acidentes.',
  'Even with parental controls, children find unexpected content. Periodic check-ins on what they are watching, playing, and who they are communicating with.':
    'Mesmo com controlos parentais, as crianças encontram conteúdo inesperado. Verificações periódicas do que estão a ver, jogar e com quem comunicam.',
  'Supervision time is also developmental time. Engage in conversation, imaginative play, reading, teaching moments. Passive watching is safe but not stimulating.':
    'Tempo de supervisão é também tempo de desenvolvimento. Conversar, brincar ao faz de conta, ler, aproveitar momentos de aprendizagem. Vigiar passivamente é seguro mas não estimulante.',
  'Direct visual supervision for young children near roads, water, or garden hazards. Older children need periodic check-ins rather than constant presence.':
    'Supervisão visual direta para crianças pequenas perto de estradas, água ou perigos no jardim. Crianças mais velhas precisam de verificações periódicas.',
  'The parent arriving from work needs a brief decompression window. The at-home parent needs immediate relief. Negotiate this handover explicitly.':
    'O adulto que chega do trabalho precisa de um breve momento de descompressão. O que está em casa precisa de alívio imediato. Negociar esta transição explicitamente.',
  'On days when primary parent cannot collect: arrange secondary caregiver, confirm with school that the alternative adult is authorised to collect':
    'Nos dias em que o cuidador principal não pode ir: organiza o substituto e confirma com a escola que essa pessoa está autorizada',
  'Schools release children at fixed times regardless of adult schedule; late collection causes distress and erodes school trust in the family':
    'As escolas libertam as crianças a horas fixas independentemente do horário dos adultos; chegar atrasado causa sofrimento e desgasta a confiança da escola na família',
  "Children regulate better with predictability; 'we're going to X then Y' prevents resistance and emotional escalation from surprise":
    "As crianças regulam-se melhor com previsibilidade; 'vamos fazer X e depois Y' previne resistência e escaladas emocionais de surpresa",
  'Check bag for communications from school; respond to any notes, accident slips, or messages within 24 hours':
    'Verifica a mochila à procura de comunicações da escola; responde a recados, relatórios de acidentes ou mensagens em 24 horas',
  'Children share selectively and often delayed. The car journey or walk home is the highest-value debrief window - but requires genuine presence, not distracted listening.':
    'As crianças partilham seletivamente e com atraso. A viagem de carro ou caminhada para casa é o melhor momento para conversar — mas requer presença genuína, não escuta distraída.',
  'Transport to and from after-school activities; ensure correct kit is packed; manage timing so the child arrives not frantic and not late':
    'Transporte de e para as atividades; garante que o material certo vai na mochila; gere o tempo para que a criança chegue calma e a horas',
  'The after-school window is 2-3 hours. Homework, snack, extracurricular, bath, dinner, reading, bed - the sequence matters and varies daily.':
    'A janela pós-escola é de 2–3 horas. TPC, lanche, atividade, banho, jantar, leitura, dormir — a sequência importa e varia diariamente.',
  'After-school hunger and emotional depletion are real and biologically driven  snack + unstructured time before any demands':
    'A fome e exaustão emocional pós-escola são reais e biológicas — lanche + tempo livre antes de qualquer exigência',
  "Assess child's body language before asking about their day  arriving with high demands immediately after school is a mismatch with the child's need for decompression":
    'Ler a linguagem corporal da criança antes de perguntar pelo dia — chegar com exigências imediatas após a escola não corresponde à necessidade de descompressão',
  'Who collects today, by what method, from which gate  this changes with extracurricular days, work meetings, and weather and cannot be assumed fixed':
    'Quem vai buscar hoje, como, a que portão — isto muda com dias de atividades, reuniões de trabalho e tempo e não pode ser assumido como fixo',
  'Bottles, teats, sippy cups, bowls, spoons - wash and sterilise after every use until age 12 months minimum.':
    'Biberões, tetinas, copos, tigelas, colheres — lavar e esterilizar após cada uso até pelo menos 12 meses.',
  'Introduce new foods systematically, track reactions, maintain food diary for allergy identification. Follow NHS weaning guidance.':
    'Introduzir novos alimentos sistematicamente, registar reações, manter diário alimentar para identificação de alergias.',
  'Dehydration in babies is dangerous. Track wet nappies as a proxy for hydration. Fewer than 6 wet nappies in 24 hours warrants GP call.':
    'A desidratação em bebés é perigosa. Monitorizar fraldas molhadas como indicador de hidratação. Menos de 6 fraldas molhadas em 24 horas justifica ligar ao médico.',
  'Choking risk assessment for every food. Grapes halved, sausages sliced lengthways, hard foods avoided before molars erupt.':
    'Avaliação de risco de engasgamento para cada alimento. Uvas cortadas ao meio, salsichas cortadas ao comprido, alimentos duros evitados antes dos molares nascerem.',
  'Formula preparation, sterilisation, temperature checking, or breastfeeding schedule management. Feeds every 2-4 hours for infants.':
    'Preparação de leite, esterilização, verificação de temperatura ou gestão de horário de amamentação. Alimentação a cada 2–4 horas para bebés.',
  'The bedtime ritual creates the physiological transition to sleep  rushing it generates re-settling cycles that cost more time than the ritual takes':
    'O ritual de deitar cria a transição fisiológica para o sono — apressá-lo gera ciclos de re-acalmamento que custam mais tempo do que o ritual',
  'Frequency depends on age, activity level, and skin health  track hygiene against schedule, not assumption':
    'A frequência depende da idade, nível de atividade e saúde da pele — acompanhar higiene com base no calendário, não em suposições',
  'Post-bath: full drying including ears; any prescribed skin treatments (eczema cream, etc.); dress in clean, appropriate nightwear':
    'Depois do banho: secar bem incluindo as orelhas; aplicar tratamentos de pele prescritos (creme para eczema, etc.); vestir pijama limpo e adequado',
  'Starting bath 15 minutes late cascades into a 45-minute delayed sleep onset  this is a time-critical initiation task requiring active clock management':
    'Começar o banho 15 minutos atrasado resulta em 45 minutos de atraso no adormecimento — esta é uma tarefa crítica que exige gestão ativa do relógio',
  'Respond to child waking after initial sleep; frequency and duration highly variable; chronic night waking causes significant adult sleep deprivation':
    'Responde quando a criança acorda após adormecer; a frequência e duração são muito variáveis; despertares noturnos crónicos causam privação de sono significativa nos adultos',
  'Screens before bed disrupt sleep onset - enforcing the boundary nightly requires consistency and resilience against negotiation.':
    'Ecrãs antes de dormir perturbam o adormecimento — impor o limite todas as noites requer consistência e resistência à negociação.',
  '2 minutes twice daily for every child every day; resistance management; technique supervision  non-negotiable health task':
    '2 minutos duas vezes por dia para cada criança, todos os dias; gerir a resistência; supervisionar a técnica — tarefa de saúde inegociável',
  'The overlap between bedtime supervision and next-day prep is the most time-efficient window - but requires split attention across children.':
    'A sobreposição entre supervisão do deitar e preparação do dia seguinte é a janela mais eficiente — mas requer atenção dividida entre crianças.',
  "After children sleep: check tomorrow's bag, sign any forms found today, set out tomorrow's uniform  loop back to morning prevention":
    'Após as crianças dormirem: verificar a mochila de amanhã, assinar formulários encontrados hoje, preparar o uniforme — fechar o ciclo de prevenção matinal',
  'Under-5s require constant supervision in the bath; temperature check is non-negotiable; drowning risk is real and preventable':
    'Menores de 5 anos exigem supervisão constante no banho; verificar a temperatura não é negociável; o risco de afogamento é real e evitável',
  'Particularly for under-7s, physical presence during the sleep transition is often required  this cannot be rushed without consequences':
    'Especialmente para menores de 7 anos, a presença física durante a transição para o sono é frequentemente necessária — apressar não funciona sem consequências',
  'Notice if sleep quality is deteriorating over weeks: night terrors, sleep resistance, early waking  identify potential causes and escalate if needed':
    'Repara se a qualidade do sono está a piorar ao longo de semanas: terrores noturnos, resistência a dormir, acordar cedo demais — identifica causas possíveis e procura ajuda se necessário',
  'Hair washing is a frequent high-conflict point; requires patience, technique (detangler, distraction), and sufficient time allocation':
    'Lavar o cabelo é frequentemente um ponto de grande conflito; requer paciência, técnica (desembaraçador, distração) e tempo suficiente',
  "Asthma inhalers, ADHD medication, eczema creams - medication timing affects the child's entire school day. Missing a dose has real consequences.":
    'Inaladores para asma, medicação para PHDA, cremes para eczema — o horário da medicação afeta todo o dia escolar. Falhar uma dose tem consequências reais.',
  'Work backward from school start: travel time + getting-dressed time + breakfast time + unexpected-delay buffer. Change this calculation when season or mode of transport changes':
    'Calcular para trás a partir do início da escola: tempo de viagem + vestir + pequeno-almoço + margem para imprevistos. Recalcular quando muda a estação ou o transporte',
  'Children cannot self-regulate layering decisions. Sending a child without a coat when rain is forecast creates a cold, wet, miserable child by collection.':
    'As crianças não conseguem autorregular camadas de roupa. Enviar uma criança sem casaco quando se prevê chuva resulta numa criança fria, molhada e infeliz ao ir buscá-la.',
  'Sports kit days, show-and-tell, reading folders, library books, permission slips, school-specific items  this checklist changes weekly and cannot be delegated to the child':
    'Dia de desporto, apresentações, cadernos de leitura, livros da biblioteca, autorizações — esta lista muda semanalmente e não pode ser delegada na criança',
  'Transport child safely and on time; manage traffic, weather, and school gate congestion; account for route variability':
    'Transporta a criança em segurança e a horas; lida com trânsito, tempo e congestionamento ao portão da escola; tem em conta a variabilidade do trajeto',
  '10-minute, 5-minute, and shoes-on warnings; absorb the schedule anxiety without transmitting it as emotional dysregulation to the child':
    'Avisos de 10 minutos, 5 minutos e «calça os sapatos»; absorve a ansiedade do horário sem a transmitir à criança como desregulação emocional',
  'Adequate caloric intake before school affects concentration and behaviour; manage food resistance without creating conflict at the worst time of day':
    'Ingestão calórica adequada antes da escola afeta concentração e comportamento; gerir resistência à comida sem criar conflito na pior hora do dia',
  'Lay out clothes, pack school bags, prepare lunchbox components, sign any forms due  morning failures almost always originate as night-before failures':
    'Deixa a roupa preparada, faz as mochilas, prepara a lancheira, assina autorizações pendentes — os desastres da manhã quase sempre nascem da noite anterior',
  "Parent wake time must precede child wake time sufficiently to be physically and emotionally ready before the child's morning demands begin":
    'O adulto deve acordar suficientemente antes da criança para estar física e emocionalmente preparado antes das exigências matinais começarem',
  'If late or absent, contact school via the required channel within required timeframe  failing to do so triggers safeguarding follow-ups':
    'Em caso de atraso ou falta, contacta a escola pelo meio indicado e dentro do prazo exigido — não o fazer desencadeia procedimentos de acompanhamento',
  'Younger children require direct physical help; older children require prompting and monitoring to prevent uniform disasters':
    'Os mais novos precisam de ajuda direta; os mais velhos precisam de lembretes e supervisão para evitar desastres com a roupa',
  '2 minutes morning and evening; managing daily resistance without creating dental health neglect is a persistent parenting task':
    '2 minutos de manhã e à noite; gerir a resistência diária sem descurar a saúde dentária é uma tarefa constante de ser pai ou mãe',
  "Some children need 20 minutes; some need 5. Knowing the difference and building it into the schedule is the parent's cognitive task":
    'Algumas crianças precisam de 20 minutos; outras de 5. Conhecer a diferença e incorporá-la no horário é a tarefa cognitiva do adulto',
  "School, nursery, grandparents, babysitters all need current information on the child's toileting stage, routines, and reward systems.":
    'Escola, creche, avós, babysitters — todos precisam de informação atual sobre o estágio de desfralde, rotinas e sistemas de recompensa da criança.',
  'Nappies, wipes, bags, cream, change of clothes, changing mat - running out of any item mid-outing creates a hygiene crisis.':
    'Fraldas, toalhitas, sacos, creme, muda de roupa, muda fraldas — ficar sem qualquer item a meio de uma saída cria uma crise de higiene.',
  'Toilet training requires 2-4 weeks of intense focus: frequent prompts, accident management, reward systems, night-time transition. Cannot be half-committed.':
    'O treino de desfralde requer 2–4 semanas de foco intenso: lembretes frequentes, gestão de acidentes, sistemas de recompensa, transição noturna. Não pode ser feito a meias.',
  'Apply barrier cream at every change. Persistent rash may indicate allergy, infection, or need for prescription treatment.':
    'Aplicar creme barreira a cada muda. Assadura persistente pode indicar alergia, infeção ou necessidade de tratamento prescrito.',
  'At least 2 full changes of clothes at nursery and 1 in the car boot. Check sizes quarterly as children outgrow them silently.':
    'Pelo menos 2 mudas completas na creche e 1 na mala do carro. Verificar tamanhos trimestralmente pois as crianças crescem sem avisar.',
  'Brief verbal handover to teacher if needed (medication given, bad night sleep, emotional state) - teachers cannot support what they do not know about.':
    'Breve passagem verbal à professora se necessário (medicação dada, noite mal dormida, estado emocional) — os professores não podem apoiar o que desconhecem.',
  'Walk, drive, bus, carpool - the mode may change daily based on weather, schedule, and which adult is available. Decide the night before.':
    'A pé, de carro, autocarro, boleia — o modo pode mudar diariamente conforme o tempo, horário e adulto disponível. Decidir na noite anterior.',
  'Age-dependent strategies for managing morning resistance - validate emotion while maintaining attendance. This can consume 20+ minutes of an already tight schedule.':
    'Estratégias dependentes da idade para gerir resistência matinal — validar a emoção mantendo a assiduidade. Pode consumir 20+ minutos de um horário já apertado.',
  'Different start times, different locations - the route planning and timing for multiple schools is exponentially more complex than single-school families.':
    'Horários diferentes, locais diferentes — o planeamento de percurso e tempo para várias escolas é exponencialmente mais complexo do que famílias com uma só escola.',
  'Allow buffer time for rain, roadworks, and the school gate bottleneck - arriving stressed transmits anxiety to the child before their day starts.':
    'Dar margem para chuva, obras e congestionamento no portão — chegar stressado transmite ansiedade à criança antes do dia começar.',
  'Make all bookings and payments; send confirmation details to all involved caregivers; store booking refs in the household calendar':
    'Faz todas as reservas e pagamentos; envia os detalhes de confirmação a todos os cuidadores envolvidos; guarda as referências no calendário da casa',
  'Every caregiver (grandparent, childminder, holiday club) must receive: dietary requirements, medical needs, emergency contacts, behavioural notes, allergen alerts':
    'Cada cuidador (avó, ama, campo de férias) deve receber: necessidades alimentares, informações médicas, contactos de emergência, notas de comportamento e alertas de alergias',
  'For each holiday day: who is providing childcare, at what location, with what backup? Visual map reveals gaps that verbal agreement misses':
    'Para cada dia de férias: quem fica com as crianças, onde e com que plano B? Um mapa visual revela falhas que os acordos verbais não apanham',
  'Submit leave requests to cover residual uncovered days; negotiate with employer; balance fairly between both adults':
    'Submete pedidos de férias para cobrir os dias ainda sem solução; negoceia com a entidade patronal; divide de forma justa entre os dois adultos',
  'Map every school holiday day against adult work calendars 1216 weeks in advance  gaps become crises when left to the week before':
    'Mapear cada dia de férias escolares contra calendários de trabalho com 12–16 semanas de antecedência — lacunas tornam-se crises quando deixadas para a semana anterior',
  'Unplanned days with young children default to screen saturation and adult conflict  a loose plan dramatically reduces friction':
    'Dias sem plano com crianças pequenas acabam em excesso de ecrãs e conflito entre adultos — um plano leve reduz drasticamente a fricção',
  'Each holiday club or caregiver may require specific kit, packed lunches, medical supplies, or permission documents':
    'Cada campo de férias ou cuidador pode exigir equipamento específico, almoço embalado, medicação ou documentos de autorização',
  'Days without organised childcare need pre-planned activities: crafts, baking, outdoor games, educational activities. Unstructured days default to screen reliance.':
    'Dias sem cuidados organizados precisam de atividades pré-planeadas: trabalhos manuais, culinária, jogos ao ar livre, atividades educativas. Dias sem estrutura resultam em dependência de ecrãs.',
  'Not all holiday clubs are equal. Check Ofsted registration, staff ratios, activity programmes, and pickup flexibility before committing.':
    'Nem todos os ATLs são iguais. Verificar registos, rácios de pessoal, programas de atividades e flexibilidade de recolha antes de se comprometer.',
  'Good holiday clubs in popular areas fill within 48 hours of booking opening  proactive research is the difference between choice and desperation':
    'Bons ATLs em zonas populares esgotam em 48 horas após abertura de inscrições — pesquisa proativa é a diferença entre escolha e desespero',
  'Over-scheduling weekends creates exhaustion for Monday; under-scheduling creates boredom spirals. Find the balance for each child.':
    'Sobre-agendar fins de semana cria exaustão à segunda; sub-agendar cria espirais de tédio. Encontrar o equilíbrio para cada criança.',
  'Birthday parties, sports matches, family visits, grocery shopping - all compete for weekend slots. Coordinate before committing to anything.':
    'Festas de aniversário, jogos, visitas familiares, compras — tudo compete por horários do fim de semana. Coordenar antes de se comprometer.',
  'In multi-child households, weekend is the opportunity for 1-on-1 time that weekday logistics deny - schedule it deliberately.':
    'Em famílias com vários filhos, o fim de semana é a oportunidade para tempo individual que a logística semanal nega — agendar deliberadamente.',
  'Weekend bedtime drift of more than 30 minutes creates Monday morning chaos - the recovery cost exceeds the Friday night benefit.':
    'Atrasar mais de 30 minutos a hora de deitar ao fim de semana cria caos na segunda de manhã — o custo de recuperação excede o benefício de sexta à noite.',
  'Weekends without a plan default to screen time and parental guilt - even a loose structure prevents the Sunday evening regret cycle.':
    'Fins de semana sem plano resultam em tempo de ecrã e culpa parental — até uma estrutura ligeira previne o ciclo de arrependimento de domingo à noite.',
  'Weekend cooking from scratch three times adds hours of kitchen time - batch prep Friday evening or use planned leftovers strategically.':
    'Cozinhar de raiz três vezes ao fim de semana adiciona horas na cozinha — preparação em batch na sexta à noite ou usar sobras planeadas estrategicamente.',
  'Weight-appropriate dosing, correct intervals, correct medication for the illness  errors here carry real health risk':
    'Dosagem adequada ao peso, intervalos corretos, medicação certa para a doença — erros aqui têm risco real para a saúde',
  'Email manager and team; reschedule meetings; absorb professional cost  this career impact is real and is disproportionately borne by the primary caregiver':
    'Avisar chefe e equipa; reagendar reuniões; absorver o custo profissional — este impacto na carreira é real e recai desproporcionalmente no cuidador principal',
  "Evaluate: fever temperature, breathing quality, hydration, alertness  distinguish 'needs home rest' from 'requires urgent care'. This is real-time clinical judgment under stress":
    "Avaliar: temperatura da febre, qualidade da respiração, hidratação, estado de alerta — distinguir 'precisa de descansar em casa' de 'precisa de cuidados urgentes'. É julgamento clínico em tempo real sob stress",
  'This decision requires accurate knowledge of when each pathway is appropriate; delayed A&E escalation is a clinical risk':
    'Esta decisão exige saber com precisão quando cada via é adequada; adiar a ida às urgências é um risco clínico',
  'Sick children often refuse food but need hydration  maintain fluid intake; appropriate food when appetite returns':
    'Crianças doentes frequentemente recusam comida mas precisam de hidratação — manter ingestão de líquidos; comida adequada quando o apetite regressa',
  "Balance fitness to return against school's exclusion policy (48h post-vomiting/diarrhoea); too early = reinfection; too late = unnecessary absence":
    'Equilibrar prontidão para voltar vs. política de exclusão da escola (48h pós-vómitos/diarreia); cedo demais = reinfeção; tarde demais = ausência desnecessária',
  'Know the red flags: persistent high fever, difficulty breathing, unusual drowsiness, persistent vomiting, rash  and escalate immediately':
    'Conhece os sinais de alarme: febre alta persistente, dificuldade respiratória, sonolência invulgar, vómitos persistentes, erupção cutânea — e age imediatamente',
  'Explicitly agree who stays home each day of a multi-day illness  never assume; never default to the same parent every time':
    'Acordar explicitamente quem fica em casa cada dia de uma doença prolongada — nunca assumir; nunca recair no mesmo progenitor sempre',
  'Contact school by the method they specify (app, phone, email) before the school day begins; reference the absence policy exclusion rules':
    'Contacta a escola pelo meio que ela exige (app, telefone, email) antes do início das aulas; refere as regras de exclusão da política de faltas',
  'Replace: child paracetamol, ibuprofen (liquid for under-10s), oral rehydration sachets, antiseptic, plasters  before next illness, not during it':
    'Repõe: paracetamol infantil, ibuprofeno (líquido para menores de 10 anos), sais de reidratação oral, antisséptico, pensos rápidos — antes da próxima doença, não durante',
  'Expired adrenaline auto-injectors are a life-threatening gap - set calendar reminders and keep spares at school and home.':
    'Auto-injetores de adrenalina expirados são uma falha potencialmente fatal — criar lembretes no calendário e manter suplentes na escola e em casa.',
  'School, holiday clubs, playdate parents, grandparents, babysitters - every person who feeds your child needs written allergy information.':
    'Escola, ATLs, pais de amigos, avós, babysitters — toda a pessoa que alimenta o seu filho precisa de informação escrita sobre alergias.',
  'Document all known allergies, symptoms, thresholds, and emergency response steps - review with GP annually and after any reaction.':
    'Documentar todas as alergias conhecidas, sintomas, limiares e passos de resposta de emergência — rever com o médico anualmente e após qualquer reação.',
  'Send safe cupcakes, party bags, or snacks so the child is included rather than excluded - this is emotional labour as much as physical.':
    'Enviar bolinhos seguros, sacos de festa ou snacks para a criança ser incluída — isto é tanto trabalho emocional como físico.',
  'Manufacturers change recipes without warning - re-read labels on products previously deemed safe. May Contain warnings require judgement.':
    "Fabricantes mudam receitas sem aviso — reler rótulos de produtos anteriormente considerados seguros. Avisos de 'pode conter' requerem bom senso.",
  'Monitor for adverse reactions; manage injection-site soreness or mild fever; administer pain relief per weight and age':
    'Vigia reações adversas; trata a dor no local da injeção ou febre ligeira; administra analgésicos conforme o peso e a idade',
  'Notify employer; arrange cover for any sibling not attending the appointment; plan post-appointment monitoring time':
    'Avisa o empregador; organiza quem fica com os irmãos que não vão à consulta; planeia tempo de vigilância pós-vacina',
  'Schedule with GP, pharmacy, or clinic; prepare questions on side effects, contraindications, and timing relative to other vaccines':
    'Marca com o médico de família, farmácia ou clínica; prepara perguntas sobre efeitos secundários, contraindicações e intervalos em relação a outras vacinas',
  'Some primary schools administer nasal flu spray  confirm whether school service covers your child before booking privately':
    'Algumas escolas primárias administram vacina da gripe nasal — confirmar se o serviço escolar cobre o seu filho antes de marcar privadamente',
  'Recognise August/September = flu vaccination preparation window; do not wait for reminders that may not come':
    'Reconhece que agosto/setembro é a janela de preparação para a vacina da gripe; não esperes por lembretes que podem não chegar',
  "Check national health guidance for which vaccine is recommended for each child's age group this specific year":
    'Verificar orientações de saúde nacionais sobre que vacina é recomendada para o grupo etário de cada criança neste ano específico',
  'Confirm history per child; identify who needs first dose vs. booster; flag any prior adverse reactions for the prescribing clinician':
    'Confirma o historial de cada criança; identifica quem precisa de primeira dose ou reforço; sinaliza reações adversas anteriores para o médico prescritor',
  'Travel to appointment; manage pre-vaccination anxiety using age-appropriate preparation strategies':
    'Vai à consulta; gere a ansiedade pré-vacinação usando estratégias adequadas à idade da criança',
  'Record vaccine type, batch number, date, and provider; set booster reminder if second dose required within the season':
    'Regista tipo de vacina, número do lote, data e local; marca lembrete para reforço se for necessária segunda dose na mesma época',
  'Inhalers, insulin, anti-epileptics, immunosuppressants - timing matters clinically. Set alarms, maintain supplies, never miss a dose.':
    'Inaladores, insulina, anti-epilépticos, imunossupressores — o horário importa clinicamente. Pôr alarmes, manter stocks, nunca falhar uma dose.',
  'Consultant appointments, blood tests, lung function tests, growth monitoring. Take written questions, request written summaries, file results.':
    'Consultas de especialidade, análises, testes de função pulmonar, monitorização de crescimento. Levar perguntas escritas, pedir resumos escritos, arquivar resultados.',
  'Individual Healthcare Plan (IHP) filed with school, copy held by class teacher, office, and lunchtime supervisors. Verbal briefings are forgotten.':
    'Plano Individual de Saúde arquivado na escola, cópia com o professor, secretaria e supervisores de almoço. Briefings verbais são esquecidos.',
  'Paediatrician, specialist nurse, dietitian, psychologist, school nurse, GP - the parent is the single thread connecting all professionals. None of them coordinate with each other.':
    'Pediatra, enfermeiro especialista, nutricionista, psicólogo, enfermeiro escolar, médico de família — o pai/mãe é o fio condutor entre todos. Nenhum deles coordena com os outros.',
  'Medication names, doses, triggers, emergency protocol, emergency contacts, GP details. Reviewed with specialist at every appointment and distributed to all carers.':
    'Nomes de medicamentos, doses, gatilhos, protocolo de emergência, contactos de emergência, dados do médico. Revisto com especialista em cada consulta e distribuído a todos os cuidadores.',
  'Carbohydrate counting for diabetes, elimination diets for allergies, ketogenic diet for epilepsy. Meal planning complexity multiplies significantly.':
    'Contagem de hidratos para diabetes, dietas de eliminação para alergias, dieta cetogénica para epilepsia. A complexidade do planeamento de refeições multiplica-se significativamente.',
  'Never let medication stock fall below 2 weeks supply. Set calendar reminders for prescription renewal. Some medications require special ordering.':
    'Nunca deixar o stock de medicação descer abaixo de 2 semanas. Criar lembretes para renovação de receitas. Alguns medicamentos requerem encomenda especial.',
  'Hypervigilance, guilt, grief for the childhood you expected. Parent mental health support is not optional - it is clinically necessary.':
    'Hipervigilância, culpa, luto pela infância que esperava. Apoio de saúde mental parental não é opcional — é clinicamente necessário.',
  'Peak flow readings, blood glucose logs, seizure diary, food diaries. Specialists make treatment decisions from your data. Incomplete records mean suboptimal treatment.':
    'Leituras de débito expiratório, registos de glicémia, diário de crises, diários alimentares. Os especialistas tomam decisões com base nos seus dados. Registos incompletos significam tratamento subótimo.',
  'Medication packing, emergency briefing for supervising adults, dietary arrangements, activity restrictions. Each event is a planning exercise.':
    'Preparar medicação, briefing de emergência para adultos supervisores, arranjos alimentares, restrições de atividades. Cada evento é um exercício de planeamento.',
  'DLA for children under 16 with care or mobility needs beyond typical age. Application is lengthy and evidence-based. Apply as early as eligible.':
    'Prestações para crianças menores de 16 anos com necessidades de cuidado ou mobilidade além do típico. A candidatura é extensa e baseada em evidências. Candidatar-se assim que elegível.',
  'Feeling different from peers, treatment fatigue, fear, frustration. Age-appropriate explanation, peer support groups, psychological support if needed.':
    'Sentir-se diferente dos pares, fadiga do tratamento, medo, frustração. Explicação adequada à idade, grupos de apoio entre pares, apoio psicológico se necessário.',
  'By age 10-12, children should begin understanding their condition, recognising symptoms, and participating in management decisions. Gradual handover, not sudden.':
    'Aos 10–12 anos, as crianças devem começar a compreender a sua condição, reconhecer sintomas e participar nas decisões de gestão. Passagem gradual, não súbita.',
  'EpiPen use, glucagon injection, seizure first aid, inhaler technique. Every adult who supervises the child must be trained and confident.':
    'Uso de EpiPen, injeção de glucagon, primeiros socorros em convulsões, técnica de inalador. Cada adulto que supervisiona a criança deve estar treinado e confiante.',
  'Balance dietary freedom with dental health awareness - track juice, sweets, and hidden sugars without creating food anxiety.':
    'Equilibrar liberdade alimentar com consciência de saúde dentária — monitorizar sumos, doces e açúcares escondidos sem criar ansiedade alimentar.',
  'Book well in advance for after-school slots - daytime appointments mean school absence and work disruption.':
    'Marcar com antecedência para horários pós-escola — consultas durante o dia significam falta à escola e perturbação no trabalho.',
  'Braces, retainers, aligners all require regular appointments and daily compliance monitoring - non-compliance extends treatment and cost.':
    'Aparelhos, retentores, alinhadores requerem consultas regulares e monitorização diária da adesão — o incumprimento prolonga o tratamento e o custo.',
  'Children under 8 cannot brush effectively alone - supervise twice daily, managing resistance without creating negative associations.':
    'Crianças menores de 8 não conseguem escovar eficazmente sozinhas — supervisionar duas vezes ao dia, gerindo resistência sem criar associações negativas.',
  'Note which teeth have been lost and when - orthodontic assessment timing depends on eruption patterns.':
    'Registar quais dentes caíram e quando — o momento da avaliação ortodôntica depende dos padrões de erupção.',
  'Both adults must hold the developmental picture of each child  one parent minimising concerns raised by the other is a significant risk':
    'Ambos os adultos devem ter a visão do desenvolvimento de cada criança — um progenitor minimizar preocupações levantadas pelo outro é um risco significativo',
  "Know what is typical for each child's current age across domains: speech, motor, social, emotional, cognitive  per credible clinical sources":
    'Conhecer o que é típico para a idade atual de cada criança em todos os domínios: fala, motricidade, social, emocional, cognitivo — segundo fontes clínicas credíveis',
  'Chase referrals actively; understand NHS vs. private pathways; track referral status; escalate through PALS if delayed':
    'Insiste ativamente nas referenciações; compreende as vias pública e privada; acompanha o estado do processo; escala se houver atrasos',
  'Track persistent patterns across weeks and months, not isolated moments  is the gap widening, stable, or closing?':
    'Acompanhar padrões persistentes ao longo de semanas e meses, não momentos isolados — a lacuna está a aumentar, estável ou a fechar?',
  "Articulate concerns clearly with documented examples; push back on 'wait and see' if instinct says more urgency is warranted":
    "Articular preocupações claramente com exemplos documentados; contestar o 'esperar para ver' se o instinto diz que é preciso mais urgência",
  'Evidence-based at-home activities to support identified areas: speech games, fine motor tasks, social play practice':
    'Atividades em casa com base em evidência para apoiar as áreas identificadas: jogos de fala, tarefas de motricidade fina, prática de brincadeira social',
  'Ensure class teacher and SENCO are aware of any concerns; request school observations as supporting evidence for referrals':
    'Garante que o professor titular e o responsável de apoio educativo estão a par das preocupações; pede observações da escola como evidência de suporte para referenciações',
  'Repeated low-pressure exposure to rejected foods over 10-15 attempts. Forcing creates aversion. Patience and consistency are key.':
    'Exposição repetida e sem pressão a alimentos rejeitados ao longo de 10–15 tentativas. Forçar cria aversão. Paciência e consistência são essenciais.',
  'Track food groups consumed across a typical week - identify persistent gaps in vegetables, protein, dairy, or iron-rich foods.':
    'Acompanhar os grupos alimentares consumidos numa semana típica — identificar lacunas persistentes em vegetais, proteínas, laticínios ou alimentos ricos em ferro.',
  'A single measurement means little. A trend across 3+ measurements showing percentile crossing warrants investigation.':
    'Uma medição isolada significa pouco. Uma tendência ao longo de 3+ medições mostrando cruzamento de percentis justifica investigação.',
  'Children rarely self-regulate water intake - track daily fluid consumption and ensure water bottles are filled and sent to school.':
    'As crianças raramente autorregulam a ingestão de água — monitorizar consumo diário de líquidos e garantir que as garrafas vão cheias para a escola.',
  'Vitamin D in winter, iron for restricted diets - assess supplementation needs and stock appropriately.':
    'Vitamina D no inverno, ferro para dietas restritas — avaliar necessidades de suplementação e aprovisionar adequadamente.',
  'Measure quarterly and plot on age-appropriate charts - sudden changes in percentile trajectory warrant GP discussion.':
    'Medir trimestralmente e registar em gráficos adequados à idade — mudanças súbitas na trajetória de percentis justificam consulta médica.',
  'Use a nit comb on conditioned hair weekly. Early detection prevents household-wide infestation.':
    'Usar pente de piolhos em cabelo com amaciador semanalmente. Deteção precoce previne infestação de toda a casa.',
  'Inform the school and parents of close friends. Social stigma makes this uncomfortable but failure to notify perpetuates the cycle.':
    'Informar a escola e pais de amigos próximos. O estigma social torna isto desconfortável mas não notificar perpetua o ciclo.',
  'Nit comb, conditioner, treatment lotion kept in bathroom at all times. Running to pharmacy mid-infestation adds stress.':
    'Pente de piolhos, amaciador, loção de tratamento sempre na casa de banho. Correr à farmácia a meio de uma infestação acrescenta stress.',
  'Age 8+ can learn to identify itching and report. Early self-reporting reduces household spread and treatment burden.':
    'A partir dos 8 anos podem aprender a identificar comichão e reportar. Auto-reporte precoce reduz propagação e carga de tratamento.',
  'Wet combing every 3-4 days for 2 weeks, or apply medicated lotion following instructions exactly. Incomplete treatment causes re-infestation.':
    'Pentear com pente húmido a cada 3–4 dias durante 2 semanas, ou aplicar loção medicada seguindo instruções exatamente. Tratamento incompleto causa reinfestação.',
  'Hot wash pillowcases, check every family member. A single untreated household member will reinfest everyone.':
    'Lavar fronhas em água quente, verificar todos os membros da família. Um único membro não tratado reinfesta todos os outros.',
  'Book a longer appointment slot if multiple concerns; bring written list; do not leave without covering every item':
    'Pede uma consulta mais longa se tiveres várias preocupações; leva a lista escrita; não saias sem cobrir todos os pontos',
  'Paediatric appointment availability is limited; booking well ahead ensures you get a suitable time rather than a gap appointment':
    'A disponibilidade de consultas pediátricas é limitada; marcar com antecedência garante um horário adequado em vez de um encaixe',
  'NHS referral systems do not self-manage  chase if acknowledgment letter not received within 2 weeks of referral':
    'Sistemas de referenciação não se autogerem — insistir se a carta de confirmação não chegar dentro de 2 semanas da referenciação',
  "Store all test results, growth charts, and clinical letters in each child's health file; note next review date":
    'Guardar todos os resultados de exames, gráficos de crescimento e cartas clínicas no processo de saúde de cada criança; anotar data da próxima revisão',
  'Document since last visit: height, weight, sleep quality, appetite, behaviour changes, any parental concerns however small':
    'Regista desde a última consulta: altura, peso, qualidade do sono, apetite, alterações de comportamento e quaisquer preocupações por mais pequenas que pareçam',
  'Understand every referral, screening result, and action item before leaving; ask for written summary if complex':
    'Compreende cada referenciação, resultado de rastreio e ação a tomar antes de sair; pede um resumo escrito se for complexo',
  "Maintain awareness of recommended check-up schedule per child's age  not all health systems auto-send reminders":
    'Manter consciência do calendário de consultas recomendado por idade — nem todos os sistemas de saúde enviam lembretes automáticos',
  'Prepare written questions  GP and paediatric appointments are short and move fast; unwritten concerns are forgotten under time pressure':
    'Preparar perguntas por escrito — consultas médicas e pediátricas são curtas e rápidas; preocupações não escritas são esquecidas sob pressão de tempo',
  'SPF 30+ applied 20 minutes before outdoor play. Most schools cannot apply sunscreen - it must be done at home before departure.':
    'FPS 30+ aplicado 20 minutos antes de brincar ao ar livre. A maioria das escolas não pode aplicar protetor — deve ser feito em casa antes de sair.',
  'Emollient application twice daily minimum, avoiding triggers, managing flare-ups with prescribed treatments.':
    'Aplicação de emoliente pelo menos duas vezes ao dia, evitando gatilhos, gerindo crises com tratamentos prescritos.',
  'Antihistamine cream, insect repellent for outdoor events, awareness of allergic reactions to stings requiring emergency response.':
    'Creme anti-histamínico, repelente para eventos ao ar livre, consciência de reações alérgicas a picadas que requerem resposta de emergência.',
  'New moles, changes in existing marks, persistent rashes - note and discuss with GP at next appointment.':
    'Novos sinais, alterações em marcas existentes, erupções persistentes — anotar e discutir com o médico na próxima consulta.',
  "Sports day, school trips, playground time - send appropriate sun protection items labelled with the child's name.":
    'Dia de desporto, visitas escolares, recreio — enviar itens de proteção solar adequados etiquetados com o nome da criança.',
  'Full-day summer events and sports days require reapplication. Some schools allow self-application from age 7+ with named product.':
    'Eventos de dia inteiro no verão requerem reaplicação. Algumas escolas permitem autoaplicação a partir dos 7 anos com produto identificado.',
  'Inconsistent nap timing between home and nursery disrupts night sleep. Communicate and align approach.':
    'Horários de sesta inconsistentes entre casa e creche perturbam o sono noturno. Comunicar e alinhar abordagem.',
  'Room temperature 16-20°C, blackout blinds, minimal noise, no screens in bedroom. Each factor measurably affects sleep quality.':
    'Temperatura do quarto 16–20°C, cortinas blackout, ruído mínimo, sem ecrãs no quarto. Cada fator afeta mensuravelmente a qualidade do sono.',
  'NHS recommended hours: 3-5yr = 11-13hrs, 6-12yr = 9-12hrs. Bedtime should work backward from required wake time.':
    'Horas recomendadas: 3–5 anos = 11–13h, 6–12 anos = 9–12h. A hora de deitar deve ser calculada para trás a partir da hora de acordar.',
  'Nightlights, comfort objects, monster spray, door-open policy - find what works for each child without creating dependencies that escalate.':
    'Luzes de presença, objetos de conforto, spray anti-monstros, política de porta aberta — encontrar o que funciona sem criar dependências que escalem.',
  'Night terrors, bedwetting, sleep walking, persistent difficulty falling asleep - track frequency and consult GP if patterns emerge.':
    'Terrores noturnos, enurese, sonambulismo, dificuldade persistente em adormecer — registar frequência e consultar médico se surgirem padrões.',
  'Take structured notes; understand every home practice instruction; ask the therapist to demonstrate anything unclear':
    'Tira notas estruturadas; compreende cada instrução de prática em casa; pede ao terapeuta para demonstrar o que não estiver claro',
  'Ensure school implements similar strategies to home where possible  consistency across environments dramatically improves outcomes':
    'Garantir que a escola implementa estratégias semelhantes às de casa sempre que possível — consistência entre ambientes melhora drasticamente os resultados',
  "Daily therapeutic practice between sessions is typically the majority of the programme's benefit  missing it wastes the appointment cost":
    'A prática terapêutica diária entre sessões é tipicamente a maior parte do benefício do programa — não a fazer desperdiça o custo da consulta',
  'Speech therapy, OT, physio, CAMHS, dietitian  each has its own booking system, frequency requirement, and cancellation policy':
    'Terapia da fala, terapia ocupacional, fisioterapia, psicologia, nutricionista — cada um tem o seu sistema de marcação, frequência e política de cancelamento',
  'Track session limits, re-authorisation windows, appeal rights if provision is refused  this requires active navigation, not passive waiting':
    'Acompanha limites de sessões, prazos de reautorização e direitos de recurso se o apoio for recusado — isto exige navegação ativa, não espera passiva',
  'Brief child on what will happen; manage pre-appointment anxiety; ensure they have eaten and are regulated before the session':
    'Explica à criança o que vai acontecer; gere a ansiedade antes da consulta; garante que comeu e está calma antes da sessão',
  'Report back at each session what is working, what is not, what you have noticed  this calibration is essential for programme adjustment':
    'Reporta em cada sessão o que está a funcionar, o que não está e o que notaste — esta calibração é essencial para ajustar o programa',
  "Purchase, fit, and maintain any prescribed aids; manage child's resistance to wearing; brief school on requirement":
    'Comprar, ajustar e manter quaisquer auxiliares prescritos; gerir a resistência da criança a usá-los; informar a escola do requisito',
  'Optometrist for vision; GP or audiologist for hearing concerns; prepare child for what will happen to reduce resistance':
    'Oftalmologista para a visão; médico de família ou audiologista para problemas de audição; prepara a criança para o que vai acontecer para reduzir a resistência',
  'Schools conduct screening but results may not be communicated proactively. Follow up with school nurse for outcomes.':
    'As escolas fazem rastreios mas os resultados podem não ser comunicados proativamente. Acompanhar com a enfermeira escolar para resultados.',
  'Behavioural indicators of vision problems are often subtle. Track observations over weeks before dismissing as habit.':
    'Indicadores comportamentais de problemas de visão são frequentemente subtis. Registar observações ao longo de semanas antes de descartar como hábito.',
  'File all clinical records; note next review date; update school health information':
    'Arquiva todos os registos clínicos; anota a data da próxima revisão; atualiza a informação de saúde na escola',
  'School screening is not always available or reliable  book independent optometrist and audiology checks per recommended intervals':
    'Rastreio escolar nem sempre está disponível ou é fiável — marcar exames independentes de optometria e audiologia nos intervalos recomendados',
  'Register seat with manufacturer for recall alerts; check DVSA recall database annually  recalled equipment must be replaced even if it looks fine':
    'Regista a cadeirinha no fabricante para alertas de recolha; consulta a base de dados de recalls anualmente — equipamento recolhido tem de ser substituído mesmo que pareça bom',
  'Car seats expire (typically 610 years from manufacture); cannot safely be re-sold or passed on  decommission by cutting straps and labelling to prevent reuse':
    'As cadeirinhas expiram (tipicamente 6–10 anos após fabrico); não podem ser revendidas ou passadas com segurança — inutilizar cortando cintas e etiquetando',
  'Before each cycling season: brakes, tyre pressure, chain, reflectors, helmet fit  adjust saddle height as child grows':
    'Antes de cada época de ciclismo: travões, pressão dos pneus, corrente, refletores, ajuste do capacete — ajusta a altura do selim à medida que a criança cresce',
  'Install per manufacturer instructions; request retailer fitting-check service; incorrect installation is life-threatening  this is not a task to rush':
    'Instala segundo as instruções do fabricante; pede verificação de instalação na loja; uma instalação incorreta é potencialmente fatal — não é tarefa para apressar',
  'Helmets must be replaced after any significant impact even with no visible damage  the foam compression that protects is invisible':
    'Os capacetes devem ser substituídos após qualquer impacto significativo mesmo sem danos visíveis — a compressão da espuma que protege é invisível',
  'Buy helmets, shin pads, sports shoes, boots before the child has outgrown the current ones  not the week the season begins':
    'Compra capacetes, caneleiras, ténis desportivos e botas antes de a criança ter crescido de mais — não na semana em que a época começa',
  'Car seat research is time-intensive: safety ratings, harness vs. high-back booster, compatibility with car model, installation method':
    'Pesquisar cadeirinhas é demorado: classificações de segurança, arnês vs. cadeira com costas altas, compatibilidade com o carro, método de instalação',
  'Car seat safety is weight/height dependent, not age  check thresholds quarterly for fast-growing children. Rearward-facing as long as possible':
    'A segurança da cadeirinha depende do peso/altura, não da idade — verificar limites trimestralmente para crianças que crescem rápido. Virada para trás o máximo possível',
  'Check waterproofing still works (water should bead, not soak). Re-proof or replace annually. A wet child is a miserable, ill child.':
    'Verificar se a impermeabilização ainda funciona (a água deve escorrer, não absorver). Reimpermeabilizar ou substituir anualmente.',
  'Children walking to school in dark winter mornings need reflective strips or hi-vis jackets. Visibility saves lives near traffic.':
    'Crianças que vão a pé para a escola em manhãs escuras de inverno precisam de tiras refletoras ou coletes. Visibilidade salva vidas perto de trânsito.',
  'Labelled spare clothes bag at school for accidents, mud, or rain. Check contents fit at start of each term.':
    'Saco etiquetado com roupa suplente na escola para acidentes, lama ou chuva. Verificar se os tamanhos servem no início de cada período.',
  'Wellies are needed for school, forest school, muddy weekends. Check fit at start of autumn - feet grow over summer.':
    'Galochas são necessárias para escola, atividades ao ar livre e fins de semana com lama. Verificar o tamanho no início do outono — os pés crescem no verão.',
  'Children lose gloves at an extraordinary rate. Buy in multiples and attach with clips. Label everything.':
    'As crianças perdem luvas a um ritmo extraordinário. Comprar em múltiplos e prender com molas. Etiquetar tudo.',
  'Apply waterproofing spray weekly in wet months. Dry shoes properly overnight - stuffed with newspaper if very wet.':
    'Aplicar spray impermeabilizante semanalmente nos meses chuvosos. Secar sapatos corretamente durante a noite — com jornal dentro se muito molhados.',
  "Schools occasionally update or add uniform items  never assume last year's list applies; download the current year's requirements":
    'As escolas ocasionalmente atualizam itens de uniforme — nunca assumir que a lista do ano passado se aplica; descarregar os requisitos do ano corrente',
  'System design: clean uniform must always be available for Monday morning  requires alignment with laundry cycle discipline':
    'Design de sistema: uniforme limpo deve estar sempre disponível para segunda de manhã — requer alinhamento com a disciplina do ciclo de roupa',
  'Count and inspect every item: fading, shrinking, holes, grown-out-of  school uniform is a consumable, not a static wardrobe':
    'Contar e inspecionar cada peça: descoloração, encolhimento, buracos, tamanho ultrapassado — o uniforme escolar é consumível, não guarda-roupa estático',
  'Name label inside every garment, shoe, bag, lunchbox, water bottle, PE kit item, and jacket  lost labelled items are often returned; unlabelled items disappear':
    'Etiqueta com o nome dentro de cada peça de roupa, sapato, mochila, lancheira, garrafa, kit de desporto e casaco — peças com nome são frequentemente devolvidas; sem nome, desaparecem',
  'Buy at end of prior school year for better availability and often lower prices; size slightly up for fast-growing children':
    'Compra no final do ano letivo anterior para melhor disponibilidade e muitas vezes preços mais baixos; compra um tamanho acima para crianças que crescem rápido',
  'Missing one jumper + one pair of trousers quickly spirals  replace promptly rather than managing a shrinking supply':
    'Faltar uma camisola + um par de calças escala rapidamente — substituir prontamente em vez de gerir um fornecimento a encolher',
  'School-branded items vs. generic supermarket; embroidered vs. iron-on badge; price per item vs. durability tradeoff':
    'Peças com a marca da escola vs. genéricas de supermercado; emblema bordado vs. de passar a ferro; preço por peça vs. durabilidade',
  'Monthly visit to school lost property; retrieve items even if not labelled; return found items from other families':
    'Visita mensal aos perdidos e achados da escola; recupera artigos mesmo sem etiqueta; devolve os que forem de outras famílias',
  'Sort, wash, store, and retrieve passed-down clothing. Label boxes by size and season. Track who gave what for thank-you notes.':
    'Separar, lavar, guardar e recuperar roupa passada. Etiquetar caixas por tamanho e estação. Registar quem deu o quê para agradecimentos.',
  'Structured list: 3x trousers, 5x long-sleeve tops, 2x jumpers, 1x waterproof coat  prevents over-buying some items and missing others':
    'Lista organizada: 3 calças, 5 camisolas de manga comprida, 2 casacos, 1 impermeável — evita comprar a mais de uns e esquecer outros',
  'Sort items for charity, resale, or disposal; bag, label, and physically deliver to destination  not left in the boot of the car':
    'Separa para doação, venda ou lixo; ensaca, etiqueta e leva ao destino — não deixes ficar na bagageira do carro',
  'Track what to retain for younger siblings vs. donate vs. discard; label storage by size and child; update as children grow':
    'Decide o que guardar para irmãos mais novos, o que doar e o que deitar fora; etiqueta por tamanho e criança; atualiza à medida que crescem',
  'Buy, wash before first wear, try on to verify fit  returns are far more common than expected; keep tags on until confirmed fit':
    'Comprar, lavar antes do primeiro uso, experimentar para verificar tamanho — devoluções são mais comuns do que se espera; manter etiquetas até confirmar',
  "Children's clothing is expensive and quickly outgrown. Compare supermarket, online, and second-hand options before buying.":
    'Roupa de criança é cara e rapidamente ultrapassada. Comparar supermercado, online e segunda mão antes de comprar.',
  "Children's sizing is inconsistent across brands  know which brands run true to size, which run small, which are durable vs. disposable":
    'Os tamanhos de roupa infantil são inconsistentes entre marcas — saber quais marcas vestem pelo tamanho, quais vestem pequenas, quais são duráveis vs. descartáveis',
  'Seasonal clothing gaps are expensive to fix urgently  plan the audit before the season arrives, not when the child is cold':
    'Lacunas sazonais de roupa são caras de resolver com urgência — planear a auditoria antes da estação chegar, não quando a criança tem frio',
  'Wash everything before storage; pack by size and season; label bags clearly; store in low-humidity, accessible location':
    'Lava tudo antes de guardar; embala por tamanho e estação; etiqueta os sacos claramente; guarda num local com pouca humidade e acessível',
  'Sizes change between seasons  never assume stored items still fit; try everything on before the weather requires it':
    'Os tamanhos mudam entre estações — nunca assumir que itens guardados ainda servem; experimentar tudo antes de o tempo exigir',
  'Costume, goggles, towel, swim cap, bag - check for missing or outgrown items weekly during swimming term. Forgotten kit means missed lesson.':
    'Fato de banho, óculos, toalha, touca, saco — verificar itens em falta ou ultrapassados semanalmente durante o período de natação. Kit esquecido significa aula perdida.',
  'Boil-and-bite guards need refitting as teeth change. Custom-fitted guards from dentist offer better protection for regular players.':
    'Protetores bucais moldáveis precisam de reajuste conforme os dentes mudam. Protetores feitos à medida pelo dentista oferecem melhor proteção para jogadores regulares.',
  'Football boots, shin guards, cricket pads - all sized items need seasonal review. Ill-fitting safety equipment is dangerous.':
    'Chuteiras, caneleiras, proteções — todos os itens com tamanho precisam de revisão sazonal. Equipamento de segurança mal ajustado é perigoso.',
  'Indoor PE kit, outdoor PE kit, football boots, shin guards, gum shield - requirements vary by sport and season.':
    'Equipamento de educação física interior e exterior, chuteiras, caneleiras, protetor bucal — os requisitos variam por desporto e estação.',
  'Indoor vs outdoor PE, swimming blocks, sports day preparation - requirements change and the kit must match.':
    'Educação física interior vs. exterior, blocos de natação, preparação para dia de desporto — os requisitos mudam e o equipamento deve corresponder.',
  'Sweaty sports kit left in a bag for 3 days becomes unwearable. Establish a same-day wash routine.':
    'Equipamento desportivo suado deixado num saco durante 3 dias torna-se inutilizável. Estabelecer rotina de lavagem no mesmo dia.',
  'Balance enrichment with recovery time  over-scheduled children show anxiety, irritability, and resistance; monitor signs and adjust':
    'Equilibrar enriquecimento com tempo de recuperação — crianças sobre-agendadas mostram ansiedade, irritabilidade e resistência; monitorizar sinais e ajustar',
  'Ensure correct kit is clean, correctly fitted, and in the bag the night before each session  do not leave to morning':
    'Garante que o material certo está limpo, serve e vai na mochila na noite anterior a cada sessão — não deixes para a manhã',
  'Submit registration; make term payments; note cancellation policy and pro-rata refund terms':
    'Submete a inscrição; faz os pagamentos do período; anota a política de cancelamento e os termos de reembolso proporcional',
  'Additional logistics for competitive events: travel, entry fees, kit, timing, sibling logistics, hotel if overnight':
    'Logística extra para eventos competitivos: viagem, taxas de inscrição, equipamento, horários, logística dos irmãos, hotel se for preciso pernoitar',
  'Drive, walk, or coordinate carpool; account for multiple children with different activity schedules on the same evening':
    'Leva de carro, a pé ou combina boleias; tem em conta várias crianças com atividades diferentes na mesma noite',
  'Notice if enthusiasm is waning over multiple weeks; initiate honest conversation before paying for another full term of something the child dreads':
    'Repara se o entusiasmo está a diminuir ao longo de várias semanas; conversa com honestidade antes de pagares mais um período de algo que a criança detesta',
  "Investigate new and returning activities: availability, cost, distance, coach quality, peer group, alignment with child's interests":
    'Investigar atividades novas e repetentes: disponibilidade, custo, distância, qualidade do treinador, grupo de pares, alinhamento com interesses da criança',
  'Popular activities fill within 2448 hours of booking opening; maintain a calendar alert for each registration date':
    'Atividades populares esgotam em 24–48 horas após abertura de inscrição; manter alerta no calendário para cada data de registo',
  'Review planner or school app; children do not reliably self-report homework  adult monitoring is required through at least age 10':
    'Rever a agenda ou app escolar; as crianças não reportam TPC de forma fiável — monitorização adulta é necessária pelo menos até aos 10 anos',
  'Frame contact as collaborative rather than complainant; provide specific observations; offer to discuss strategies at home':
    'Enquadra o contacto como colaborativo e não como queixa; apresenta observações concretas; propõe discutir estratégias para casa',
  'Dedicated desk or table area, good lighting, no screens, required materials available. The environment determines homework quality.':
    'Mesa ou área dedicada, boa iluminação, sem ecrãs, materiais necessários disponíveis. O ambiente determina a qualidade dos TPC.',
  'Designate consistent time: after snack and decompression, before dinner. Protect from screen time, activities, and sibling conflict':
    'Define uma hora consistente: depois do lanche e da descompressão, antes do jantar. Protege dos ecrãs, atividades e conflitos entre irmãos',
  'Daily reading (510 mins minimum); write a brief comment in the reading record; ensure book is in bag for the morning':
    'Leitura diária (5–10 min mínimo); escrever um breve comentário no registo de leitura; garantir que o livro vai na mochila de manhã',
  'Tiredness, frustration, and difficulty create emotional responses to homework. Remain calm, offer scaffolding not answers, and know when to stop.':
    'Cansaço, frustração e dificuldade criam respostas emocionais aos TPC. Manter a calma, oferecer apoio e não respostas, e saber quando parar.',
  'Track patterns of difficulty across weeks and months; initiate teacher contact before confidence erodes and gaps become entrenched':
    'Acompanha padrões de dificuldade ao longo de semanas e meses; contacta o professor antes de a confiança se degradar e as lacunas se instalarem',
  'Check homework is actually done and legible before it goes back in the bag  teacher frustration from incomplete work reflects on the family':
    'Verificar se os TPC estão realmente feitos e legíveis antes de irem para a mochila — a frustração do professor com trabalho incompleto reflete-se na família',
  "Distinguish 'stuck and needs guidance' from 'avoidant and needs a boundary'  both require a different response. Over-helping degrades learning":
    "Distinguir 'bloqueado e precisa de orientação' de 'a evitar e precisa de limite' — ambos requerem resposta diferente. Ajudar demais degrada a aprendizagem",
  'Clear workspace, correct materials available, ambient noise appropriate, sibling distraction minimised':
    'Espaço de trabalho arrumado, materiais necessários disponíveis, ruído ambiente adequado, distrações dos irmãos minimizadas',
  "Large school projects need parental logistics support  buy materials, access references, manage the 3-week timeline so it doesn't collapse into a Sunday-night panic":
    'Projetos escolares grandes precisam de apoio logístico parental — comprar materiais, aceder a referências, gerir o prazo de 3 semanas para não colapsar num pânico de domingo à noite',
  'Consistent daily reading practice is the single most impactful educational support a parent can provide - but it competes with every other evening task.':
    'Prática de leitura diária consistente é o apoio educativo mais impactante que um pai pode dar — mas compete com todas as outras tarefas da noite.',
  'Children who see adults reading for pleasure are more likely to read voluntarily. Read visibly, not just on devices.':
    'Crianças que veem adultos a ler por prazer têm maior probabilidade de ler voluntariamente. Ler visivelmente, não apenas em dispositivos.',
  'Regular library visits maintain reading variety and reduce book costs - but require scheduling, returns tracking, and managing fines.':
    'Visitas regulares à biblioteca mantêm variedade de leitura e reduzem custos — mas requerem agendamento, controlo de devoluções e gestão de multas.',
  "Finding books that engage a reluctant reader requires knowledge of the child's current interests, reading level, and available titles.":
    'Encontrar livros que envolvam um leitor relutante requer conhecimento dos interesses atuais, nível de leitura e títulos disponíveis.',
  'Schools use specific phonics programmes. Using a different method at home creates confusion. Ask the teacher which approach to follow.':
    'As escolas usam programas fonéticos específicos. Usar um método diferente em casa cria confusão. Perguntar ao professor qual abordagem seguir.',
  'Schools expect written confirmation of home reading - a brief comment on fluency, comprehension, or enjoyment.':
    'As escolas esperam confirmação escrita de leitura em casa — um breve comentário sobre fluência, compreensão ou prazer.',
  'Permission slips, payment requests, costume days, trip requirements, consent forms  missing these has direct social consequences for the child':
    'Autorizações, pedidos de pagamento, dias temáticos, requisitos de passeios, formulários de consentimento — falhar nestes tem consequências sociais diretas para a criança',
  "Review child's recent work before attending; prepare specific questions; take written notes; implement any agreed actions at home":
    'Rever trabalho recente da criança antes de ir; preparar perguntas específicas; tomar notas escritas; implementar ações acordadas em casa',
  'Emergency contacts, medical information, photo consent, collection authorisation  forms are re-issued annually and must be reviewed, not just auto-signed':
    'Contactos de emergência, informação médica, consentimento de fotos, autorização de recolha — os formulários são emitidos anualmente e devem ser revistos, não apenas assinados de olhos fechados',
  "Brief the teacher on significant family events that may affect the child's behaviour (new sibling, bereavement, separation, illness at home)":
    'Informar o professor sobre eventos familiares significativos que possam afetar o comportamento (novo irmão, luto, separação, doença em casa)',
  'School apps, email, paper letters, WhatsApp parent groups, reading diaries  this is a real and sustained daily cognitive overhead during term time':
    'Apps escolares, email, cartas em papel, grupos de WhatsApp de pais, diários de leitura — é uma sobrecarga cognitiva real e sustentada durante o período letivo',
  'Fundraising, school trips, photos, book fairs, non-uniform days, charity events  each requires a response, payment, or permission':
    'Angariações de fundos, passeios, fotos, feiras do livro, dias sem farda, eventos de solidariedade — cada um exige resposta, pagamento ou autorização',
  'INSET days are not always prominently flagged  add to household calendar on the day the term letter arrives, not when the child arrives at an empty school':
    'Dias sem aulas nem sempre são sinalizados claramente — adicionar ao calendário no dia em que a carta do período chega, não quando a criança chega a uma escola vazia',
  'Both adults should attend if possible. Take notes, agree follow-up actions, communicate with child appropriately.':
    'Ambos os adultos devem ir se possível. Tomar notas, acordar ações de seguimento, comunicar com a criança adequadamente.',
  'Return permission slips on time, pay via school system, prepare appropriate packed lunch and ensure correct clothing for the trip.':
    'Devolver autorizações a tempo, pagar pelo sistema da escola, preparar lanche adequado e garantir roupa correta para a visita.',
  'Costume requests often arrive with minimal notice. Stock basic craft supplies and costume items to respond quickly.':
    'Pedidos de fatos chegam frequentemente com pouco aviso. Ter materiais básicos de trabalhos manuais e peças de fantasia para responder rapidamente.',
  "Nativity play, sports day, school trips, parents' evenings, assemblies, cake sales - each requires different preparation and schedule adjustment.":
    'Peça de Natal, dia de desporto, visitas, reuniões de pais, assembleias, vendas de bolos — cada um requer preparação diferente e ajuste de horário.',
  'The same parents always volunteer. Contribute fairly without overcommitting. One event per term is sustainable.':
    'Os mesmos pais voluntariam-se sempre. Contribuir justamente sem se comprometer em excesso. Um evento por período é sustentável.',
  'Visit multiple schools, take notes, compare facilities and ethos - this is a multi-week commitment alongside normal household operations.':
    'Visitar várias escolas, tomar notas, comparar instalações e valores — é um compromisso de várias semanas em paralelo com a operação normal da casa.',
  'Application forms, supporting documents, proof of address, supplementary forms for faith schools - missing a deadline has irreversible consequences.':
    'Formulários de candidatura, documentos de apoio, comprovativo de morada — falhar um prazo tem consequências irreversíveis.',
  'Rejection requires immediate decision: accept alternative, join waiting list, or appeal. Each path has its own administrative burden and emotional cost.':
    'Rejeição requer decisão imediata: aceitar alternativa, entrar em lista de espera ou recorrer. Cada caminho tem a sua carga administrativa e custo emocional.',
  'Visit new school, read transition books, arrange playdates with future classmates - emotional preparation reduces September anxiety.':
    'Visitar nova escola, ler livros de transição, organizar encontros com futuros colegas — preparação emocional reduz ansiedade de setembro.',
  'New school means full new kit - uniform, PE kit, stationery, bag, shoes, coat - budget and purchase before summer rush depletes stock.':
    'Escola nova significa kit completamente novo — uniforme, equipamento de desporto, material, mochila, sapatos, casaco — orçamentar e comprar antes da corrida de verão.',
  'Primary to secondary, nursery to reception - research catchment areas, Ofsted ratings, open days, and application deadlines well in advance.':
    'Primária para secundária, creche para pré-escolar — pesquisar áreas, avaliações, dias abertos e prazos de candidatura com boa antecedência.',
  'If one parent is firm and the other undermines, the strategy fails and the child learns to triangulate. Discuss privately, present unified.':
    'Se um progenitor é firme e o outro mina, a estratégia falha e a criança aprende a triangular. Discutir em privado, apresentar unidade.',
  'Children learn emotional management by watching adults. Losing your temper teaches them that losing your temper is acceptable. Apologise when you fail.':
    'As crianças aprendem gestão emocional observando adultos. Perder a calma ensina-lhes que perder a calma é aceitável. Pedir desculpa quando falhar.',
  'Growth mindset language: \\"you worked really hard on that\\" rather than \\"you\'re so clever\\". This builds resilience and intrinsic motivation.':
    'Linguagem de mentalidade de crescimento: \\"esforçaste-te mesmo muito\\" em vez de \\"és tão esperto\\". Isto desenvolve a resiliência e a motivação intrínseca.',
  'Tantrums, defiance, lying, aggression - each requires a consistent, calm response. Inconsistency teaches children that persistence overrides boundaries.':
    'Birras, desafio, mentiras, agressão — cada um requer uma resposta consistente e calma. Inconsistência ensina que persistência ultrapassa limites.',
  'Link consequence to behaviour: leave the toy out, it gets put away. Break the screen time rule, lose screen time tomorrow. Logical, not punitive.':
    'Ligar consequência ao comportamento: deixar o brinquedo fora, é arrumado. Quebrar regra de ecrãs, perder tempo de ecrã amanhã. Lógico, não punitivo.',
  'Children notice difference early. Open, honest, age-appropriate conversations build understanding. Silence teaches children these topics are shameful.':
    'As crianças notam diferenças cedo. Conversas abertas, honestas e adequadas à idade constroem compreensão. O silêncio ensina que estes temas são vergonhosos.',
  'Diwali, Eid, Hanukkah, Chinese New Year, Carnival - even brief acknowledgement builds cultural literacy and respect.':
    'Diwali, Eid, Hanukkah, Ano Novo Chinês, Carnaval — mesmo um breve reconhecimento constrói literacia cultural e respeito.',
  "Books, food, celebrations, friendships, travel - actively broaden the child's understanding of the world beyond their immediate environment.":
    'Livros, comida, celebrações, amizades, viagens — alargar ativamente a compreensão do mundo da criança para além do seu ambiente imediato.',
  'Audit toy box, bookshelf, and screen content for representation. Children internalise what they see as normal.':
    'Auditar caixa de brinquedos, estante e conteúdo de ecrã para representação. As crianças interiorizam o que veem como normal.',
  'If the family has a second language, consistent exposure requires planning: designated language days, media, family calls.':
    'Se a família tem uma segunda língua, exposição consistente requer planeamento: dias de língua designados, média, chamadas familiares.',
  "Language, recipes, stories, celebrations from the family's cultural background. These become identity anchors as children grow.":
    'Língua, receitas, histórias, celebrações da herança cultural da família. Estes tornam-se âncoras de identidade à medida que crescem.',
  'Set and enforce daily limits across all devices - consistency is harder than the initial rule-setting.':
    'Definir e aplicar limites diários em todos os dispositivos — consistência é mais difícil do que definir a regra inicial.',
  'Privacy, strangers, content quality, digital footprint - ongoing dialogue, not a single lecture.':
    'Privacidade, estranhos, qualidade do conteúdo, pegada digital — diálogo contínuo, não uma palestra única.',
  'Children mirror adult behaviour - if adults are always on phones, screen time rules feel hypocritical and are harder to enforce.':
    'As crianças espelham o comportamento adulto — se os adultos estão sempre ao telemóvel, regras de ecrã parecem hipócritas e são mais difíceis de aplicar.',
  'Age-appropriate oversight of digital communications - watch for cyberbullying, inappropriate contact, and social pressure.':
    'Supervisão adequada à idade das comunicações digitais — atenção a cyberbullying, contacto inapropriado e pressão social.',
  'Check browsing history, app usage, YouTube watch history - age-inappropriate content exposure requires calm, educational response.':
    'Verificar histórico de navegação, uso de apps, histórico do YouTube — exposição a conteúdo inadequado requer resposta calma e educativa.',
  'Identify and reduce known triggers: excessive screen time, sleep deficit, dietary patterns, social overload  protect regulatory routines':
    'Identifica e reduz gatilhos conhecidos: tempo excessivo de ecrã, défice de sono, padrões alimentares, sobrecarga social — protege as rotinas de regulação',
  'Emotional coaching requires protected time: sit with the feeling before offering solutions; this is actively resisted by busy schedules and tired parents':
    'O acompanhamento emocional requer tempo protegido: fica com o sentimento antes de oferecer soluções; isto é ativamente resistido por horários cheios e pais cansados',
  'Both adults must hold the emotional picture of each child  siloed awareness leads to missed patterns and contradictory adult responses':
    'Ambos os adultos devem ter a imagem emocional de cada criança — consciência isolada leva a padrões perdidos e respostas adultas contraditórias',
  'Social media, parenting books, well-meaning relatives - the volume of contradictory advice creates anxiety. Choose your approach, commit to it, and filter the rest.':
    'Redes sociais, livros de parentalidade, familiares bem-intencionados — o volume de conselhos contraditórios cria ansiedade. Escolher a abordagem, comprometer-se e filtrar o resto.',
  'One bad day is noise; three weeks of low mood, aggression, or withdrawal is a signal requiring active investigation and possibly professional input':
    'Um dia mau é ruído; três semanas de tristeza, agressividade ou isolamento é um sinal que requer investigação ativa e possivelmente ajuda profissional',
  'Children learn emotional regulation primarily through observation of their parents  adult self-regulation is itself a childcare task':
    'As crianças aprendem a regulação emocional sobretudo pela observação dos pais — a autorregulação do adulto é em si uma tarefa de cuidar dos filhos',
  'School pick-up, waking, mealtimes, bedtime  these are the emotional windows. The information they reveal is only available to someone paying attention':
    'Ida buscar à escola, acordar, refeições, hora de deitar — são as janelas emocionais. A informação que revelam só está disponível para quem presta atenção',
  "Navigate referral to CAMHS, school counsellor, or private therapist; don't wait for a crisis to establish that there is a problem":
    'Navegar referenciação para psicologia, conselheiro escolar ou terapeuta privado; não esperar por uma crise para estabelecer que há um problema',
  'Mixed-age groups, community activities, sports  breadth of social exposure builds resilience beyond the school peer group':
    'Grupos de idades mistas, atividades comunitárias, desporto — amplitude de exposição social constrói resiliência para além do grupo escolar',
  'Contact teacher or pastoral lead; request observation reports; provide context from home; agree a monitoring plan':
    'Contacta o professor ou responsável pastoral; pede relatórios de observação; dá contexto de casa; combina um plano de acompanhamento',
  'Know the behavioural indicators of bullying; create a safe reporting environment; escalate quickly if suspected':
    'Conhece os indicadores comportamentais de bullying; cria um ambiente seguro para a criança reportar; age rapidamente se houver suspeita',
  'Teach conflict resolution, turn-taking, perspective-taking, and repair conversations  in response to real incidents, not abstract lectures':
    'Ensina resolução de conflitos, esperar pela vez, pôr-se no lugar do outro e conversas de reparação — em resposta a situações reais, não a lições abstratas',
  'Know the current close friendships, emerging conflicts, social hierarchy dynamics  they shift rapidly in primary school years':
    'Conhece as amizades próximas atuais, os conflitos emergentes e as dinâmicas de hierarquia social — mudam rapidamente nos anos do ensino primário',
  "Validate child's experience without demonising the other child or their parents; coach response without dictating it":
    'Validar a experiência da criança sem demonizar a outra criança ou os pais dela; orientar a resposta sem a ditar',
  'Check in: did they enjoy it? Any problems? This surfaces social concerns early and models reflective self-reporting':
    'Pergunta: gostou? Houve algum problema? Isto traz preocupações sociais à tona cedo e ensina a refletir sobre as próprias experiências',
  'Brief acknowledgment of a successful playdate maintains the reciprocal social relationship needed for future arrangements':
    'Um breve agradecimento após um encontro bem-sucedido mantém a relação social recíproca necessária para futuras combinações',
  'Navigate the social dynamics of parent relationships  cold-messaging a parent you have never spoken to requires social calibration':
    'Navegar as dinâmicas sociais das relações entre pais — enviar mensagem a um pai/mãe com quem nunca falou requer calibração social',
  'Message, call, or speak at school gate; agree date, time, duration, location, and supervision model':
    'Envia mensagem, telefona ou fala ao portão da escola; combina data, hora, duração, local e modelo de supervisão',
  "Know the visiting child's dietary restrictions; prepare snacks and food that are safe; never assume":
    'Conhecer as restrições alimentares da criança visitante; preparar snacks e comida seguros; nunca assumir',
  'Tidy play space, prepare age-appropriate snacks, have activities and materials available, manage sibling dynamics':
    'Arruma o espaço de brincar, prepara lanches adequados à idade, tem atividades e materiais disponíveis, gere a dinâmica com os irmãos',
  'Monitor conflict, boredom, and overexcitement; intervene proportionately; allow natural conflict resolution before stepping in':
    'Monitoriza conflitos, aborrecimento e excitação excessiva; intervém de forma proporcional; permite resolução natural antes de interferir',
  'Know who the current close friends are, who is causing friction, who has been asked for a playdate and not yet had one':
    'Sabe quem são os amigos próximos atuais, quem está a causar atritos e quem já foi convidado para brincar mas ainda não veio',
  'Academic, behavioural, sporting comparisons - even positive ones - create rivalry. Celebrate each child individually on their own terms.':
    'Comparações académicas, comportamentais, desportivas — mesmo positivas — criam rivalidade. Celebrar cada criança individualmente nos seus próprios termos.',
  'Deliberately engineer cooperative activities where siblings collaborate rather than compete - builds relationship foundation.':
    'Criar deliberadamente atividades cooperativas onde os irmãos colaboram em vez de competir — constrói a base da relação.',
  'Track which child received focused parental attention today - the quiet child is often the one being under-served.':
    'Registar qual criança recebeu atenção parental focada hoje — a criança quieta é frequentemente a que recebe menos.',
  'Fair does not mean equal. Each conflict requires assessing context, teaching negotiation skills, and not always intervening immediately.':
    'Justo não significa igual. Cada conflito requer avaliar contexto, ensinar competências de negociação e nem sempre intervir imediatamente.',
  'Distinguish between normal sibling friction and patterns of domination, exclusion, or cruelty that require active intervention.':
    'Distinguir entre fricção normal entre irmãos e padrões de dominação, exclusão ou crueldade que requerem intervenção ativa.',
  'Shared bedrooms need defined personal zones. Not everything should be shared. Respecting ownership teaches boundaries.':
    'Quartos partilhados precisam de zonas pessoais definidas. Nem tudo deve ser partilhado. Respeitar a propriedade ensina limites.',
  'Track what goes in and comes out of the freezer - unlabelled containers become unidentifiable after 2 weeks and get wasted.':
    'Registar o que entra e sai do congelador — recipientes sem etiqueta tornam-se não identificáveis após 2 semanas e são desperdiçados.',
  'Identify the best 2-3 hour window for batch prep - usually Sunday afternoon. Plan recipes that freeze well and reheat quickly.':
    'Identificar a melhor janela de 2–3 horas para preparação em batch — geralmente domingo à tarde. Planear receitas que congelem bem e reaqueçam rapidamente.',
  'Wash, chop, and store vegetables for the week. Prepare fruit and snack portions for lunchboxes - reduces daily morning prep time by 15 minutes.':
    'Lavar, cortar e guardar legumes para a semana. Preparar porções de fruta e snacks para lancheiras — reduz 15 minutos de preparação matinal diária.',
  'Cook double portions of 2-3 meals. Label with date, contents, and reheating instructions. Rotate stock to prevent freezer waste.':
    'Cozinhar porções duplas de 2–3 refeições. Etiquetar com data, conteúdo e instruções de reaquecimento. Rodar stock para evitar desperdício no congelador.',
  'Overnight oats, portioned cereal, boiled eggs, smoothie bags - morning breakfast should require assembly, not cooking.':
    'Aveia de véspera, cereais porcionados, ovos cozidos, sacos de smoothie — o pequeno-almoço matinal deve requerer montagem, não cozinha.',
  'A toddler and a 10-year-old have different caloric needs, portion sizes, and texture requirements  the family meal must work across this range':
    'Um bebé que começa a andar e uma criança de 10 anos têm necessidades calóricas, porções e texturas diferentes — a refeição da família tem de funcionar para todos',
  'Severe food restriction, nutritional deficiency indicators, feeding difficulties  escalate to professional input rather than managing indefinitely alone':
    'Restrições alimentares severas, sinais de deficiência nutricional, dificuldades na alimentação — pede ajuda profissional em vez de tentares gerir sozinho indefinidamente',
  'Update immediately when new reactions emerge; communicate all changes to school, holiday clubs, and all caregivers':
    'Atualizar imediatamente quando surgirem novas reações; comunicar todas as mudanças à escola, ATLs e a todos os cuidadores',
  'Introduce new vegetables, proteins, and flavour profiles gradually and strategically  dietary variety is a habit built through childhood':
    'Introduzir novos legumes, proteínas e sabores gradual e estrategicamente — a variedade alimentar é um hábito que se constrói ao longo da infância',
  'Monitor for adequate iron, calcium, omega-3, fibre, and vitamin D  especially in picky eaters and restricted diets':
    'Monitorizar ferro, cálcio, ómega-3, fibra e vitamina D adequados — especialmente em crianças seletivas e dietas restritas',
  'Assess what is running low, what is about to expire, what was bought last week but not used  prevents duplicate purchases and waste':
    'Avalia o que está a acabar, o que está prestes a expirar, o que foi comprado na semana passada mas não foi usado — evita compras duplicadas e desperdício',
  'Keep basic non-perishable backup stock: useful during illness, weather events, or supply disruption. Rotate annually':
    'Manter stock básico de não-perecíveis para emergências: útil durante doenças, intempéries ou falhas de abastecimento. Rodar anualmente',
  'Core staples that trigger immediate reorder when low: pasta, rice, tinned tomatoes, stock, nappies, formula, coffee  household-specific':
    'Básicos que devem ser repostos imediatamente quando acabam: massa, arroz, tomate em lata, caldo, fraldas, leite de fórmula, café — adaptado à tua casa',
  'Label all freezer items with date; conduct quarterly freezer audit; use oldest items first; defrost freezer annually if required':
    'Etiquetar tudo no congelador com a data; fazer auditoria trimestral; usar os mais antigos primeiro; descongelar o congelador anualmente se necessário',
  'Move older stock forward; check all expiry dates; discard anything expired; identify patterns of waste or excess purchasing':
    'Trazer stock mais antigo para a frente; verificar todos os prazos; deitar fora o que expirou; identificar padrões de desperdício ou compras em excesso',
  'Older items to front; fresh produce stored correctly by type; raw meat on bottom shelf; leftovers dated and at eye level':
    'Produtos mais antigos à frente; frescos arrumados corretamente por tipo; carne crua na prateleira de baixo; sobras datadas e à altura dos olhos',
  'Nut-free, sesame-free, egg-free classrooms - restrictions change when allergic children join. Stay current with school policy.':
    'Salas sem frutos secos, sésamo, ovos — as restrições mudam quando crianças alérgicas se juntam. Manter-se atualizado com a política da escola.',
  'Mould grows in water bottles within 48 hours if not cleaned properly - disassemble lids and seals for thorough cleaning.':
    'Bolor cresce em garrafas de água em 48 horas se não limpas corretamente — desmontar tampas e vedantes para limpeza completa.',
  'If the same item comes back untouched 3 days running, change it. Wasted food in lunchboxes is wasted money and nutrition.':
    'Se o mesmo item volta intocado 3 dias seguidos, mudar. Comida desperdiçada nas lancheiras é dinheiro e nutrição desperdiçados.',
  'Nut-free, no sweets, balanced nutrition, foods the child will actually eat - navigate restrictions while maintaining variety.':
    'Sem frutos secos, sem doces, nutrição equilibrada, comida que a criança realmente coma — navegar restrições mantendo variedade.',
  'Assemble main, snack, fruit, and drink the night before. Morning lunchbox assembly under time pressure produces poor nutrition.':
    'Montar prato principal, snack, fruta e bebida na noite anterior. Montar a lancheira de manhã sob pressão resulta em nutrição pobre.',
  'Children who get the same lunch daily start refusing to eat it - maintain a 2-week rotation of accepted options.':
    'Crianças que recebem o mesmo almoço diariamente começam a recusá-lo — manter uma rotação de 2 semanas de opções aceites.',
  'Vegetarian uncle, coeliac cousin, toddler food, nut allergy child - one meal becomes four parallel preparations.':
    'Tio vegetariano, primo celíaco, comida de criança pequena, criança com alergia a frutos secos — uma refeição torna-se quatro preparações paralelas.',
  'Who brings what, avoiding duplicates, managing transport of hot/cold food. Communication prevents 6 salads and no main course.':
    'Quem traz o quê, evitar duplicados, gerir transporte de comida quente/fria. Comunicação previne 6 saladas e nenhum prato principal.',
  'Turkey, special cakes, specific wines, dietary alternatives - popular items sell out. Order early.':
    'Peru, bolos especiais, vinhos específicos, alternativas dietéticas — itens populares esgotam. Encomendar cedo.',
  "A Christmas dinner requires 3-day preparation timeline. Without backward planning, the turkey isn't ready when guests arrive.":
    'Um jantar de Natal requer cronograma de preparação de 3 dias. Sem planeamento para trás, o peru não está pronto quando os convidados chegam.',
  'Christmas dinner, birthday meals, Easter, religious celebrations - each requires menu planning, shopping lists, and timing plans.':
    'Jantar de Natal, refeições de aniversário, Páscoa, celebrações religiosas — cada um requer planeamento de menu, lista de compras e cronograma.',
  'Crackers, candles, napkins, foil, cling film, bin bags - running out mid-event preparation requires an emergency shop.':
    'Biscoitos, velas, guardanapos, papel de alumínio, película, sacos de lixo — ficar sem a meio da preparação requer compra de emergência.',
  "Allergies, intolerances, preferences, growth nutritional needs, school lunchbox allergen rules  the mental model of 'who can eat what' is a significant invisible layer":
    "Alergias, intolerâncias, preferências, necessidades nutricionais de crescimento, regras de alergénios das lancheiras — o modelo mental de 'quem pode comer o quê' é uma camada invisível significativa",
  'Late collection days, activity nights, solo-parent evenings - plan quick meals or defrost batch-cooked meals for these slots specifically.':
    'Dias de recolha tardia, noites de atividades, noites de progenitor solo — planear refeições rápidas ou descongelar batch cooking para estes horários especificamente.',
  'Identify use-first items, expiry dates, frozen protein available  plan around what already exists before generating a shopping list':
    'Identificar itens para usar primeiro, datas de validade, proteína congelada disponível — planear à volta do que já existe antes de gerar lista de compras',
  'Rotate protein sources, include adequate vegetables, maintain iron and calcium for growing children  this is nutrition planning, not just recipe selection':
    'Rodar fontes de proteína, incluir legumes suficientes, manter ferro e cálcio para crianças em crescimento — isto é planeamento nutricional, não apenas escolher receitas',
  'Late work nights, sports evenings, playdates, and early school pick-ups require different meal complexity levels  plan meals to match':
    'Noites de trabalho tardio, treinos, visitas de amigos e idas cedo à escola exigem refeições com níveis de complexidade diferentes — planeia a refeição a condizer',
  'The plan only functions if both adults know it  post on fridge or shared app; brief verbally if complex':
    'O plano só funciona se ambos os adultos o conhecerem — afixar no frigorífico ou app partilhada; briefar verbalmente se complexo',
  'Concrete daily plan including at least 2 batch/quick meals for high-stress evenings; include at least 1 new recipe per week for dietary variety':
    'Plano diário concreto com pelo menos 2 refeições rápidas ou em lote para noites stressantes; incluir pelo menos 1 receita nova por semana para variedade',
  'Map each recipe to ingredients; subtract items already in stock; organise list by store section for efficient shopping':
    'Mapear cada receita para os ingredientes; subtrair o que já existe em casa; organizar a lista por secção da loja para compras eficientes',
  'Roast chicken becomes sandwich filling, curry becomes lunch portions. Intentional leftover planning reduces food waste and lunch prep time.':
    'Frango assado torna-se recheio de sandwich, caril torna-se porções de almoço. Planeamento intencional de sobras reduz desperdício e tempo de preparação.',
  'What was consistently left uneaten? What was wasted? Feed directly into plan adjustments  food waste is always a planning failure, not a shopping failure':
    'O que ficou sistematicamente por comer? O que foi para o lixo? Usa essa informação para ajustar o plano — o desperdício alimentar é sempre uma falha de planeamento, não de compras',
  'Baby food, toddler portions, older child preferences, adult meals - one cooking session often produces 2-3 meal variations.':
    'Comida de bebé, porções para criança, preferências do mais velho, refeições de adulto — uma sessão de cozinha produz frequentemente 2–3 variações.',
  '30 extra minutes now saves 30 minutes on a future crisis evening  invest in batch cooking when the schedule is lighter':
    '30 minutos extra agora poupam 30 minutos numa futura noite de crise — investir em batch cooking quando o horário é mais leve',
  'Clean as you go; post-meal kitchen clean-down: surfaces wiped, utensils washed, hob and splashbacks cleaned':
    'Limpa à medida que cozinhas; limpeza pós-refeição: bancadas limpas, utensílios lavados, placa e salpicos limpos',
  'Evening meals requiring defrosted protein must be actioned 68 hours ahead  failure to do this collapses the evening plan at the worst time':
    'Refeições da noite que requerem proteína descongelada devem ser preparadas 6–8 horas antes — falhar colapsa o plano da noite na pior altura',
  "Cook a complete meal meeting dietary requirements, correct portions, ready on time for children's hunger and bedtime schedule":
    'Cozinhar refeição completa que cumpra requisitos dietéticos, porções corretas, pronta a tempo para a fome das crianças e horário de deitar',
  'Present food positively; avoid short-order cooking but acknowledge legitimate preferences; maintain long-term dietary broadening strategy':
    'Apresentar a comida de forma positiva; evitar cozinhar a pedido mas reconhecer preferências legítimas; manter uma estratégia de longo prazo de diversificação alimentar',
  'Mealtimes are an emotional flashpoint  manage conflict, food refusal, sibling dynamics without creating negative food associations':
    'As refeições são um ponto de conflito emocional — gerir conflito, recusa alimentar, dinâmicas entre irmãos sem criar associações negativas com a comida',
  'Dishes, surfaces, floor under highchair, hob, splashbacks - delayed cleanup compounds and becomes overwhelming. Same-session cleaning prevents this.':
    'Louça, superfícies, chão debaixo da cadeira alta, placa, respingos — limpeza adiada acumula e torna-se avassaladora. Limpar na mesma sessão previne isto.',
  'Daily assembly: nutritional content, school allergen policy compliance, child preference management, variety rotation, portion sizing':
    'Montagem diária: conteúdo nutricional, conformidade com a política de alergénios da escola, gestão de preferências, rotação de variedade, porções adequadas',
  "Hot food hot, cold food cold; appropriate cutlery, portion size, and presentation for each child's developmental stage":
    'Comida quente quente, comida fria fria; talheres, porções e apresentação adequados à fase de desenvolvimento de cada criança',
  'Cool promptly, cover correctly, refrigerate within 2 hours, label with date  food safety is not optional; eaten within 23 days':
    'Arrefecer prontamente, cobrir corretamente, refrigerar dentro de 2 horas, etiquetar com data — segurança alimentar não é opcional; consumir em 2–3 dias',
  'Interior racks, oven glass, hob burners  burnt residue builds into a fire risk and affects cooking performance':
    'Grelhas interiores, vidro do forno, queimadores — resíduos queimados acumulam risco de incêndio e afetam desempenho de cozinha',
  'Full dishwasher left loaded prevents re-loading  a 5-minute task that blocks the entire kitchen cycle if deferred':
    'Máquina de lavar loiça cheia e não descarregada impede novo carregamento — tarefa de 5 minutos que bloqueia todo o ciclo da cozinha se adiada',
  "Wooden items, sharp knives, non-stick pans, children's plastic items  wash separately to prevent damage":
    'Itens de madeira, facas afiadas, frigideiras antiaderentes, plásticos de crianças — lavar separadamente para evitar danos',
  'Correct loading, appropriate cycle selected, dishwasher salt and rinse aid maintained, filter cleaned monthly':
    'Carregamento correto, ciclo adequado selecionado, sal e abrilhantador mantidos em dia, filtro limpo mensalmente',
  'Check salt and rinse aid weekly; clean filter monthly; run an empty hot wash with dishwasher cleaner quarterly':
    'Verificar sal e abrilhantador semanalmente; limpar o filtro mensalmente; correr uma lavagem a vazio com produto de limpeza trimestralmente',
  'Use-by dates are safety critical (unlike best-before). Cooking with expired raw meat or dairy risks food poisoning.':
    'Datas de consumo são críticas de segurança (ao contrário de consumo preferencial). Cozinhar com carne crua ou laticínios expirados arrisca intoxicação alimentar.',
  'Defrost in fridge overnight, not on counter. Microwave defrost only if cooking immediately. Improper defrosting is a food poisoning risk.':
    'Descongelar no frigorífico durante a noite, não no balcão. Descongelamento no micro-ondas só se cozinhar imediatamente. Descongelamento impróprio é risco de intoxicação.',
  'Handwashing before food prep, between raw and cooked food handling, after touching bins or pets. Especially critical with young children helping.':
    'Lavar mãos antes de preparar comida, entre manuseamento de cru e cozinhado, após tocar em caixotes ou animais. Especialmente crítico com crianças pequenas a ajudar.',
  'Fridge 1-5°C, freezer -18°C. Temperature drift causes spoilage and food safety risk. Check thermometer daily.':
    'Frigorífico 1–5°C, congelador -18°C. Variação de temperatura causa deterioração e risco alimentar. Verificar termómetro diariamente.',
  'Sponges every 1-2 weeks, cloths daily in hot wash, chopping boards when scored or stained. These are bacterial reservoirs.':
    'Esponjas a cada 1–2 semanas, panos diariamente em lavagem quente, tábuas quando riscadas ou manchadas. São reservatórios bacterianos.',
  'Maintain compost caddy, liner supply, and regular emptying cadence; understand what can and cannot go in the food waste bin':
    'Manter o balde de compostagem, stock de sacos e ritmo regular de esvaziamento; saber o que pode e não pode ir para o balde dos resíduos orgânicos',
  'Bread, milk, bananas, cooked meals - most foods freeze well if caught before expiry. Label with date and contents.':
    'Pão, leite, bananas, refeições cozinhadas — a maioria dos alimentos congela bem se apanhados antes da validade. Etiquetar com data e conteúdo.',
  "Daily fridge awareness: what must be used today, what can be stretched to tomorrow, what needs to be incorporated into that evening's meal":
    'Consciência diária do frigorífico: o que deve ser usado hoje, o que pode esticar até amanhã, o que precisa de ser incorporado na refeição da noite',
  'Check fridge every 2-3 days and build next meal around what needs using. This is the single most effective waste reduction strategy.':
    'Verificar frigorífico a cada 2–3 dias e construir próxima refeição à volta do que precisa de ser usado. Esta é a estratégia mais eficaz de redução de desperdício.',
  'Serve smaller portions with option for seconds. Children who serve themselves waste less than those given adult-sized portions.':
    'Servir porções menores com opção de repetir. Crianças que se servem desperdiçam menos do que as que recebem porções de adulto.',
  "What was consistently not eaten? What rotted before use? This data directly improves next week's plan  waste is a planning diagnostic":
    'O que não foi comido consistentemente? O que apodreceu antes de ser usado? Estes dados melhoram diretamente o plano da semana seguinte — desperdício é um diagnóstico de planeamento',
  'Beyond emptying - remove, scrub, disinfect, and dry the bin. Particularly important in warm months when decomposition accelerates.':
    'Além de esvaziar — remover, esfregar, desinfetar e secar o caixote. Particularmente importante nos meses quentes quando a decomposição acelera.',
  'Pull out fridge, oven, and washing machine. Clean accumulated debris, check for leaks, pest evidence, or mould.':
    'Puxar frigorífico, forno e máquina de lavar. Limpar detritos acumulados, verificar fugas, evidência de pragas ou bolor.',
  'Remove racks, soak in degreaser, scrub oven interior. Burned-on residue is a fire risk and affects food taste.':
    'Remover grelhas, demolhar em desengordurante, esfregar interior do forno. Resíduos queimados são risco de incêndio e afetam o sabor da comida.',
  'Hard water areas require monthly descaling - limescale reduces appliance efficiency and lifespan.':
    'Zonas de água dura requerem descalcificação mensal — calcário reduz eficiência e vida útil dos eletrodomésticos.',
  'Check every tin, jar, and packet for expiry dates. Reorganise by category and frequency of use. Front-load items expiring soon.':
    'Verificar cada lata, frasco e pacote para datas de validade. Reorganizar por categoria e frequência de uso. Colocar à frente os que expiram em breve.',
  'Time vs. cost vs. quality tradeoff; delivery slots require 23 days advance booking for good availability':
    'Tradeoff tempo vs. custo vs. qualidade; slots de entrega requerem 2–3 dias de reserva antecipada para boa disponibilidade',
  'Navigate efficiently; handle product substitutions sensibly; resist impulse purchases outside the plan; check fresh produce quality':
    'Ser eficiente na loja; lidar com substituições de forma sensata; resistir a compras por impulso fora do plano; verificar a qualidade dos frescos',
  'Merge meal plan requirements with ad-hoc household needs; sequence by store layout or delivery platform category for efficiency':
    'Juntar os requisitos do plano de refeições com necessidades avulsas da casa; organizar pela disposição da loja ou categorias da plataforma de entrega para ser mais eficiente',
  'Check fruit, vegetables, meat, and fish for quality before purchasing  poor decisions at this stage cascade into meal failures':
    'Verificar qualidade de fruta, legumes, carne e peixe antes de comprar — más decisões nesta fase resultam em falhas nas refeições',
  'Small shops for fresh produce, bread, milk, or forgotten items  these are real time-costs that should be noted and minimised by better planning':
    'Idas à loja para frescos, pão, leite ou itens esquecidos — são custos de tempo reais que devem ser notados e minimizados com melhor planeamento',
  'Log grocery cost; flag category creep; identify where meal planning decisions are driving overspend':
    'Registar o custo das compras; sinalizar derrapagens por categoria; identificar onde o plano de refeições está a provocar gastos a mais',
  'Fresh produce to fridge promptly; raw meat on bottom shelf; freezer items labelled with date; pantry organised front-to-back by expiry':
    'Frescos para o frigorífico de imediato; carne crua na prateleira de baixo; congelados etiquetados com data; despensa organizada da frente para trás por validade',
  'Children hide food, tissues, and art projects in unexpected places - a weekly sweep prevents hygiene issues.':
    'As crianças escondem comida, lenços e projetos de arte em sítios inesperados — uma varredura semanal previne problemas de higiene.',
  'Plastic toys in warm soapy water, soft toys in washing machine. Particularly important during illness seasons.':
    'Brinquedos de plástico em água quente com sabão, peluches na máquina de lavar. Particularmente importante durante épocas de doença.',
  "Define what tidy means for each child's age - a 3-year-old cannot organise a bookshelf but can put toys in a box.":
    'Definir o que arrumado significa para cada idade — uma criança de 3 anos não pode organizar uma estante mas pode pôr brinquedos numa caixa.',
  'Store 50% of toys and rotate monthly - reduces mess, increases play value, and makes tidying manageable.':
    'Guardar 50% dos brinquedos e rodar mensalmente — reduz desarrumação, aumenta valor de brincadeira e torna a arrumação gerível.',
  'Guide children through sorting toys into keep, donate, and bin categories - this is a teaching moment about ownership and organisation.':
    'Guiar as crianças na triagem de brinquedos entre manter, doar e deitar fora — é um momento de aprendizagem sobre propriedade e organização.',
  'After every meal: remove crumbs, wipe spills, clean food prep areas  5 minutes now prevents 30 minutes of baked-on build-up':
    'Após cada refeição: remover migalhas, limpar derrames, limpar áreas de preparação — 5 minutos agora previnem 30 minutos de acumulação cozida',
  'Shoes, school bags, coats, mail, and delivered packages  front-of-house chaos compounds daily if not addressed':
    'Sapatos, mochilas, casacos, correio e encomendas — o caos da entrada acumula diariamente se não for tratado',
  "Agree what 'tidy enough for tomorrow' means  ambiguity creates conflict when adults have different thresholds and one silently absorbs the gap":
    "Acordar o que 'arrumado suficiente para amanhã' significa — ambiguidade cria conflito quando adultos têm limiares diferentes e um absorve silenciosamente a diferença",
  'Monitor kitchen bin capacity; empty before overflow  this is a simple task that consistently becomes an argument about who noticed it first':
    'Monitorizar capacidade do caixote da cozinha; esvaziar antes de transbordar — tarefa simples que consistentemente se torna discussão sobre quem reparou primeiro',
  "Children's toilet hygiene requires adult oversight; spot-clean seat, rim, and floor around base as needed between weekly deep cleans":
    'Higiene da sanita das crianças requer supervisão adulta; limpar assento, borda e chão à volta conforme necessário entre limpezas profundas semanais',
  'End-of-day household reset: direct children to participate at age-appropriate level; model the behaviour you want to establish as habit':
    'Arrumação da casa ao fim do dia: orienta as crianças a participar conforme a idade; mostra o comportamento que queres que se torne hábito',
  'Door handles, light switches, remote controls, toilet flush, taps. During vomiting bugs or flu, sanitisation frequency prevents household-wide infection.':
    'Puxadores, interruptores, comandos, autoclismo, torneiras. Durante gastroenterites ou gripe, frequência de desinfeção previne infeção de toda a casa.',
  'Children create multiple spot-clean events per day; immediate response on upholstery and carpets prevents permanent staining':
    'Com crianças, manchas novas aparecem várias vezes ao dia — limpa logo em estofos e carpetes para não ficarem permanentes',
  'Food residue on chairs is a persistent sticky buildup; wipe seat padding and backs as well as the table surface':
    'Restos de comida nas cadeiras criam uma acumulação pegajosa persistente; limpar assentos, costas e superfície da mesa',
  'Mud, rain, leaves, grit - entrance floors need daily attention to prevent dirt being tracked through the house.':
    'Lama, chuva, folhas, areia — chãos da entrada precisam de atenção diária para evitar que a sujidade se espalhe pela casa.',
  "The hallway is the household's buffer zone. A cluttered entrance creates stress at every arrival and departure.":
    'O hall é a zona tampão da casa. Uma entrada desarrumada cria stress em cada chegada e saída.',
  'Every item needs a home. Without designated storage, coats pile on banisters and keys become a daily search.':
    'Cada item precisa de um lugar. Sem arrumação designada, casacos acumulam-se nos corrimãos e as chaves tornam-se uma busca diária.',
  'Boot tray in winter, doormat maintenance, umbrella stand - seasonal systems prevent seasonal cleaning crises.':
    'Tabuleiro para botas no inverno, manutenção do tapete de entrada, suporte para chapéus de chuva — sistemas sazonais evitam crises de limpeza sazonais.',
  'Post, packages, school bags, shopping - everything that enters the house needs immediate routing to its correct location.':
    'Correio, encomendas, mochilas da escola, compras — tudo o que entra em casa precisa de ser encaminhado imediatamente para o sítio correto.',
  'High-touch surfaces in the entrance are the primary vector for bringing external germs into the household.':
    'As superfícies de contacto frequente na entrada são o principal vetor de entrada de germes externos na casa.',
  'Online shopping packaging, cereal boxes, and delivery cardboard accumulates fast  break down, store appropriately, include in recycling':
    'Embalagens de compras online, caixas de cereais e cartão de entregas acumulam-se depressa — desmontar, guardar devidamente e incluir na reciclagem',
  'Empty kitchen bin before collection day; bathroom bins weekly; nappy bins daily if applicable':
    'Esvaziar caixote da cozinha antes do dia da recolha; caixotes da casa de banho semanalmente; caixote das fraldas diariamente, se aplicável',
  'Correct bins to the kerb the evening before collection; retrieve same day to prevent cluttering driveway and road':
    'Colocar os contentores corretos na rua na véspera da recolha; recolher no mesmo dia para não entulhar a entrada e a estrada',
  'Contamination degrades recycling streams  know the specific rules for your council; label internal recycling bins if needed':
    'A contaminação degrada os fluxos de reciclagem — conhecer as regras específicas da junta de freguesia; etiquetar os caixotes de reciclagem internos se necessário',
  'Know which bin is collected which week; collection schedules change over bank holidays  missed collection compounds to an overflowing crisis quickly':
    'Saber qual contentor é recolhido em que semana; os horários mudam nos feriados — falhar uma recolha transforma-se rapidamente numa crise de lixo a transbordar',
  'Toothpaste splatter on mirror, soap scum on taps, limescale on basin fixtures  requires descaling product in hard water areas':
    'Salpicos de pasta de dentes no espelho, resíduos de sabão nas torneiras, calcário nos acessórios do lavatório — requer produto anticalcário em zonas de água dura',
  'Soap scum on shower screen, mould-prevention spray on tile grout, clean showerhead limescale  full wet-area clean':
    'Resíduos de sabão no resguardo, spray anti-bolor nas juntas dos azulejos, descalcificar o chuveiro — limpeza completa da zona húmida',
  'Bathroom bins fill quickly and are commonly forgotten; check weekly minimum; more frequently during nappy stage or illness':
    'Os caixotes da casa de banho enchem depressa e são frequentemente esquecidos; verificar semanalmente no mínimo; com mais frequência na fase das fraldas ou durante doenças',
  'Check and replace: toilet paper, hand soap, shampoo, conditioner, toothpaste, bath products, clean towels  ongoing background inventory tracking':
    'Verificar e repor: papel higiénico, sabonete, champô, amaciador de cabelo, pasta de dentes, produtos de banho, toalhas limpas — inventário contínuo em segundo plano',
  'Assign a day and time; ensure all cleaning products are stocked before the clean begins  mid-clean supply discovery is a common interruption':
    'Definir dia e hora; garantir que todos os produtos de limpeza estão em stock antes de começar — descobrir que falta algo a meio é uma interrupção frequente',
  'Full toilet clean with correct disinfectant; under-rim is the most critical hygiene zone and the most commonly missed':
    'Limpeza completa da sanita com desinfetante correto; debaixo do rebordo é a zona de higiene mais crítica e a mais frequentemente esquecida',
  'Bath mats require weekly washing; hand towels should be rotated 2x per week in households with young children':
    'Os tapetes de banho precisam de lavagem semanal; as toalhas de mão devem ser trocadas 2x por semana em casas com crianças pequenas',
  'Wet floors + children + socks = slip risk and mop-footprint frustration  time mopping to allow proper drying':
    'Chão molhado + crianças + meias = risco de escorregar e frustração com pegadas — programar a limpeza do chão para permitir secagem adequada',
  'Toys, shoes, furniture items temporarily relocated  vacuuming or mopping around obstacles is ineffective':
    'Brinquedos, sapatos, peças de mobiliário temporariamente deslocadas — aspirar ou lavar o chão à volta de obstáculos é ineficaz',
  'Sweep loose debris first; mop with product appropriate for the floor material (wood, tile, vinyl  all different requirements)':
    'Varrer detritos soltos primeiro; lavar com produto adequado ao material do piso (madeira, azulejo, vinil — todos têm requisitos diferentes)',
  'Under the dining table and beneath the fridge and dishwasher accumulate food debris rapidly  include in weekly cycle':
    'Debaixo da mesa de jantar e dos eletrodomésticos da cozinha acumulam-se restos de comida rapidamente — incluir no ciclo semanal',
  'Work methodically; edges and corners need specific attention; stairs require dedicated time and technique':
    'Trabalhar metodicamente; cantos e bordas precisam de atenção especial; escadas exigem tempo e técnica dedicados',
  'Monthly filter clean, quarterly spray arm descale. Door edges and seal accumulate food debris that causes odour.':
    'Limpeza mensal do filtro, remoção de calcário dos braços aspersores trimestralmente. Os rebordes da porta e a vedação acumulam resíduos de comida que causam mau cheiro.',
  'Grease-laden filters are a fire risk and reduce extraction efficiency. Clean monthly if cooking frequently.':
    'Filtros com acumulação de gordura representam risco de incêndio e reduzem a eficiência da extração. Limpar mensalmente se se cozinhar com frequência.',
  'Dusty coils increase energy consumption. Worn door seals cause temperature loss. Both reduce appliance lifespan.':
    'Serpentinas com pó aumentam o consumo energético. Vedações da porta desgastadas causam perda de temperatura. Ambos reduzem a vida útil do eletrodoméstico.',
  'Run empty hot cycle with machine cleaner monthly. Clean door seal where mould, hair, and debris accumulate.':
    'Executar um ciclo quente vazio com produto de limpeza da máquina mensalmente. Limpar a vedação da porta onde se acumulam bolor, cabelos e detritos.',
  'Ice buildup reduces efficiency. Annual defrost, inventory check, and interior clean. Coordinate with low stock levels.':
    'A acumulação de gelo reduz a eficiência. Descongelamento anual, verificação do inventário e limpeza interior. Coordenar com níveis baixos de stock.',
  'Replace filter, run cycle to verify function, update maintenance log with date  prevents the interval drifting through vague memory':
    'Substituir o filtro, executar um ciclo para verificar o funcionamento, atualizar o registo de manutenção com a data — evita que o intervalo se desvie por memória vaga',
  'HVAC filter, range hood grease filter, cooker hood charcoal filter, water filter, vacuum bag/filter, dishwasher filter, washing machine drum  each has a different interval':
    'Filtro de climatização, filtro de gordura do exaustor, filtro de carvão, filtro de água, saco/filtro do aspirador, filtro da máquina de lavar loiça, tambor da máquina de roupa — cada um tem um intervalo diferente',
  'Buy replacements before the current filter is blocked  filter performance degrades gradually but the impact compounds over time':
    'Comprar substitutos antes de o filtro atual ficar bloqueado — o desempenho do filtro degrada-se gradualmente mas o impacto acumula-se com o tempo',
  'Correct filter sizes and specifications vary by appliance model  record in household maintenance log to avoid incorrect purchases':
    'Os tamanhos e especificações corretas dos filtros variam por modelo de eletrodoméstico — registar no registo de manutenção da casa para evitar compras incorretas',
  'HVAC: 3 months. Range hood: 36 months. Water filter: 6 months. Washing machine: monthly drum clean. Smoke detectors: annual battery':
    'AVAC: 3 meses. Exaustor: 36 meses. Filtro de água: 6 meses. Máquina de lavar: limpeza mensal do tambor. Detetores de fumo: bateria anual',
  'Mould spores cause respiratory illness, especially in children. Bedroom mould is not cosmetic - it is a health emergency requiring immediate root-cause resolution.':
    'Os esporos de bolor causam doenças respiratórias, especialmente em crianças. O bolor no quarto não é cosmético — é uma emergência de saúde que requer resolução imediata da causa raiz.',
  'Surface: anti-mould product and ventilation; persistent/structural: landlord notification or damp surveyor  treating symptom without cause will fail':
    'Superficial: produto anti-bolor e ventilação; persistente/estrutural: notificar o senhorio ou chamar perito em humidades — tratar o sintoma sem a causa vai falhar',
  'Open bathroom window post-shower; run extractor fan during and 15 minutes post-shower; move large furniture from external walls':
    'Abrir a janela da casa de banho depois do banho; ligar o extrator durante e 15 minutos após o banho; afastar móveis grandes das paredes exteriores',
  'Children spend 10+ hours in their bedroom; mould in sleeping rooms is a significant respiratory health concern  higher priority zone':
    'As crianças passam mais de 10 horas no quarto; bolor nos quartos é uma preocupação respiratória séria — zona de prioridade elevada',
  'Look for: black spotting, grey-green patches, musty smell, peeling paint, discolouration near vents or windows':
    'Procurar: pontos pretos, manchas cinza-esverdeadas, cheiro a mofo, tinta a descascar, descoloração perto de ventilações ou janelas',
  'Bathrooms, window sills, behind large furniture on external walls, loft hatch surround, under kitchen sink, utility room  know your home':
    'Casas de banho, peitoris, atrás de móveis grandes em paredes exteriores, zona do sótão, debaixo do lava-loiça, lavandaria — conhece a tua casa',
  'Surface mould (cleaning issue) vs. structural damp (building issue) vs. condensation (ventilation issue)  different causes require different solutions':
    'Bolor superficial (problema de limpeza) vs. humidade estrutural (problema de construção) vs. condensação (problema de ventilação) — causas diferentes exigem soluções diferentes',
  'Steel wool and expanding foam around pipe entries, gaps under doors, loft hatch seals, cavity wall vents  physical barrier is the most effective prevention':
    'Palha de aço e espuma expansiva à volta de entradas de tubagens, frestas debaixo das portas, vedantes do sótão, ventilações de paredes — a barreira física é a prevenção mais eficaz',
  'Book a qualified contractor; prepare the home per their instructions; follow the post-treatment protocol and re-inspection schedule':
    'Marca um técnico qualificado; prepara a casa conforme as instruções; segue o protocolo pós-tratamento e o calendário de reinspeção',
  'Airtight containers for all dry goods; no open packets; lift and clean under all appliances  passive prevention through environment design':
    'Recipientes herméticos para todos os alimentos secos; nenhum pacote aberto; levantar e limpar debaixo de todos os eletrodomésticos — prevenção passiva através do desenho do ambiente',
  'Standing water in plant pots, gutters, or drains breeds mosquitoes; decaying wood or compost near the building attracts rodents':
    'Água estagnada em vasos, caleiras ou ralos cria mosquitos; madeira a apodrecer ou compostagem junto ao edifício atrai roedores',
  'First mouse dropping, ant trail, or wasp nest  act within 48 hours; delay gives the population time to establish and multiply':
    'Primeiro dejeto de rato, rasto de formigas ou ninho de vespas — agir dentro de 48 horas; o atraso dá tempo à população para se estabelecer e multiplicar',
  'Autumn: mice and rats. Spring: ants and earwigs. Summer: wasps and flies. Winter: silverfish and moths. Proactive blocking is far cheaper than reactive treatment':
    'Outono: ratos. Primavera: formigas e bichos-da-conta. Verão: vespas e moscas. Inverno: traças-prateadas e traças. A prevenção é muito mais barata que o tratamento reativo',
  'Full interior clean of each appliance; remove fridge shelves and drawers; degrease oven interior; descale microwave':
    'Limpeza interior completa de cada eletrodoméstico; remover prateleiras e gavetas do frigorífico; desengordurar o forno; descalcificar o micro-ondas',
  'Glass cleaned with streak-free solution; window frames including tracks and seals  condensation build-up in tracks promotes mould':
    'Vidros limpos com produto sem riscos; caixilhos incluindo calhas e vedantes — a acumulação de condensação nas calhas promove bolor',
  'Identify every task not covered in weekly cleaning: behind appliances, inside cupboards, under beds, skirting boards, light fixtures, tops of wardrobes':
    'Identificar todas as tarefas que a limpeza semanal não cobre: atrás dos eletrodomésticos, dentro dos armários, debaixo das camas, rodapés, candeeiros, cima dos roupeiros',
  'Work systematically from ceiling to floor in each zone; clean inside storage before cleaning surfaces; move furniture to clean behind':
    'Trabalhar sistematicamente do teto ao chão em cada zona; limpar dentro das arrumações antes das superfícies; afastar móveis para limpar atrás',
  'Mould behind furniture, cracks in grout, worn seals, evidence of pest activity  add immediately to maintenance action queue':
    'Bolor atrás de móveis, fissuras nas juntas, vedações desgastadas, evidências de pragas — adicionar imediatamente à fila de ações de manutenção',
  'Oven cleaner, limescale remover, mould spray, grout cleaner, upholstery cleaner, microfibre cloths  confirm stock before the morning of the clean':
    'Limpa-fornos, anticalcário, spray anti-bolor, limpa-juntas, limpa-estofos, panos de microfibra — confirmar stock antes da manhã da limpeza',
  'Vacuum all cushions and crevices. Spot-treat stains. Consider professional steam cleaning annually for high-use sofas.':
    'Aspirar todas as almofadas e fendas. Tratar manchas pontualmente. Considerar limpeza profissional a vapor anualmente para sofás de uso intensivo.',
  'Rotate every 3 months, flip if double-sided. Uneven wear creates sleep quality issues and shortens mattress lifespan.':
    'Rodar a cada 3 meses, virar se for de dupla face. O desgaste desigual cria problemas na qualidade do sono e encurta a vida útil do colchão.',
  'Carpet beetles and clothes moths cause progressive damage invisible until severe. Check dark undisturbed areas.':
    'Besouros de tapete e traças da roupa causam danos progressivos invisíveis até serem graves. Verificar zonas escuras e pouco perturbadas.',
  'Book professional cleaning for hallways, living room, and stairs. Children and pets accelerate carpet degradation.':
    'Marcar limpeza profissional para corredores, sala de estar e escadas. Crianças e animais de estimação aceleram a degradação das carpetes.',
  'Apply fabric protector to sofa arms, dining chairs, and car seats after cleaning. Prevention is cheaper than replacement.':
    'Aplicar protetor de tecido nos braços do sofá, cadeiras de jantar e assentos do carro após a limpeza. A prevenção é mais barata do que a substituição.',
  'Pet households need specialist cleaning. Standard products mask rather than eliminate pet odour from upholstery.':
    'Casas com animais de estimação precisam de limpeza especializada. Os produtos normais disfarçam em vez de eliminar o odor dos animais do estofado.',
  'Persistent condensation causes wood rot in frames and mould on seals. Identify cause: inadequate ventilation, failed double glazing, or humidity.':
    'A condensação persistente causa apodrecimento da madeira nas caixilharias e bolor nas vedações. Identificar a causa: ventilação inadequada, vidro duplo comprometido ou humidade.',
  'Window tracks accumulate dirt, dead insects, and mould - clean with a brush and vacuum before wiping surfaces.':
    'As calhas das janelas acumulam sujidade, insetos mortos e bolor — limpar com escova e aspirador antes de passar um pano nas superfícies.',
  "While windows are exposed, clean the surrounding hardware. Dusty blinds redistribute dust every time they're adjusted.":
    'Enquanto as janelas estão expostas, limpar os acessórios envolventes. Os estores empoeirados redistribuem o pó sempre que são ajustados.',
  'Upper floor windows require professional access equipment - book quarterly and confirm insurance and access arrangements.':
    'As janelas dos andares superiores requerem equipamento de acesso profissional — marcar trimestralmente e confirmar seguro e condições de acesso.',
  'Limescale on shower glass requires specific product - weekly maintenance wipe prevents quarterly heavy descaling.':
    'O calcário no vidro do duche requer produto específico — uma limpeza de manutenção semanal evita uma remoção pesada de calcário trimestral.',
  'Failed seals cause condensation between panes and heat loss. Early identification prevents costly full-window replacement.':
    'Vedações danificadas causam condensação entre os vidros e perda de calor. A identificação precoce evita a substituição dispendiosa de toda a janela.',
  'Matched sets together; towels folded consistently; labels if needed  accessible in the dark on demand is the test':
    'Conjuntos combinados juntos; toalhas dobradas de forma consistente; etiquetas se necessário — o teste é estar acessível no escuro e a qualquer momento',
  'Mattress protectors washed monthly; having a spare per bed enables same-day replacement after an accident without waiting for laundry':
    'Protetores de colchão lavados mensalmente; ter um suplente por cama permite substituição no mesmo dia após um acidente sem esperar pela lavagem',
  'Pillows accumulate dust mites rapidly  covers weekly in the main wash; the pillows themselves on a hot monthly cycle':
    'As almofadas acumulam ácaros rapidamente — capas semanalmente na lavagem principal; as próprias almofadas num ciclo quente mensal',
  'Switch from heavy winter to lighter summer duvet at season transition; retrieve correct tog from storage; check for odour or damage':
    'Trocar o edredão pesado de inverno pelo mais leve de verão na mudança de estação; buscar o correto da arrumação; verificar cheiro ou danos',
  "Children's bedding requires more frequent changing due to illness, sweating, and accidents  maintain per-bed awareness across the household":
    'A roupa de cama das crianças requer mudança mais frequente devido a doenças, transpiração e acidentes — manter consciência por cama em toda a casa',
  'Is the garment worth repairing? Cost of repair vs. replacement. Sentimental value vs. practical value. Make the decision promptly rather than storing damaged items indefinitely.':
    'A peça de roupa vale a pena ser reparada? Custo da reparação vs. substituição. Valor sentimental vs. valor prático. Tomar a decisão rapidamente em vez de guardar peças danificadas indefinidamente.',
  'Identify items requiring professional cleaning, find reliable dry cleaner, manage drop-off/pickup cycle, check items on return.':
    'Identificar peças que requerem limpeza profissional, encontrar lavandaria a seco fiável, gerir o ciclo de entrega/levantamento, verificar as peças na devolução.',
  'Quality shoe repair extends life of good shoes by years. Find a cobbler. Allow 1 week turnaround.':
    'A reparação de calçado de qualidade prolonga a vida de bons sapatos em anos. Encontrar um sapateiro. Contar com 1 semana de prazo.',
  'Basic sewing kit and ability to make small repairs extends garment life significantly. A missing button makes a shirt unwearable.':
    'Um kit básico de costura e a capacidade de fazer pequenos arranjos prolonga significativamente a vida das peças de roupa. Um botão em falta torna uma camisa inutilizável.',
  'Hems, waist adjustments, zip replacements. Find a reliable alterations service. Budget 1-2 weeks turnaround.':
    'Bainhas, ajustes de cintura, substituição de fechos. Encontrar um serviço de arranjos fiável. Contar com 1-2 semanas de prazo.',
  "Work shirts, school shirts, special occasion items  batch and stage to avoid ironing everything urgently the morning it's needed":
    'Camisas de trabalho, camisas da escola, peças para ocasiões especiais — engomar em lote e por fases para evitar engomar tudo urgentemente na manhã em que é preciso',
  'Ironed items left in a pile lose effect within hours  immediate hanging or flat folding is required for the task to have had any value':
    'Peças engomadas deixadas numa pilha perdem o efeito em poucas horas — pendurar imediatamente ou dobrar bem é necessário para a tarefa ter algum valor',
  'Descale iron regularly, clean soleplate, check ironing board cover. A faulty iron damages clothes.':
    'Remover o calcário do ferro regularmente, limpar a base, verificar a cobertura da tábua de engomar. Um ferro defeituoso danifica a roupa.',
  "Not everything needs ironing. Prioritise visible items and accept that children's casual clothes rarely require pressing.":
    'Nem tudo precisa de ser engomado. Dar prioridade às peças visíveis e aceitar que a roupa casual das crianças raramente precisa de ser passada a ferro.',
  'Natural fibres (linen, cotton) need high heat; synthetics and blends need low heat  errors cause irreversible damage':
    'Fibras naturais (linho, algodão) precisam de calor alto; sintéticos e misturas de calor baixo — erros causam danos irreversíveis',
  'Hanging clothes in a steamy bathroom, using a garment steamer, or tumble dryer refresh cycle can replace ironing for many items.':
    'Pendurar roupa numa casa de banho cheia de vapor, usar um vaporizador de roupa ou o ciclo de refrescar da máquina de secar pode substituir o engomar em muitas peças.',
  'Seasonal clothing, spare duvets, table linens for occasions, holiday towels, curtains  categorise before washing and packing':
    'Roupa de estação, edredões suplentes, toalhas de mesa para ocasiões, toalhas de praia, cortinas — categorizar antes de lavar e embalar',
  "'Summer clothes  ages 34' is retrievable in 6 months; 'bag' is not  labelling at packing time costs 30 seconds":
    "'Roupa de verão — idades 3–4' é recuperável em 6 meses; 'saco' não é — etiquetar no momento de embalar custa 30 segundos",
  'Cedar balls, lavender sachets, or mothballs; vacuum-pack bags for bulky items; seal completely':
    'Bolas de cedro, saquetas de alfazema ou naftalina; sacos de vácuo para peças volumosas; selar completamente',
  'Avoid under-stairs damp areas; loft storage requires insulation and rodent checks; add a silica gel packet to sealed bags':
    'Evitar zonas húmidas debaixo das escadas; arrumação no sótão exige isolamento e verificação de roedores; juntar um saqueta de sílica gel aos sacos selados',
  'Storing dirty textiles invites moth damage, permanent staining, mould, and odour  wash or dry-clean every item before packing':
    'Guardar têxteis sujos convida traças, nódoas permanentes, bolor e mau cheiro — lavar ou limpar a seco todas as peças antes de embalar',
  "Children's feet grow in spurts - ill-fitting shoes cause pain and long-term foot problems. Press thumb test on all shoes monthly.":
    'Os pés das crianças crescem aos saltos — sapatos mal ajustados causam dor e problemas nos pés a longo prazo. Fazer o teste do polegar em todos os sapatos mensalmente.',
  'Muddy, wet school shoes need cleaning, drying, and re-waterproofing - neglect shortens shoe life and causes wet feet.':
    'Sapatos da escola sujos de lama e molhados precisam de limpeza, secagem e reimpermeabilização — a negligência encurta a vida do sapato e causa pés molhados.',
  'School shoes, PE trainers, wellies, sandals, slippers, formal shoes for events - anticipate needs before the event morning.':
    'Sapatos da escola, sapatilhas de educação física, galochas, sandálias, chinelos de quarto, sapatos formais para eventos — antecipar necessidades antes da manhã do evento.',
  "Children's shoes develop odour quickly. Remove insoles to dry, use bicarbonate of soda overnight, wash machine-washable shoes monthly.":
    'Os sapatos das crianças desenvolvem mau cheiro rapidamente. Retirar as palmilhas para secar, usar bicarbonato de sódio durante a noite, lavar sapatos laváveis na máquina mensalmente.',
  'Keep only shoes that fit and are worn - outgrown shoes cluttering the hallway create morning search chaos.':
    'Manter apenas sapatos que servem e são usados — sapatos que já não servem a desorganizar o corredor criam caos na procura matinal.',
  'Primary school children typically need new school shoes every 4-6 months. Budget for 2-3 pairs per year per child.':
    'As crianças do ensino primário normalmente precisam de sapatos novos a cada 4-6 meses. Orçamentar 2-3 pares por ano por criança.',
  'Some stains and damage are permanent. Making the call to retire a garment prevents repeated wash-and-hope cycles.':
    'Algumas manchas e danos são permanentes. Decidir retirar uma peça evita ciclos repetidos de lavar-e-esperar-que-saia.',
  "Laminated card near the washing machine with common stain treatments. Under stress, you won't remember the correct method.":
    'Cartão plastificado junto à máquina de lavar com tratamentos de manchas comuns. Sob pressão, não se vai lembrar do método correto.',
  'Blood, dairy, egg = cold water. Grease, oil = hot water and detergent. Wrong temperature sets the stain permanently.':
    'Sangue, lacticínios, ovo = água fria. Gordura, óleo = água quente e detergente. A temperatura errada fixa a mancha permanentemente.',
  'Stock stain remover spray, white vinegar, bicarbonate of soda, oxygen bleach - having the right product available is half the battle.':
    'Ter em stock spray tira-nódoas, vinagre branco, bicarbonato de sódio, lixívia de oxigénio — ter o produto certo disponível é meio caminho andado.',
  'Red sauce on the only clean white shirt at 7:30am. Keep one emergency spare of each key uniform item for exactly this moment.':
    'Molho de tomate na única camisa branca limpa às 7h30. Manter uma peça de reserva de emergência de cada item de farda chave para exatamente este momento.',
  'Different stains require different treatments: cold water for blood, hot for grease, enzyme spray for protein. Speed is critical.':
    'Manchas diferentes requerem tratamentos diferentes: água fria para sangue, quente para gordura, spray enzimático para proteínas. A rapidez é fundamental.',
  'Each person gets a designated colour. Makes rotation tracking simple and prevents shared-towel hygiene issues.':
    'Cada pessoa tem uma cor atribuída. Torna o controlo da rotação simples e evita problemas de higiene com toalhas partilhadas.',
  'Minimum 3 sets per bathroom plus beach/swimming towels. Insufficient stock forces reuse of damp towels.':
    'Mínimo de 3 conjuntos por casa de banho mais toalhas de praia/piscina. Stock insuficiente obriga à reutilização de toalhas húmidas.',
  'Damp towels in bathrooms breed bacteria rapidly. Establish a rotation: fresh towels Monday and Thursday minimum.':
    'Toalhas húmidas nas casas de banho criam bactérias rapidamente. Estabelecer uma rotação: toalhas frescas à segunda e quinta-feira no mínimo.',
  'Hand towels in households with children become contaminated rapidly. More frequent rotation reduces illness transmission.':
    'Os toalhetes de mãos em casas com crianças ficam contaminados rapidamente. Uma rotação mais frequente reduz a transmissão de doenças.',
  'Old towels that no longer dry effectively waste time through repeat drying. Demote to cleaning rags and replace.':
    'Toalhas velhas que já não secam eficazmente desperdiçam tempo com secagens repetidas. Despromovar para panos de limpeza e substituir.',
  'Bath mats are one of the most bacteria-laden items in the home. Weekly hot wash is non-negotiable.':
    'Os tapetes de banho são dos artigos com mais bactérias em casa. Lavagem semanal a alta temperatura é inegociável.',
  'Run an empty hot drum-clean cycle monthly; check and clean the door seal regularly; clean the filter every 36 months':
    'Correr um ciclo de limpeza do tambor a vazio e quente mensalmente; verificar e limpar a borracha da porta regularmente; limpar o filtro a cada 3-6 meses',
  'Fold while warm from dryer or remove from airer promptly  delayed folding multiplies ironing requirement':
    'Dobrar enquanto está quente da máquina de secar ou retirar do estendal prontamente — atrasar a dobragem multiplica a necessidade de engomar',
  '3-year-olds can put socks in a drawer; 5-year-olds can put away their own folded items  building this habit now creates lasting long-term load reduction':
    'Crianças de 3 anos conseguem guardar meias numa gaveta; de 5 já guardam a roupa dobrada — criar este hábito agora reduz a carga a longo prazo de forma duradoura',
  'Some families have limited uniform sets. Evening wash, overnight dry, and morning iron cycle requires tight scheduling.':
    'Algumas famílias têm conjuntos de farda limitados. Lavar à noite, secar durante a noite e engomar de manhã requer um planeamento rigoroso.',
  'Running out mid-week disrupts the cycle; keep a 2-week supply buffer':
    'Ficar sem produto a meio da semana interrompe o ciclo; manter um buffer de 2 semanas',
  "Track school uniform urgency, sports kit turnaround, towel and bedding cycles  pre-empt the 'I have nothing to wear tomorrow' crisis with 24-hour anticipation":
    "Acompanhar a urgência das fardas escolares, a rotação do equipamento desportivo, ciclos de toalhas e roupa de cama — antecipar a crise de 'não tenho nada para vestir amanhã' com 24 horas de antecedência",
  'Grass, food, blood, and ink stains require pre-treatment  loading without treatment makes many stains permanent':
    'Manchas de relva, comida, sangue e tinta requerem pré-tratamento — colocar na máquina sem tratar torna muitas manchas permanentes',
  'This is the most commonly abandoned step; a basket of clean folded laundry sitting for 3+ days is normalised in most households but is a failure point':
    'Este é o passo mais frequentemente abandonado; um cesto de roupa limpa e dobrada parado 3 ou mais dias é normalizado na maioria das casas, mas é um ponto de falha',
  'Programme and temperature varies by fabric; care label checking is not optional for anything that can shrink, fade, or felt':
    'Programa e temperatura variam por tecido; verificar a etiqueta de cuidados não é opcional para tudo o que possa encolher, desbotar ou feltrar',
  'Darks, colours, whites separated; delicates and woollens identified; items requiring hand wash or dry clean removed before loading':
    'Escuros, coloridos e brancos separados; delicados e lãs identificados; peças que exigem lavagem à mão ou a seco retiradas antes de carregar',
  "Sort to each person's pile before put-away  reduces effort and prevents items ending up in the wrong room":
    'Separar por pilha de cada pessoa antes de guardar — reduz o esforço e evita que peças acabem no quarto errado',
  'Sorting colours (age 5+), folding simple items (age 6+), putting away own clothes (age 4+). Investment now creates long-term load reduction.':
    'Separar cores (a partir dos 5 anos), dobrar peças simples (a partir dos 6 anos), guardar a própria roupa (a partir dos 4 anos). O investimento agora cria redução de carga a longo prazo.',
  'Clothes left wet in drum for more than 34 hours acquire mildew odour and typically require re-washing  cycle completion monitoring is active mental work':
    'Roupa deixada molhada no tambor durante mais de 3–4 horas adquire cheiro a mofo e normalmente precisa de ser lavada novamente — monitorizar a conclusão do ciclo é trabalho mental ativo',
  'Vomit, diarrhoea, blood-contaminated bedding and clothing must be washed at 60°C minimum immediately. Delay spreads infection through the household.':
    'Roupa de cama e roupa contaminada com vómito, diarreia ou sangue deve ser lavada a um mínimo de 60°C imediatamente. O atraso propaga infeções pela casa.',
  'Cold patches at the top of radiators indicate trapped air  bleed key on every radiator showing cold spots before the heating season':
    'Zonas frias no topo dos radiadores indicam ar preso — purgar com a chave de purga cada radiador com pontos frios antes da época de aquecimento',
  'Gas engineers are fully booked OctoberNovember; book in AugustSeptember to avoid long wait and cold-home crisis in first cold snap':
    'Os técnicos de gás ficam totalmente lotados em outubro–novembro; marcar em agosto–setembro para evitar longas esperas e crises de casa fria na primeira vaga de frio',
  'Boiler pressure should typically sit between 11.5 bar when cold; know how to repressurise safely using the filling loop':
    'A pressão da caldeira deve normalmente estar entre 1–1,5 bar quando fria; saber como repressurizar em segurança usando a válvula de enchimento',
  'Store the certificate; note any advisory items; add any recommended repairs to the maintenance queue with a target completion date':
    'Arquivar o certificado; anotar recomendações; adicionar reparações sugeridas à lista de manutenção com data-alvo de conclusão',
  'Arrange to work from home or take leave for the service day; identify and resolve access issues before the engineer arrives':
    'Combinar teletrabalho ou tirar o dia para a visita; identificar e resolver problemas de acesso antes de o técnico chegar',
  "Adjust timer and set temperatures for the household's winter routine; optimise for energy efficiency and children's schedule":
    'Ajustar o temporizador e definir as temperaturas para a rotina de inverno da casa; otimizar para eficiência energética e horário das crianças',
  'All chemicals, medicines, and small batteries must be inaccessible to children. High locked storage, not under the sink.':
    'Todos os químicos, medicamentos e pilhas pequenas devem estar inacessíveis às crianças. Armazenamento alto e trancado, não debaixo do lava-louça.',
  'Test every safety device quarterly. Loose stair gates are more dangerous than no gate at all.':
    'Testar todos os dispositivos de segurança trimestralmente. Cancelas de escada soltas são mais perigosas do que não ter cancela nenhuma.',
  "A child who couldn't open a gate last month can this month. Safety measures must evolve with the child's developmental stage.":
    'Uma criança que não conseguia abrir uma cancela no mês passado consegue este mês. As medidas de segurança devem evoluir com a fase de desenvolvimento da criança.',
  'Pond covers, trampoline nets, garden tool storage, toxic plants, fence gaps. Outdoor risks change seasonally.':
    'Coberturas de lagos, redes de trampolim, arrumação de ferramentas de jardim, plantas tóxicas, buracos nas vedações. Os riscos exteriores mudam com as estações.',
  'Tip-over deaths from unsecured furniture are preventable. Anchor all tall furniture, TVs, and heavy items.':
    'Mortes por tombamento de mobiliário não fixado são evitáveis. Fixar todo o mobiliário alto, televisões e objetos pesados.',
  'Lint buildup is a significant fire risk. Clean the filter after every use and deep-clean the vent system annually.':
    'A acumulação de cotão é um risco de incêndio significativo. Limpar o filtro após cada utilização e fazer limpeza profunda do sistema de ventilação anualmente.',
  'Check for fraying, scorch marks, loose sockets, and overloaded extension leads. Electrical faults are a leading cause of house fires.':
    'Verificar desgaste de cabos, marcas de queimaduras, tomadas soltas e extensões sobrecarregadas. As avarias elétricas são uma das principais causas de incêndios domésticos.',
  'Kettles, toasters, heaters, chargers - check plugs, cables, and casings for damage. Replace rather than repair.':
    'Chaleiras, torradeiras, aquecedores, carregadores — verificar fichas, cabos e invólucros para detetar danos. Substituir em vez de reparar.',
  'Product registration ensures you receive safety recall notifications. Unregistered appliances may have known defects you never hear about.':
    'O registo do produto garante que recebe notificações de recolha por segurança. Eletrodomésticos não registados podem ter defeitos conhecidos de que nunca terá conhecimento.',
  'Press test button on each RCD quarterly. If it does not trip, the safety device has failed and needs immediate electrician attention.':
    'Pressionar o botão de teste em cada disjuntor diferencial trimestralmente. Se não disparar, o dispositivo de segurança falhou e necessita de atenção imediata de um eletricista.',
  'Scarification, aeration, overseeding, fertilising, weed killer  correct products in correct months; incorrect timing wastes product and can damage lawn':
    'Escarificação, arejamento, ressementeira, fertilização, herbicida — produtos corretos nos meses corretos; timing incorreto desperdiça produto e pode danificar o relvado',
  "Annual inspection: look for rot, loose posts, broken latches  repair before winter exacerbates damage; security check for children's safety":
    'Inspeção anual: procurar apodrecimento, postes soltos, fechos partidos — reparar antes que o inverno agrave os danos; verificação de segurança para proteção das crianças',
  'Map key tasks by month: soil preparation, bulb planting, pruning cycles, lawn treatment, frost preparation  this requires horticultural awareness and planning':
    'Mapear tarefas-chave por mês: preparação do solo, plantação de bolbos, ciclos de poda, tratamento do relvado, preparação para geadas — exige conhecimento de jardinagem e planeamento',
  'Clear leaf debris from all gutters and downpipes before winter rains  blocked gutters cause significant water ingress and structural damage':
    'Limpar detritos de folhas de todas as caleiras e tubos de queda antes das chuvas de inverno — caleiras bloqueadas causam infiltração significativa de água e danos estruturais',
  'Annual inspection of swing sets, climbing frames, trampolines  check for rust, sharp edges, loose bolts, UV-degraded plastic':
    'Inspeção anual de baloiços, estruturas de escalada, trampolins — verificar ferrugem, arestas cortantes, parafusos soltos, plástico degradado pelos UV',
  'Weekly 15-minute weed session prevents summer overwhelm; identify invasive species requiring root removal vs. surface pulling':
    'Uma sessão semanal de 15 minutos a sachar evita o caos no verão; identificar espécies invasoras que exigem remoção pela raiz vs. arranque superficial',
  'Clean and dry furniture before storing or covering; protect from UV, frost, and moisture damage':
    'Limpar e secar os móveis antes de guardar ou cobrir; proteger de danos por raios UV, geada e humidade',
  'Mow at correct height; edge borders; manage clippings disposal or composting  April through October minimum':
    'Cortar à altura correta; aparar os bordos; gerir a eliminação ou compostagem das aparas — de abril a outubro no mínimo',
  'Kitchen drain: monthly baking soda and vinegar or enzymatic cleaner; bathroom drain: hair trap cleaned weekly; outdoor drains checked seasonally':
    'Ralo da cozinha: bicarbonato e vinagre ou produto enzimático mensalmente; ralo da casa de banho: limpar o apanhador de cabelos semanalmente; ralos exteriores verificados sazonalmente',
  'Turn off outdoor water supply at isolation valve; drain hosepipes; lag any exposed external pipework before first frost':
    'Fechar a água exterior na válvula de isolamento; drenar mangueiras; isolar canalizações exteriores expostas antes da primeira geada',
  'Every adult in the household must be able to find and operate the stopcock independently within 2 minutes  this is non-negotiable':
    'Todos os adultos da casa devem conseguir encontrar e operar a torneira de corte geral sozinhos em 2 minutos — isto é inegociável',
  'A sudden increase in water usage without lifestyle change indicates a hidden leak  check meter, then investigate':
    'Um aumento súbito no consumo de água sem mudança de hábitos indica uma fuga escondida — verificar o contador e depois investigar',
  'Under kitchen sink, bathroom sink, toilet cistern, behind washing machine, under dishwasher  look for staining, swelling, soft floor, musty smell':
    'Debaixo do lava-loiça, do lavatório, do autoclismo, atrás da máquina de roupa, debaixo da máquina de lavar loiça — procurar manchas, inchaço, chão mole, cheiro a mofo',
  'Turn off stopcock; contain water with towels; photograph damage for insurance; call an emergency plumber within hours':
    'Fechar a torneira geral; conter a água com toalhas; fotografar os danos para o seguro; chamar canalizador de urgência dentro de horas',
  'Opening windows, using extractor fans, monitoring humidity. Persistent condensation indicates a ventilation problem needing professional assessment.':
    'Abrir janelas, usar ventiladores extratores, monitorizar a humidade. A condensação persistente indica um problema de ventilação que necessita de avaliação profissional.',
  'Painting over damp is cosmetic. The underlying cause must be fixed first or damage will return and worsen.':
    'Pintar por cima de humidade é cosmético. A causa subjacente tem de ser resolvida primeiro ou o dano vai regressar e piorar.',
  'Record exact paint codes, brands, and finishes for every room. Store leftover paint correctly: sealed, labelled, frost-free location.':
    'Registar os códigos exatos das tintas, marcas e acabamentos de cada divisão. Guardar restos de tinta corretamente: selados, etiquetados, em local sem risco de geada.',
  'Inspect silicone sealant quarterly. Cracked or mouldy sealant allows water behind tiles causing structural damage.':
    'Inspecionar o selante de silicone trimestralmente. Selante rachado ou com bolor permite a entrada de água atrás dos azulejos, causando danos estruturais.',
  "Children's rooms every 3-4 years, high-traffic areas every 5 years. Budget in advance rather than reacting to embarrassment when visitors come.":
    'Quartos das crianças a cada 3-4 anos, zonas de passagem frequente a cada 5 anos. Orçamentar com antecedência em vez de reagir ao embaraço quando vêm visitas.',
  'Children create wall damage continuously. Touch-up paint stored from original decoration saves full repainting.':
    'As crianças criam danos nas paredes continuamente. Tinta para retoques guardada da decoração original evita repintar tudo.',
  'Peeling paint on window frames, doors, and fascia boards allows water ingress and rot. Sand and repaint before damage progresses.':
    'Tinta a descascar em caixilharias, portas e painéis de fachada permite infiltração de água e apodrecimento. Lixar e repintar antes que o dano progrida.',
  'Blocked gutters cause water overflow damaging walls and foundations. Clean in late autumn after leaf fall.':
    'Caleiras bloqueadas causam transbordo de água que danifica paredes e fundações. Limpar no final do outono após a queda das folhas.',
  'Loose fence panels, broken gate latches, overgrown boundaries - particularly important for child and pet safety and neighbour relations.':
    'Painéis de vedação soltos, fechos de portão partidos, limites com vegetação excessiva — particularmente importante para a segurança de crianças e animais de estimação e relações com vizinhos.',
  'Look for slipped, cracked, or missing tiles. Check lead flashing around chimneys and vents. Report issues before they leak.':
    'Procurar telhas deslocadas, rachadas ou em falta. Verificar os rufos de chumbo à volta de chaminés e ventilações. Reportar problemas antes que haja infiltrações.',
  'Drain outdoor taps and hoses before first frost. Frozen pipes burst and cause expensive water damage.':
    'Drenar torneiras exteriores e mangueiras antes da primeira geada. Canos congelados rebentam e causam danos por água dispendiosos.',
  'Log every detector: room, installation date, battery type, expiry date  detectors older than 10 years must be replaced regardless of apparent function':
    'Registar cada detetor: divisão, data de instalação, tipo de bateria, data de validade — detetores com mais de 10 anos devem ser substituídos independentemente do funcionamento aparente',
  'Both adults and all children above age 5 should know: exit routes, meeting point, do not re-enter  review annually':
    'Ambos os adultos e todas as crianças acima de 5 anos devem saber: rotas de saída, ponto de encontro, não voltar a entrar — rever anualmente',
  'Choose one annual date (e.g. clocks changing); replace all batteries simultaneously  eliminates middle-of-night low-battery chirping':
    'Escolher uma data anual (ex.: mudança da hora); substituir todas as pilhas ao mesmo tempo — elimina o apito de pilha fraca a meio da noite',
  'Smoke detectors expire after 10 years; CO detectors after 57 years  replace before the expiry date, not after an alarm failure':
    'Os detetores de fumo expiram após 10 anos; os detetores de CO após 5–7 anos — substituir antes da data de validade, não após uma falha do alarme',
  'Press the test button on every unit; document the result; replace any unit that does not respond immediately':
    'Pressionar o botão de teste em cada unidade; registar o resultado; substituir qualquer unidade que não responda imediatamente',
  'CO detector required on each floor and within 13 metres of each gas appliance  verify compliance annually; add units if gaps identified':
    'Detetor de CO obrigatório em cada piso e a 1–3 metros de cada aparelho a gás — verificar conformidade anualmente; adicionar unidades se forem identificadas lacunas',
  'Garden tools sharpened; power tool batteries tested; drill bits, saw blades, sandpaper  replace worn consumables before they fail':
    'Ferramentas de jardim afiadas; baterias das ferramentas elétricas testadas; brocas, lâminas de serra, lixa — substituir consumíveis gastos antes que falhem',
  'Water stopcock, gas isolation valve, electrical consumer unit  both adults must be able to operate each independently and under stress':
    'Torneira de corte de água, válvula de isolamento de gás, quadro elétrico — ambos os adultos devem ser capazes de operar cada um independentemente e sob pressão',
  'Light bulbs (all types for your fixtures), fuses, batteries, wall fixings, hooks, cable ties, duct tape, WD40  never run out mid-job':
    'Lâmpadas (todos os tipos para os teus candeeiros), fusíveis, pilhas, buchas, ganchos, abraçadeiras, fita adesiva forte, WD40 — nunca ficar sem a meio de um trabalho',
  'Every tool has a named location; tools found easily at point of need prevent minor maintenance becoming a multi-day project':
    'Cada ferramenta tem um local definido; ferramentas encontradas facilmente no momento evitam que uma pequena manutenção se torne num projeto de vários dias',
  'Screwdrivers, hammer, pliers, tape measure, spirit level, drill, wall plugs - having tools available prevents minor issues escalating.':
    'Chaves de fendas, martelo, alicates, fita métrica, nível de bolha, berbequim, buchas — ter ferramentas disponíveis evita que problemas menores se agravem.',
  'Locked toolbox or high shelf. Sharp tools, power tools, and chemicals must be stored where children cannot access them.':
    'Caixa de ferramentas trancada ou prateleira alta. Ferramentas cortantes, ferramentas elétricas e químicos devem ser guardados onde as crianças não possam aceder.',
  'P60s, P11Ds, invoices, expense receipts, gift aid records, capital gains records  gather from April, not January under deadline pressure':
    'Recibos verdes, faturas, recibos de despesas, comprovativos de donativos, mais-valias — começa a reunir a partir de abril, não em cima do prazo',
  'Brief accountant with complete documents by agreed deadline; if self-filing, allow 34 weeks not 34 days':
    'Entrega os documentos completos ao contabilista dentro do prazo combinado — se fizeres tu mesmo, reserva 3 a 4 semanas, não 3 a 4 dias',
  'Health and welfare LPAs, and property and financial LPAs  these should be in place for both adults before either is needed. Reviewing every 35 years is prudent':
    'Procurações para cuidados de saúde e bem-estar, e procurações para propriedade e finanças — estas devem estar em vigor para ambos os adultos antes de serem necessárias. Rever a cada 3–5 anos é prudente',
  'Any major life change (new child, property purchase, divorce, inheritance, change in assets) warrants a will review  most people never update after initial drafting':
    'Qualquer grande mudança de vida (novo filho, compra de casa, divórcio, herança) justifica rever o testamento — a maioria das pessoas nunca atualiza depois da primeira versão',
  'Annual ISA allowance resets in April; pension contribution limit and tax relief efficiency  this planning window has real and recurring financial value':
    'O limite anual de benefícios fiscais recomeça em abril — planeia as contribuições para a reforma e aproveita as deduções antes que a janela fiscal feche',
  'Self-employment, rental income, PAYE with additional income, high-earner child benefit clawback  filing requirements can change year to year':
    'Trabalho independente, rendimentos de arrendamento, rendimentos adicionais ao salário — as obrigações de declaração podem mudar de ano para ano, confirma sempre',
  'Marriage allowance, childcare costs, work from home allowance, pension tax relief - each requires active claiming.':
    'Benefício fiscal de casamento, despesas com cuidados infantis, subsídio de trabalho a partir de casa, benefício fiscal de pensão — cada um requer pedido ativo.',
  'Free hours expansion, eligibility criteria changes, new schemes - policy changes can save or cost hundreds per month.':
    'Expansão de horas gratuitas, alterações nos critérios de elegibilidade, novos esquemas — mudanças nas políticas podem poupar ou custar centenas por mês.',
  'Reconfirmation required every 3 months. Missing the deadline means losing the entitlement until reapplied - causing immediate childcare cost increase.':
    'Reconfirmação obrigatória a cada 3 meses. Perder o prazo significa perder o direito até nova candidatura — causando aumento imediato do custo com cuidados infantis.',
  'High income charge threshold, opting out vs. claiming and repaying - the optimal strategy depends on individual circumstances.':
    'Limiar de carga para rendimentos elevados, desistir vs. reclamar e devolver — a estratégia ótima depende das circunstâncias individuais.',
  'Tax-free childcare, 15/30 hours free entitlement, employer vouchers, universal credit childcare element - eligibility changes with income and circumstances.':
    'Cuidados infantis livres de impostos, direito a 15/30 horas gratuitas, vales do empregador, componente de cuidados infantis do rendimento social — a elegibilidade muda com o rendimento e as circunstâncias.',
  'Shred securely expired insurance, old bank statements, outdated warranties  information hygiene reduces identity theft and confusion risk':
    'Destruir de forma segura seguros expirados, extratos bancários antigos, garantias desatualizadas — a higiene informacional reduz o risco de roubo de identidade e confusão',
  'Scan or photograph every critical document. Store in encrypted cloud storage accessible to both adults.':
    'Digitalizar ou fotografar cada documento crítico. Guardar em armazenamento na nuvem encriptado e acessível a ambos os adultos.',
  'Physical and/or digital system: categories, naming conventions, retention periods, access for both adults  functional system requires consistent maintenance':
    'Sistema físico e/ou digital: categorias, convenções de nomes, prazos de retenção, acesso para ambos os adultos — um sistema funcional exige manutenção constante',
  'Warranties, insurance certificates, school letters, medical records, tax documents, financial statements  never accumulate a kitchen counter pile':
    'Garantias, apólices de seguro, cartas da escola, registos médicos, documentos fiscais, extratos — nunca deixes acumular uma pilha na bancada da cozinha',
  'Passports, insurance certificates, emergency contacts, account numbers, utility emergency numbers  retrievable within 2 minutes under any conditions':
    'Passaportes, apólices, contactos de emergência, números de conta, números de emergência dos serviços — tudo acessível em menos de 2 minutos em qualquer circunstância',
  'Birth certificates, marriage certificate, property deeds, insurance policies, medical records - all in one fireproof location with a known system.':
    'Certidões de nascimento, certidão de casamento, escrituras de propriedade, apólices de seguro, registos médicos — tudo num único local à prova de fogo com um sistema conhecido.',
  'Register appliances on purchase for recall alerts; file receipts and warranty documents; track service history for resale value and fault diagnosis':
    'Regista os eletrodomésticos na compra para alertas de recolha; guarda recibos e garantias; acompanha o historial de assistência para revenda e diagnóstico de avarias',
  'Every recurring payment listed: mortgage/rent, utilities, broadband, council tax, insurance, subscriptions  one register, one owner per month':
    'Todos os pagamentos recorrentes listados: prestação da casa/renda, serviços, internet, IMI, seguros, subscrições — um registo único, um responsável por mês',
  'Compare usage to last month and same month last year; identify unexplained increases signalling appliance faults or meter errors':
    'Compara o consumo com o mês anterior e com o mesmo mês do ano passado — aumentos inexplicáveis podem indicar avarias em eletrodomésticos ou erros no contador',
  'Single occupancy, student, or disability discounts  check eligibility changes and apply immediately rather than retrospectively':
    'Descontos para ocupação individual, estudante ou deficiência — verificar alterações na elegibilidade e candidatar-se imediatamente em vez de retrospetivamente',
  'Estimated billing can significantly misrepresent actual usage; submit readings monthly to avoid large true-up bills':
    'A faturação por estimativa pode ser muito diferente do consumo real — envia as leituras mensalmente para evitar acertos de contas elevados',
  'Monthly bank statement check: confirm each DD cleared; flag any unexpected amount changes; catch billing errors before they compound':
    'Verificação mensal do extrato bancário: confirmar que cada débito direto foi cobrado; assinalar alterações inesperadas de valor; apanhar erros de faturação antes que se acumulem',
  "Many countries require 6 months validity. Children's passports expire every 5 years. Renewal takes 3-10 weeks.":
    'Muitos países exigem 6 meses de validade. Os passaportes de crianças expiram a cada 5 anos. A renovação demora 3-10 semanas.',
  'Check validity and renew before travel. Free to renew but takes 2-3 weeks.':
    'Verificar a validade e renovar antes de viajar. A renovação é gratuita mas demora 2-3 semanas.',
  'Passport copies, insurance documents, booking confirmations, emergency contacts - accessible offline and in physical form.':
    'Cópias de passaporte, documentos de seguro, confirmações de reserva, contactos de emergência — acessíveis offline e em formato físico.',
  'Voluntary registration enables faster consular assistance in emergencies abroad.':
    'O registo voluntário permite assistência consular mais rápida em emergências no estrangeiro.',
  'Visa requirements change without notice. Check requirements for every destination including transit countries.':
    'Os requisitos de visto mudam sem aviso. Verificar os requisitos para cada destino incluindo países de trânsito.',
  'Trip consent, photo consent, medical forms, emergency contact updates  re-issued annually, requiring active review not passive auto-signing':
    'Autorizações de passeio, consentimento de fotografia, fichas médicas, atualizações de contactos de emergência — reemitidas anualmente, requerendo revisão ativa e não assinatura passiva automática',
  'Birth certificates, NHS numbers, NI number (on issue), passport, immunisation records  stored securely and known location to both adults':
    'Certidões de nascimento, números de utente, cartão de cidadão, passaporte, boletim de vacinas — guardados em segurança e com localização conhecida por ambos os adultos',
  'Free hours, tax-free childcare portal, child benefit, universal credit  eligibility changes with income; mis-claiming causes penalties; underclaiming costs money':
    'Horas gratuitas, portal de cuidados infantis sem impostos, abono de família, rendimento social — a elegibilidade muda com o rendimento; reclamar indevidamente causa penalizações; reclamar menos do que o devido custa dinheiro',
  'Keep records for all childcare payments; claim correctly via tax-free childcare portal or employer scheme; reconcile statements monthly':
    'Guarda registos de todos os pagamentos de creche; reclama corretamente os apoios disponíveis; confere os extratos mensalmente',
  'Primary school applications due OctoberNovember for September start; secondary transfer similarly time-critical  missing deadlines has lasting consequences':
    'Candidaturas ao ensino primário com prazo em outubro–novembro para início em setembro; transferência para o secundário igualmente crítica em termos de prazo — perder os prazos tem consequências duradouras',
  'Follow manufacturer service schedule. Book well ahead to get convenient dates and courtesy car if needed.':
    'Seguir o calendário de manutenção do fabricante. Marcar com bastante antecedência para obter datas convenientes e carro de substituição se necessário.',
  'Never let the tank drop below quarter - emergency fuel stops cost more and add time pressure to already busy schedules.':
    'Nunca deixar o depósito descer abaixo de um quarto — paragens de emergência para combustível custam mais e adicionam pressão de tempo a agendas já ocupadas.',
  'Insurance documents, breakdown membership, high-vis vest, torch, blanket, phone charger, water - all in the vehicle at all times.':
    'Documentos de seguro, cartão de assistência em viagem, colete refletor, lanterna, manta, carregador de telemóvel, água — tudo no veículo a todo o momento.',
  'Children generate remarkable amounts of vehicle mess. Weekly interior tidy prevents the car becoming a secondary storage unit.':
    'As crianças geram quantidades notáveis de desarrumação no veículo. Arrumação semanal do interior evita que o carro se torne uma unidade de armazenamento secundária.',
  'Legal minimum tread is 1.6mm - check monthly. Under-inflated tyres waste fuel and are dangerous in wet conditions.':
    'A profundidade mínima legal do piso é 1,6mm — verificar mensalmente. Pneus com pressão insuficiente desperdiçam combustível e são perigosos em piso molhado.',
  'Set reminders 6 weeks before each expiry. Driving without valid MOT or insurance is a criminal offence.':
    'Definir lembretes 6 semanas antes de cada expiração. Conduzir sem inspeção ou seguro válido é uma infração criminal.',
  'Book physiotherapy, osteopathy, or GP appointments for persistent issues rather than adapting around pain.':
    'Marcar fisioterapia, osteopatia ou consultas no médico de família para problemas persistentes em vez de se adaptar à dor.',
  'NHS recommendation. Can be split across the week: 30 min x 5 days, or longer sessions fewer days.':
    'Recomendação do serviço nacional de saúde. Pode ser dividido ao longo da semana: 30 min x 5 dias, ou sessões mais longas em menos dias.',
  'Walk to school, standing desk, stairs not lift, active play with children. Incidental movement supplements formal exercise.':
    'Ir a pé para a escola, secretária de pé, escadas em vez de elevador, brincadeiras ativas com as crianças. O movimento incidental complementa o exercício formal.',
  'Book classes in advance, maintain home equipment, track membership value vs. usage.':
    'Marcar aulas com antecedência, manter o equipamento em casa, avaliar o valor da inscrição vs. utilização.',
  'Exercise is the first thing sacrificed when schedules compress. Treat it as a non-negotiable medical appointment.':
    'O exercício é a primeira coisa sacrificada quando as agendas se comprimem. Tratar como uma consulta médica inegociável.',
  'Weight, blood pressure, resting heart rate. Annual baseline measurements at GP plus self-monitoring between appointments.':
    'Peso, tensão arterial, frequência cardíaca em repouso. Medições de referência anuais no médico de família mais automonitorização entre consultas.',
  'The goal of this entire database is to enable this conversation  the absence of it is itself a symptom of unsustainable load distribution':
    'O objetivo de toda esta base de dados é possibilitar esta conversa — a sua ausência é em si um sintoma de distribuição de carga insustentável',
  'Know the current GP, therapist, or mental health platform; keep access active and low-threshold  high-barrier access is the first thing to fail under stress':
    'Sabe quem é o médico de família, terapeuta ou plataforma de saúde mental disponível; mantém o acesso ativo e fácil — quanto mais difícil for aceder, mais depressa falha sob stress',
  "Know your GP's mental health pathway, have a therapist identified, understand waiting times. Access should be pre-established, not crisis-arranged.":
    'Conhecer o percurso de saúde mental do médico de família, ter um terapeuta identificado, compreender os tempos de espera. O acesso deve ser pré-estabelecido, não organizado em crise.',
  "Know the early signs of the other adult's stress: withdrawal, irritability, sleep disruption, emotional flatness  notice before crisis, not after":
    'Conhecer os sinais precoces de stress do outro adulto: isolamento, irritabilidade, perturbação do sono, apatia emocional — reparar antes da crise, não depois',
  'Both adults need regular time that is genuinely theirs  not time watching children, not interrupted household work. Schedule it as a fixed appointment':
    'Ambos os adultos precisam de tempo regular que seja genuinamente seu — não tempo a tomar conta de crianças, não trabalho doméstico interrompido. Agendar como um compromisso fixo',
  'Chronic exhaustion, cynicism, detachment from family, resentment of routine tasks - these are clinical burnout indicators, not character flaws.':
    'Exaustão crónica, cinismo, desligamento da família, ressentimento das tarefas de rotina — estes são indicadores clínicos de esgotamento, não defeitos de caráter.',
  'Stress eating, meal skipping, emotional eating - recognise patterns early and seek support before they become entrenched.':
    'Comer por stress, saltar refeições, comer emocionalmente — reconhecer padrões cedo e procurar apoio antes de se tornarem enraizados.',
  "Eating while cleaning up, eating standing, eating children's leftovers - all signs that adult meals are not being treated as legitimate needs.":
    'Comer enquanto se arruma, comer de pé, comer as sobras das crianças — tudo sinais de que as refeições dos adultos não estão a ser tratadas como necessidades legítimas.',
  'Busy parents forget to drink water. Chronic mild dehydration affects concentration, mood, and energy levels.':
    'Pais ocupados esquecem-se de beber água. A desidratação crónica ligeira afeta a concentração, o humor e os níveis de energia.',
  "Parents often eat children's leftovers, skip meals, or rely on quick snacks. Adult nutrition deteriorates under caregiving load.":
    'Os pais frequentemente comem as sobras das crianças, saltam refeições ou dependem de snacks rápidos. A nutrição dos adultos deteriora-se sob a carga de cuidar.',
  'If children eat at 5pm and adults at 8pm, adult meals need their own planning. Otherwise adults default to toast and leftover fish fingers.':
    'Se as crianças comem às 17h e os adultos às 20h, as refeições dos adultos precisam do seu próprio planeamento. Caso contrário, os adultos recorrem a tostas e restos de douradinhos.',
  'Book early in autumn. Pharmacy walk-ins or GP booking. One parent being ill with flu causes 1-2 weeks of household disruption.':
    'Marcar no início do outono. Atendimento direto na farmácia ou marcação no médico de família. Um dos pais ficar doente com gripe causa 1-2 semanas de disrupção doméstica.',
  'Document all vaccinations with dates and lot numbers. Required for travel, new GP registration, and some employment.':
    'Documentar todas as vacinações com datas e números de lote. Necessário para viagens, novo registo no médico de família e algum emprego.',
  'Some travel vaccines require multiple doses over weeks. Last-minute booking may mean incomplete protection or trip delay.':
    'Algumas vacinas de viagem requerem múltiplas doses ao longo de semanas. Marcação de última hora pode significar proteção incompleta ou adiamento da viagem.',
  'Flu jab annually, COVID boosters as recommended, tetanus every 10 years, travel vaccinations as needed.':
    'Vacina da gripe anualmente, reforços de COVID conforme recomendado, tétano a cada 10 anos, vacinas de viagem conforme necessário.',
  'Chase referral letters; book follow-up investigations; do not assume the system will manage your care pathway  active chase is required':
    'Dá seguimento às referenciações; marca os exames de acompanhamento; não assumas que o sistema vai tratar de tudo — tens de ser tu a acompanhar ativamente',
  'Act on bowel screening kit, smear test, mammogram, or NHS Health Check invitation within 2 weeks of receipt':
    'Responde ao kit de rastreio do cólon, citologia, mamografia ou convocatória de check-up até 2 semanas depois de o receberes',
  'Availability is constrained  book 68 weeks in advance for a full health review rather than a crisis appointment':
    'A disponibilidade é limitada — marcar com 6–8 semanas de antecedência para um exame de saúde completo em vez de uma consulta de urgência',
  'Standard GP slots are 10 minutes; a full annual review requires 2025 minutes  request extended appointment at booking':
    'As consultas padrão no médico de família são de 10 minutos; uma revisão anual completa requer 20–25 minutos — solicitar consulta prolongada na marcação',
  'Document changes since last visit: any new symptoms, family history developments, medications changed, lifestyle changes, mental health':
    'Regista alterações desde a última consulta: sintomas novos, alterações no historial familiar, mudanças de medicação, hábitos, saúde mental',
  'Cervical smear, bowel cancer screening invitation, breast screening, NHS Health Check  know the schedule and do not wait for recall letters that may not arrive':
    'Citologia cervical, rastreio do cancro do cólon, rastreio mamário, check-up geral — conhece o calendário e não esperes por cartas de convocação que podem não chegar',
  "Concerns that feel 'too small to mention' are often the ones that matter  write them all down and cover every item regardless of appointment pressure":
    "Preocupações que parecem 'demasiado pequenas para mencionar' são frequentemente as que importam — anotá-las todas e abordar cada item independentemente da pressão da consulta",
  'Deferred advisory treatment consistently becomes emergency treatment  the financial and physical cost of deferral is high':
    'O tratamento aconselhado que é adiado torna-se consistentemente tratamento de emergência — o custo financeiro e físico do adiamento é elevado',
  'Dental problems caught at check-up are categorically cheaper and less painful than problems presenting symptomatically':
    'Os problemas dentários detetados em consulta de rotina são incomparavelmente mais baratos e menos dolorosos do que os que aparecem com sintomas',
  'Know the NHS 111 dental pathway and locate the nearest emergency dental clinic  dental emergencies do not schedule themselves conveniently':
    'Conhecer o percurso dentário da linha de saúde e localizar a clínica dentária de urgência mais próxima — as emergências dentárias não se agendam de forma conveniente',
  'Register with a dentist and book the next appointment before leaving the current one  NHS availability is severely limited in most areas':
    'Inscreve-te num dentista e marca a próxima consulta antes de sair da atual — a disponibilidade é muito limitada na maioria das zonas',
  'Understand annual benefit limits, claim submission deadlines, and NHS vs. private treatment boundaries  unclaimed benefits are wasted money':
    'Percebe os limites anuais do seguro, prazos para submeter reembolsos e o que é coberto — benefícios não reclamados são dinheiro perdido',
  'GP or sexual health clinic reviews, coil checks, implant replacement scheduling. Proactive management prevents unplanned pregnancy.':
    'Consultas no médico de família ou clínica de saúde sexual, verificação do DIU, agendamento de substituição de implante. A gestão proativa previne gravidez não planeada.',
  'Whether and when to have more children, permanent contraception options, fertility timeline. These conversations are emotionally complex and require safe space.':
    'Se e quando ter mais filhos, opções de contraceção permanente, cronologia de fertilidade. Estas conversas são emocionalmente complexas e requerem um espaço seguro.',
  'Pill timing, prescription renewal, coil check, condom supply. Contraception management is an ongoing health task requiring consistent attention.':
    'Horário da pílula, renovação da receita, verificação do DIU, fornecimento de preservativos. A gestão da contraceção é uma tarefa de saúde contínua que requer atenção consistente.',
  'GP referral, fertility clinic appointments, investigations, emotional impact. A consuming and stressful process that overlaps with all other household demands.':
    'Referenciação pelo médico de família, consultas na clínica de fertilidade, exames, impacto emocional. Um processo absorvente e stressante que se sobrepõe a todas as outras exigências domésticas.',
  'Side effects, effectiveness, hormonal vs. non-hormonal, long-acting vs. daily. Both adults should understand the options - it should not default to one person.':
    'Efeitos secundários, eficácia, hormonal vs. não hormonal, longa duração vs. diário. Ambos os adultos devem compreender as opções — não deve ficar a cargo de apenas uma pessoa.',
  'Collect from pharmacy; store at correct temperature; child-safe but adult-accessible; dispose of expired medication at pharmacy safely':
    'Levanta na farmácia; guarda à temperatura correta; fora do alcance das crianças mas acessível para adultos; entrega medicamentos fora de prazo na farmácia',
  'Maintain a complete medication list for every family member and share it with every prescribing clinician at every appointment':
    'Mantém uma lista completa da medicação de cada membro da família e partilha-a com cada médico prescritor em cada consulta',
  'Every prescription for every adult and child: drug name, dose, prescriber name, repeat interval, how to order renewals  both adults must be able to manage this':
    'Toda a medicação de cada adulto e criança: nome, dose, médico prescritor, intervalo de renovação, como pedir — ambos os adultos têm de saber gerir isto',
  'Repeat prescription lead time varies by surgery from same day to 7 days; running out has real health consequences and causes work-day disruption':
    'O prazo para renovar receitas varia de no próprio dia a 7 dias — ficar sem medicação tem consequências reais para a saúde e perturba o dia de trabalho',
  'Maintain notes between appointments; medication reviews should be based on documented observations, not recalled impressions':
    'Mantém notas entre consultas — as revisões de medicação devem basear-se em observações registadas, não em impressões vagas de memória',
  'Returning to work is a multi-factor decision. Financial pressure alone is not sufficient if childcare is unavailable or mental health is fragile.':
    'O regresso ao trabalho é uma decisão multifatorial. A pressão financeira por si só não é suficiente se os cuidados infantis não estiverem disponíveis ou a saúde mental estiver frágil.',
  'Guilt, excitement, exhaustion, loss of identity, new identity. The emotional transition takes 3-6 months. Be patient with yourself.':
    'Culpa, entusiasmo, exaustão, perda de identidade, nova identidade. A transição emocional leva 3-6 meses. Ter paciência consigo mesmo(a).',
  'Settling-in sessions at nursery, trial runs of the morning routine, building backup childcare. Abrupt transitions fail for everyone.':
    'Sessões de adaptação na creche, ensaios da rotina matinal, construir opções de cuidados infantis de reserva. Transições abruptas falham para todos.',
  'Everything that was done by the at-home parent during work hours must now be redistributed. This negotiation is frequently skipped, causing burnout.':
    'Tudo o que era feito pelo progenitor em casa durante o horário de trabalho tem agora de ser redistribuído. Esta negociação é frequentemente ignorada, causando esgotamento.',
  'Many large employers run specific returner programmes. Seek employers with genuine flexible working, not just policy-on-paper.':
    'Muitos grandes empregadores têm programas específicos de regresso ao trabalho. Procurar empregadores com flexibilidade genuína, não apenas políticas no papel.',
  'Frame the gap around transferable skills gained: project management, budgeting, crisis management, multitasking, negotiation. These are real skills.':
    'Enquadrar a pausa em torno de competências transferíveis adquiridas: gestão de projetos, orçamentação, gestão de crises, multitarefa, negociação. Estas são competências reais.',
  'Identify and systematically address the causes of broken sleep rather than accepting it as permanent.':
    'Identificar e abordar sistematicamente as causas do sono interrompido em vez de aceitar como permanente.',
  'No screens 30 minutes before sleep, reduce lighting, avoid caffeine after 2pm. These boundaries require active defence against daily pressures.':
    'Sem ecrãs 30 minutos antes de dormir, reduzir a iluminação, evitar cafeína após as 14h. Estes limites requerem defesa ativa contra as pressões diárias.',
  'Weekend lie-ins of more than 1 hour disrupt circadian rhythm. Consistency improves sleep quality more than duration.':
    'Acordar mais de 1 hora mais tarde ao fim de semana perturba o ritmo circadiano. A consistência melhora a qualidade do sono mais do que a duração.',
  'Track sleep hours and quality weekly. Chronic sleep deprivation is the primary driver of parental burnout and is normalised dangerously.':
    'Registar horas e qualidade do sono semanalmente. A privação crónica de sono é o principal motor do esgotamento parental e é perigosamente normalizada.',
  'If a child wakes at night, who responds? Alternating nights or designated nights prevents one adult accumulating chronic sleep debt.':
    'Se uma criança acorda de noite, quem responde? Noites alternadas ou noites designadas evitam que um adulto acumule dívida crónica de sono.',
  'The temptation to catch up on tasks after children are in bed steals from sleep. Sleep must win when the deficit is large.':
    'A tentação de pôr tarefas em dia depois de as crianças estarem na cama rouba tempo de sono. O sono tem de ganhar quando o défice é grande.',
  'Purchase and use prescribed aids; update prescription when changed; avoid continuing on outdated prescription':
    'Compra e usa os auxiliares prescritos; atualiza a receita quando houver alteração; evita continuar com uma prescrição desatualizada',
  'Gradual hearing loss is normalised. If you frequently ask people to repeat, book an audiology assessment. Untreated hearing loss affects cognitive function.':
    'A perda gradual de audição é normalizada. Se pede frequentemente às pessoas para repetirem, marque uma avaliação audiológica. A perda auditiva não tratada afeta a função cognitiva.',
  'Optometrist for vision and eye health; GP or audiologist if hearing concerns  do not wait for obvious deterioration':
    'Oftalmologista para visão e saúde ocular; médico de família ou audiologista se houver preocupações auditivas — não esperar por deterioração óbvia',
  'Eye tests detect not just vision changes but also diabetes, glaucoma, and blood pressure issues. Free on NHS for many.':
    'Os exames oculares detetam não só alterações de visão mas também diabetes, glaucoma e problemas de tensão arterial. Gratuitos no serviço nacional de saúde para muitos.',
  'Book optometrist every 2 years regardless of perceived vision stability  conditions develop gradually below detection threshold':
    'Marcar consulta no oftalmologista a cada 2 anos independentemente da estabilidade percebida da visão — as condições desenvolvem-se gradualmente abaixo do limiar de deteção',
  "Death certificate, funeral arrangements, probate, notifying institutions, managing the deceased's property and affairs.":
    'Certidão de óbito, organização do funeral, inventário, notificação de instituições, gestão do património e assuntos do(a) falecido(a).',
  "GP referral, Cruse Bereavement, Winston's Wish for children, employer EAP programmes. Know the pathways before you need them.":
    'Referenciação pelo médico de família, apoio ao luto, programas de apoio a crianças em luto, programas de apoio ao trabalhador do empregador. Conhecer os percursos antes de precisar deles.',
  'Birthdays, death anniversaries, holidays - plan how to acknowledge these days. Children need permission to feel sad and to remember.':
    'Aniversários, datas de falecimento, feriados — planear como assinalar estes dias. As crianças precisam de permissão para se sentirem tristes e para recordar.',
  'Adult bereavement while parenting requires maintaining care standards during the most difficult emotional periods.':
    'O luto adulto durante a parentalidade exige manter os padrões de cuidados durante os períodos emocionais mais difíceis.',
  'Age-appropriate explanation of death, managing their grief reactions, maintaining routines while allowing emotional expression.':
    'Explicação da morte adequada à idade, gerir as reações de luto das crianças, manter rotinas enquanto se permite a expressão emocional.',
  "Each person grieves differently. Supporting a partner while managing your own grief and the children's is extraordinarily demanding.":
    'Cada pessoa vive o luto de forma diferente. Apoiar o(a) parceiro(a) enquanto se gere o próprio luto e o das crianças é extraordinariamente exigente.',
  "Family birthdays, children's friends, teachers, neighbours, key relationships  maintained with 3-week advance alerts for every entry":
    'Aniversários da família, amigos das crianças, professores, vizinhos, relações-chave — mantidos com alertas de 3 semanas de antecedência para cada entrada',
  "School party gifts: know the family's budget, track which parties are attended, buy and wrap before the party day, include a card":
    'Prendas para festas da escola: conhecer o orçamento da família, registar quais festas são frequentadas, comprar e embrulhar antes do dia da festa, incluir um cartão',
  'Venue booking, invitations, headcount, catering, entertainment, party bags, thank-you notes  each is a mini-project within the project':
    'Reserva do espaço, convites, contagem de convidados, comida, animação, saquinhos de lembranças, agradecimentos — cada um é um mini-projeto dentro do projeto',
  'Wrapping is not a 10-minute task in volume; block time for it; post in advance if sending  standard delivery fails at key calendar events':
    'Embrulhar prendas em quantidade não demora 10 minutos — reserva tempo para isso; se envias por correio, envia com antecedência porque os envios normais falham nas épocas festivas',
  "Know each person's interests, age-appropriateness, budget, and gift history  panic buying 2 days before is expensive and signals low investment":
    'Conhecer os interesses de cada pessoa, adequação à idade, orçamento e histórico de prendas — comprar em pânico 2 dias antes é caro e transmite pouco investimento',
  'Maintain a simple gift history log  giving the same gift twice signals low attention; it happens when gifts are bought under time pressure':
    'Manter um registo simples de histórico de prendas — dar a mesma prenda duas vezes transmite falta de atenção; acontece quando as prendas são compradas sob pressão de tempo',
  "Attend meetings, volunteer for events, contribute to fundraising. Builds school community and gives insight into your child's educational environment.":
    'Participar em reuniões, ser voluntário em eventos, contribuir para angariações de fundos. Constrói comunidade escolar e dá visibilidade sobre o ambiente educativo do(a) filho(a).',
  'Library programmes, community centres, free family events, food banks, support groups. Know what exists before you need it.':
    'Programas de bibliotecas, centros comunitários, eventos familiares gratuitos, bancos alimentares, grupos de apoio. Saber o que existe antes de precisar.',
  'Saying yes to everything depletes the family. One commitment per adult per term is sustainable. More requires explicit household discussion.':
    'Dizer sim a tudo esgota a família. Um compromisso por adulto por período letivo é sustentável. Mais requer discussão explícita em casa.',
  "Residents' association, neighbourhood watch, community garden, local politics. Social capital that benefits the family indirectly.":
    'Associação de moradores, vigilância de bairro, horta comunitária, política local. Capital social que beneficia a família indiretamente.',
  'Choose causes together, donate, volunteer as a family. Teaching children about community responsibility and privilege.':
    'Escolher causas em conjunto, doar, fazer voluntariado em família. Ensinar as crianças sobre responsabilidade comunitária e privilégio.',
  'Guest room preparation, meal planning for dietary requirements, activity planning for mixed ages, managing different household rules.':
    'Preparação do quarto de hóspedes, planeamento de refeições para requisitos alimentares, planeamento de atividades para idades mistas, gestão de regras de casa diferentes.',
  "Schedule video calls, visits, and updates. These relationships require active maintenance and benefit children's emotional development.":
    'Agendar videochamadas, visitas e atualizações. Estas relações requerem manutenção ativa e beneficiam o desenvolvimento emocional das crianças.',
  'Family WhatsApp groups, photo albums, school photo orders, video compilation for distant relatives.':
    'Grupos de WhatsApp familiares, álbuns de fotos, encomendas de fotos da escola, compilação de vídeos para familiares distantes.',
  'Grandparents may offer unsolicited advice that conflicts with current parenting approaches. Manage boundaries without damaging relationships.':
    'Os avós podem oferecer conselhos não solicitados que conflituam com as abordagens parentais atuais. Gerir limites sem danificar as relações.',
  'Birthdays, anniversaries, graduations, bereavements - the emotional labour of remembering and responding falls unevenly.':
    'Aniversários, datas comemorativas, formaturas, lutos — o trabalho emocional de lembrar e responder recai de forma desigual.',
  'Someone brought you a meal when you were ill. Someone watched your children at short notice. Track these debts of kindness and reciprocate.':
    'Alguém trouxe-lhe uma refeição quando estava doente. Alguém tomou conta dos seus filhos em cima da hora. Registar estas dívidas de gentileza e retribuir.',
  'Say thank you visibly, express appreciation for meals cooked, help received, time given. Children learn gratitude by observation, not instruction.':
    'Agradecer de forma visível, expressar apreço por refeições cozinhadas, ajuda recebida, tempo dado. As crianças aprendem gratidão pela observação, não pela instrução.',
  'Teacher, teaching assistant, childminder, nursery staff, swimming teacher, music teacher. Budget, purchase, wrap, write card, deliver before end of term.':
    'Professor(a), auxiliar educativo(a), ama, pessoal da creche, professor(a) de natação, professor(a) de música. Orçamentar, comprar, embrulhar, escrever cartão, entregar antes do fim do período.',
  'Thank you cards, birthday cards, sympathy cards, congratulations cards. Having stock prevents last-minute shop trips.':
    'Cartões de agradecimento, cartões de aniversário, cartões de condolências, cartões de parabéns. Ter stock evita idas de última hora às lojas.',
  "Children's birthday gifts, Christmas gifts, gestures of kindness. Written thanks (not just text) for significant gifts. Teach children to write their own from age 6.":
    'Prendas de aniversário de crianças, prendas de Natal, gestos de gentileza. Agradecimentos escritos (não apenas mensagem) para prendas significativas. Ensinar as crianças a escrever os seus próprios a partir dos 6 anos.',
  'Friday movie night, Sunday walks, annual camping trip, special birthday breakfasts - traditions need deliberate creation and protection.':
    'Noite de cinema à sexta-feira, passeios ao domingo, acampamento anual, pequenos-almoços especiais de aniversário — as tradições precisam de criação deliberada e proteção.',
  'Christmas lists, birthday expectations, comparison with peers - teaching gratitude while managing disappointment is ongoing emotional labour.':
    'Listas de Natal, expectativas de aniversário, comparação com os pares — ensinar gratidão enquanto se gere a desilusão é trabalho emocional contínuo.',
  'Whose family hosts Christmas, navigating competing demands in blended or divorced family structures, managing expectations  this is emotionally complex invisible labour':
    'A família de quem recebe no Natal, conciliar exigências em famílias recompostas ou divorciadas, gerir expectativas — isto é trabalho invisível emocionalmente complexo',
  'Guest bedroom preparation, dietary requirements, entertainment planning, schedule coordination, competing family expectations  emotionally and logistically complex':
    'Preparar o quarto de hóspedes, ter em conta restrições alimentares, planear atividades, coordenar horários, gerir expectativas familiares conflituantes — emocional e logisticamente complexo',
  'Christmas, Easter, Diwali, Eid, Hanukkah, Halloween  whatever is observed; rituals require advance preparation to be meaningful rather than chaotic':
    'Natal, Páscoa, Diwali, Eid, Hanukkah, Halloween — qualquer que seja a celebração; os rituais exigem preparação antecipada para serem significativos e não caóticos',
  'Advent calendar, Christmas Eve box, Easter egg hunt  rituals create family identity and psychological security; protect them from adult logistics failures':
    'Calendário do Advento, caixa da Consoada, caça aos ovos da Páscoa — os rituais criam identidade familiar e segurança psicológica; proteja-os das falhas logísticas dos adultos',
  'Decorations, seasonal food, gifts, costumes, specific ingredients  systematic category-by-category purchasing rather than a single panic shop':
    'Decorações, comida sazonal, presentes, disfarces, ingredientes específicos — compras sistemáticas por categoria em vez de uma ida ao supermercado em pânico',
  'Maintain an updated address book; write personalised cards rather than generic; post in advance of the expected window':
    'Mantém a lista de moradas atualizada; escreve postais personalizados em vez de genéricos; envia com antecedência dentro da janela esperada',
  'Overhanging trees, boundary fences, late-night noise - address politely at first occurrence. Accumulated resentment makes resolution harder.':
    'Árvores que invadem a propriedade, vedações limítrofes, barulho noturno — aborde educadamente logo na primeira ocorrência. O ressentimento acumulado dificulta a resolução.',
  'Parcel holding, spare key exchange, emergency contact exchange - practical neighbourhood reciprocity reduces household vulnerability.':
    'Guardar encomendas, trocar chaves suplentes, partilhar contactos de emergência — a reciprocidade prática entre vizinhos reduz a vulnerabilidade do lar.',
  'Noise management, boundary maintenance, bin placement, parking courtesy - small frictions compound into disputes if not managed.':
    'Gestão do ruído, manutenção de limites, colocação dos caixotes do lixo, cortesia no estacionamento — pequenos atritos acumulam-se e tornam-se conflitos se não forem geridos.',
  'Conversations, volunteering requests, committee invitations - the social expectations of school-gate culture are invisible but consuming.':
    'Conversas, pedidos de voluntariado, convites para comissões — as expectativas sociais à porta da escola são invisíveis mas absorventes.',
  'A brief note before building work, a party, or a skip delivery maintains goodwill. Surprise disruption creates resentment.':
    'Um aviso breve antes de obras, uma festa ou a entrega de um contentor mantém a boa vizinhança. Perturbações inesperadas geram ressentimento.',
  "Cake sales, summer fairs, parents' association meetings, community clean-ups - participation builds social capital but consumes time.":
    'Vendas de bolos, feiras de verão, reuniões da associação de pais, limpezas comunitárias — a participação constrói capital social mas consome tempo.',
  'Early morning boundaries, shared bathroom protocol, polite behaviour expectations. Children need preparation for hosting as much as adults.':
    'Limites de manhã cedo, protocolo de partilha da casa de banho, expectativas de comportamento cortês. As crianças precisam de ser preparadas para receber visitas tanto quanto os adultos.',
  "Bathroom schedule, children's bedtime, morning noise levels, meal timing. The household must flex while maintaining minimum routine for children.":
    'Horário da casa de banho, hora de deitar das crianças, níveis de ruído matinal, horário das refeições. O lar deve ser flexível mantendo a rotina mínima das crianças.',
  'Strip beds, wash all guest linen, clean guest areas, replenish supplies, and re-establish family routine. The hidden cost of hosting.':
    'Tirar a roupa de cama, lavar toda a roupa dos hóspedes, limpar as áreas de visita, repor consumíveis e restabelecer a rotina familiar. O custo oculto de receber visitas.',
  'Ask about dietary needs before arrival. Shopping and meal planning for guests adds to the weekly food logistics significantly.':
    'Perguntar sobre necessidades alimentares antes da chegada. As compras e o planeamento de refeições para visitas acrescentam significativamente à logística alimentar semanal.',
  'Clean sheets, towels, toiletries, bedside water, phone charger, reading light. Guest comfort reflects household care standards.':
    'Lençóis lavados, toalhas, artigos de higiene, água na mesa de cabeceira, carregador de telemóvel, luz de leitura. O conforto dos hóspedes reflete os padrões de cuidado do lar.',
  "Specific, regular acknowledgment of each other's efforts is among the most powerful predictors of relationship satisfaction under parental load stress":
    'O reconhecimento específico e regular dos esforços de cada um é um dos indicadores mais fortes de satisfação na relação sob o stress da carga parental',
  'Ask how they are genuinely, not as a greeting. Notice signs of overload before they articulate it.':
    'Pergunte como estão de forma genuína, não como cumprimento. Repare nos sinais de sobrecarga antes de serem verbalizados.',
  'Twice monthly: an honest, non-defensive review of whether current load distribution is sustainable  not to assign blame but to rebalance':
    'Duas vezes por mês: uma conversa honesta e sem defensividade sobre se a distribuição atual de tarefas é sustentável — não para culpar, mas para reequilibrar',
  'Name the task, acknowledge the effort. Generic thanks is less effective than specific recognition.':
    'Nomeie a tarefa, reconheça o esforço. Um agradecimento genérico é menos eficaz do que o reconhecimento específico.',
  'Shared household management and parenting can completely displace romantic partnership  this requires intentional maintenance, not just goodwill':
    'A gestão da casa e dos filhos em conjunto pode substituir completamente a relação romântica — isto exige manutenção intencional, não apenas boa vontade',
  'Book childcare; plan or book activity; maintain a romantic relationship that exists independently of the parenting partnership  without this it erodes':
    'Arranja quem fique com as crianças; planeia ou reserva uma atividade; mantém uma relação romântica que exista para lá da parceria parental — sem isto, a relação desgasta-se',
  'After children sleep: this time must be actively protected from TV, phones, and household tasks  it is the minimum viable relationship investment':
    'Depois das crianças adormecerem: este tempo tem de ser ativamente protegido da televisão, telemóveis e tarefas domésticas — é o investimento mínimo viável na relação',
  'Without scheduled couple time, the relationship becomes purely operational. Book babysitting and protect the time.':
    'Sem tempo de casal agendado, a relação torna-se puramente funcional. Marque uma babysitter e proteja esse tempo.',
  'Bake sales, volunteer reading, school fairs, neighbourhood events  individually low-cost but cumulatively significant for social capital and belonging':
    'Vendas de bolos, leitura voluntária, feiras escolares, eventos de bairro — individualmente pouco custosos mas cumulativamente significativos para o capital social e o sentido de pertença',
  'Bereavements, illnesses, divorces, new jobs, new babies  reaching out appropriately is a relationship maintenance task, not optional social extras':
    'Lutos, doenças, divórcios, novos empregos, novos bebés — entrar em contacto de forma adequada é uma tarefa de manutenção relacional, não um extra social opcional',
  'Track social hospitality received; reciprocate roughly in proportion  letting the reciprocity gap grow creates quiet tension in friendships':
    'Acompanhe a hospitalidade social recebida; retribua aproximadamente na mesma proporção — deixar a lacuna de reciprocidade crescer gera tensão silenciosa nas amizades',
  'Delayed or non-response to social invitations is socially damaging in a way that is rarely acknowledged as consequential until relationships have deteriorated':
    'Não responder ou demorar a responder a convites sociais é prejudicial de uma forma que raramente se reconhece como consequente — até as relações se deteriorarem',
  'Written acknowledgement is culturally expected and relationship-maintaining; generic texts are not equivalent to written notes in high-value relationships':
    'O agradecimento escrito é culturalmente esperado e mantém as relações — mensagens genéricas não equivalem a notas escritas nas relações que importam',
  '1520 minutes daily play for indoor cats; outdoor access management; litter tray cleaned at least once daily':
    '15–20 minutos de brincadeira diária para gatos de interior; gestão do acesso ao exterior; caixa de areia limpa pelo menos uma vez por dia',
  'Daily cleaning of animal waste areas; weekly full bedding change for caged animals; disinfect food and water areas weekly':
    'Limpeza diária das zonas de dejetos; mudança completa semanal da cama para animais de gaiola; desinfeção semanal das zonas de comida e água',
  'Morning and evening minimum; duration and intensity appropriate to breed and age; adjust in extreme weather; vary routes for mental stimulation':
    'Mínimo de manhã e à noite; duração e intensidade adequadas à raça e idade; ajusta em tempo extremo; varia os percursos para estimulação mental',
  'Loss of appetite, changed eating speed, or food avoidance are among the earliest health signals  noticed only through close daily observation':
    'Perda de apetite, mudança na velocidade a comer ou rejeição de comida são dos primeiros sinais de saúde — só se notam com observação diária atenta',
  'Lethargy, changed gait, vomiting, excessive drinking, behavioural changes  daily observation is the only way to catch early illness signals in animals':
    'Letargia, alteração na marcha, vómitos, sede excessiva, mudanças de comportamento — a observação diária é a única forma de detetar sinais precoces de doença nos animais',
  'Measure correct portions; ensure fresh water available at all times; clean bowls between meals; monitor food and water intake':
    'Mede as porções corretas; garante água fresca sempre disponível; lava as taças entre refeições; vigia a ingestão de comida e água',
  'Know correct meal timing, portion size calibrated to current weight, any dietary restrictions or medical dietary requirements':
    'Sabe os horários corretos das refeições, as doses ajustadas ao peso atual e quaisquer restrições alimentares ou requisitos dietéticos médicos',
  'Long-coated breeds need professional grooming every 68 weeks; good groomers book up  plan 34 weeks ahead':
    'Raças de pelo comprido precisam de tosquia profissional a cada 6–8 semanas; os bons tosquiadores esgotam — planeie com 3–4 semanas de antecedência',
  'Pet dental disease is the most common preventable veterinary condition  daily brushing ideal; 23x per week minimum':
    'A doença dentária em animais é a condição veterinária evitável mais comum — o ideal é escovagem diária; mínimo de 2–3 vezes por semana',
  'Regular brushing for coat health and shedding management; nail checks to avoid overgrowth; ear inspection for wax build-up or infection signs':
    'Escovagem regular para saúde do pelo e gestão da queda; verificação das unhas para evitar crescimento excessivo; inspeção dos ouvidos para acumulação de cera ou sinais de infeção',
  'Grooming frequency, coat type, professional grooming intervals, nail growth rate, ear cleaning needs  highly variable by breed':
    'Frequência de higiene, tipo de pelo, intervalos de tosquia profissional, ritmo de crescimento das unhas, necessidade de limpeza dos ouvidos — varia muito consoante a raça',
  'Spring and autumn heavy shedding: increased vacuuming frequency, lint rollers on upholstery, sofa covers  protect household hygiene':
    'Queda de pelo intensa na primavera e outono: aspirar com mais frequência, rolos tira-pelos no estofado, capas no sofá — protege a higiene da casa',
  'Emergency vet bills can exceed several thousand pounds. Check policy excess, annual limits, and exclusions annually.':
    'As faturas veterinárias de urgência podem ultrapassar vários milhares de euros. Verifique anualmente a franquia, os limites anuais e as exclusões da apólice.',
  'Required for emergency vet visits, boarding, travel, and insurance claims. Store with household documents.':
    'Necessário para urgências veterinárias, hospedagem, viagens e reclamações de seguro. Guardar juntamente com os documentos do lar.',
  'Chocolate, grapes, lilies, antifreeze, xylitol, certain houseplants - awareness prevents accidental poisoning.':
    'Chocolate, uvas, lírios, anticongelante, xilitol, certas plantas de interior — a consciencialização previne envenenamentos acidentais.',
  "In an emergency at 2am, you need to know exactly where to go. Programme the address, check the route, confirm it's still operating annually.":
    'Numa emergência às 2h da manhã, é preciso saber exatamente para onde ir. Programe a morada, verifique o percurso e confirme anualmente que continua em funcionamento.',
  'Bloat, chocolate ingestion, rat poison, road traffic accident, seizures - recognise when to call the vet immediately vs. monitor at home.':
    'Torção gástrica, ingestão de chocolate, veneno para ratos, atropelamento, convulsões — saiba distinguir quando chamar o veterinário imediatamente ou monitorizar em casa.',
  'Bandages, antiseptic, tick remover, saline, emergency vet number. Separate from human first aid kit.':
    'Ligaduras, antissético, removedor de carraças, soro fisiológico, número do veterinário de urgência. Separado do kit de primeiros socorros humano.',
  'Pet crematorium, garden burial (check local rules), communal cremation. Make the decision in advance if possible, not under acute grief.':
    'Crematório para animais, enterro no jardim (verificar regulamentos locais), cremação coletiva. Tome a decisão com antecedência, se possível, e não sob luto agudo.',
  'Administrative closure: cancel direct debits, notify vet, update microchip database. Receiving renewal reminders after a death is painful.':
    'Encerramento administrativo: cancelar débitos diretos, notificar o veterinário, atualizar a base de dados do microchip. Receber lembretes de renovação após uma morte é doloroso.',
  'Not immediately. Allow the grief period. The \\"replacement pet\\" pressure from children requires gentle management. Some families benefit from waiting months.':
    'Não imediatamente. Permita o período de luto. A pressão das crianças para um \\"animal substituto\\" requer gestão delicada. Algumas famílias beneficiam de esperar meses.',
  'The hardest decision a pet owner makes. Discuss with vet, consider home euthanasia for less stress. Do not let children witness if they are too young.':
    'A decisão mais difícil que um dono de animal toma. Discuta com o veterinário, considere eutanásia em casa para menos stress. Não deixe crianças demasiado novas assistir.',
  'Mobility loss, appetite decline, pain indicators, withdrawal. Veterinary quality-of-life assessment guides the difficult decision timing.':
    'Perda de mobilidade, diminuição do apetite, indicadores de dor, isolamento. A avaliação veterinária de qualidade de vida orienta o momento da decisão difícil.',
  'Use real words: died, not \\"went to sleep\\" or \\"went away\\". Allow grief, create a memorial, share memories. For many children this is their first experience of death.':
    'Use palavras reais: morreu, não \\"adormeceu\\" ou \\"foi-se embora\\". Permita o luto, crie um memorial, partilhe memórias. Para muitas crianças, esta é a primeira experiência com a morte.',
  'Diet, medication, routine, behavioural quirks, emergency contacts, vet details  incomplete briefing compromises welfare':
    'Dieta, medicação, rotina, peculiaridades comportamentais, contactos de emergência, dados do veterinário — instruções incompletas comprometem o bem-estar',
  'Food, treats, litter, bedding, flea treatment, medication  track stock levels and reorder on a 2-week buffer':
    'Ração, snacks, areia, cama, tratamento antipulgas, medicação — monitorize os níveis de stock e encomende com um buffer de 2 semanas',
  'Some pets show post-boarding stress behaviours or contract kennel cough  monitor behaviour and health for 4872 hours':
    'Alguns animais apresentam comportamentos de stress pós-hospedagem ou contraem tosse do canil — monitorize o comportamento e a saúde durante 48–72 horas',
  'Good kennels, catteries, and pet sitters fill up 46 weeks ahead in peak holiday season  late booking leaves poor options':
    'Bons canis, gatis e pet sitters esgotam com 4–6 semanas de antecedência na época alta de férias — reservar tarde deixa poucas opções',
  'In-person handover; verify all supplies and documents are transferred; confirm collection date and time':
    'Entrega presencial; confirma que todos os artigos e documentos foram transferidos; combina data e hora de recolha',
  'Jumping, barking, food aggression, separation anxiety - early intervention with a professional trainer is more effective and cheaper.':
    'Saltar, ladrar, agressividade alimentar, ansiedade de separação — a intervenção precoce com um treinador profissional é mais eficaz e mais económica.',
  'Garden, walks, accidents in the house - immediate cleanup prevents hygiene issues and neighbour complaints.':
    'Jardim, passeios, acidentes em casa — a limpeza imediata previne problemas de higiene e queixas dos vizinhos.',
  'Inconsistent commands confuse animals and undermine training. All adults and children must use the same words and rules.':
    'Comandos inconsistentes confundem os animais e comprometem o treino. Todos os adultos e crianças devem usar as mesmas palavras e regras.',
  'Never leave young children unsupervised with any animal. Teach gentle handling. Monitor stress signals in the animal.':
    'Nunca deixe crianças pequenas sem supervisão com qualquer animal. Ensine o manuseamento cuidadoso. Monitorize os sinais de stress no animal.',
  "Regular positive exposure to other dogs, children, visitors. Poor socialisation creates reactive behaviour that limits the family's activities.":
    'Exposição positiva regular a outros cães, crianças e visitantes. Uma socialização deficiente cria comportamento reativo que limita as atividades da família.',
  "Prepare a list of observations for the vet; manage the pet's transport stress; take notes during the consultation":
    'Prepare uma lista de observações para o veterinário; gira o stress de transporte do animal; tome notas durante a consulta',
  'Treatment frequency varies by product and season  lapsed treatment creates household infestation risk affecting children and adults':
    'A frequência do tratamento varia conforme o produto e a estação — um tratamento em atraso cria risco de infestação doméstica que afeta crianças e adultos',
  'Identify emergency signs; know nearest 24-hour veterinary clinic; manage the high stress and high cost of acute veterinary care under pressure':
    'Identifica sinais de emergência; sabe onde fica a clínica veterinária de urgência 24h mais próxima; gere o alto stress e custo dos cuidados veterinários agudos sob pressão',
  'Transfer health records; register promptly to ensure continuous preventive care  do not wait until the animal is ill':
    'Transfere os registos de saúde; inscreve-te logo para garantir cuidados preventivos contínuos — não esperes até o animal ficar doente',
  'Every device in the home: type, age, warranty expiry, expected replacement year  prevents emergency unplanned replacements':
    'Todos os dispositivos da casa: tipo, idade, fim da garantia, ano previsto de substituição — evita substituições de emergência não planeadas',
  'School portals, homework apps, reading platforms  maintain login credentials, update payment information, troubleshoot access issues before they affect learning':
    'Portais escolares, aplicações de trabalhos de casa, plataformas de leitura — mantenha as credenciais de acesso, atualize os dados de pagamento, resolva problemas de acesso antes que afetem a aprendizagem',
  'Thousands of photos across multiple devices with no organisation is among the most common household data risks  deduplicate, organise by year, back up to at least two locations':
    'Milhares de fotos espalhadas por vários dispositivos sem organização é um dos riscos de dados mais comuns em casa — elimina duplicados, organiza por ano, faz backup em pelo menos dois locais',
  'Phones, tablets, laptops, router, smart home devices  updates are security patches, not optional improvements':
    'Telemóveis, tablets, portáteis, router, dispositivos domésticos inteligentes — as atualizações são correções de segurança, não melhorias opcionais',
  'A backup that cannot be restored is worthless  annual test restore of at least one device to confirm the process works':
    'Uma cópia de segurança que não pode ser restaurada não tem valor — faça um teste anual de restauro de pelo menos um dispositivo para confirmar que o processo funciona',
  'Check that cloud backup is active, current (within 24 hours), and includes the right data  backup that has not been tested does not exist':
    'Verifica que o backup na nuvem está ativo, atualizado (nas últimas 24 horas) e inclui os dados certos — um backup que nunca foi testado é como se não existisse',
  'Review Facebook, Instagram, WhatsApp status, LinkedIn. Remove any that reveal school, daily routine, or location patterns. Predators use publicly posted data.':
    'Reveja Facebook, Instagram, estado do WhatsApp, LinkedIn. Remova qualquer conteúdo que revele a escola, a rotina diária ou padrões de localização. Predadores utilizam dados publicados.',
  'Both parents must agree. Consider: faces shown?, location tags?, school uniform visible?, public or friends-only? Once posted, control is permanently lost.':
    'Ambos os pais devem concordar. Considere: rostos visíveis?, etiquetas de localização?, uniforme escolar visível?, público ou apenas amigos? Uma vez publicado, o controlo perde-se permanentemente.',
  'Email address reserved, domain name consideration, awareness that everything posted becomes part of their permanent digital identity.':
    'Endereço de email reservado, consideração do nome de domínio, consciência de que tudo o que é publicado se torna parte da identidade digital permanente.',
  'Grandparents sharing photos on Facebook without permission is the most common breach. Have the conversation explicitly and check periodically.':
    'Os avós partilharem fotos no Facebook sem autorização é a violação mais comum. Tenha a conversa de forma explícita e verifique periodicamente.',
  'Platform privacy defaults change frequently. Quarterly review of who can see what, friend list audit, app permissions review.':
    'As predefinições de privacidade das plataformas mudam frequentemente. Revisão trimestral de quem pode ver o quê, auditoria da lista de amigos, revisão das permissões das aplicações.',
  'Phone loss or failure without backup means losing irreplaceable family photos. Automate if possible.':
    'A perda ou avaria do telemóvel sem cópia de segurança significa perder fotografias familiares insubstituíveis. Automatize sempre que possível.',
  'Unorganised photo libraries become unsearchable. Monthly organisation prevents a backlog that never gets addressed.':
    'Bibliotecas de fotos desorganizadas tornam-se impossíveis de pesquisar. A organização mensal evita um acumulado que nunca se resolve.',
  'Digital photos are invisible unless deliberately surfaced. Annual photo books create tangible family memories.':
    'As fotos digitais são invisíveis se não forem intencionalmente apresentadas. Álbuns de fotos anuais criam memórias familiares tangíveis.',
  'Grandparents and distant family value regular photo updates. Establish a sustainable sharing routine.':
    'Os avós e familiares distantes valorizam atualizações regulares de fotos. Estabeleça uma rotina de partilha sustentável.',
  'App store purchase limits, content filtering, bedtime device lockout - technical setup and ongoing management as children grow.':
    'Limites de compras na loja de aplicações, filtragem de conteúdos, bloqueio de dispositivos à hora de dormir — configuração técnica e gestão contínua à medida que as crianças crescem.',
  'Smart lights, heating, doorbell, speakers - each needs firmware updates, battery checks, and troubleshooting.':
    'Luzes inteligentes, aquecimento, campainha, colunas — cada um precisa de atualizações de firmware, verificação de pilhas e resolução de problemas.',
  'Slow internet affects homework, remote work, and streaming. Test speed monthly and contact provider if below contracted speed.':
    'A internet lenta afeta os trabalhos de casa, o teletrabalho e o streaming. Teste a velocidade mensalmente e contacte o operador se estiver abaixo da velocidade contratada.',
  'Outdated firmware is a security risk. Review connected devices for unknown connections.':
    'Firmware desatualizado é um risco de segurança. Reveja os dispositivos ligados à procura de ligações desconhecidas.',
  'Cancellation processes are deliberately friction-heavy  complete each fully; confirm cancellation by email; check the next billing cycle for confirmation':
    'Os processos de cancelamento são deliberadamente complicados — conclua cada um na totalidade; confirme o cancelamento por email; verifique o ciclo de faturação seguinte para confirmação',
  "Entertainment, productivity, children's apps, cloud storage, news, fitness  assess whether actual usage justifies each cost":
    'Entretenimento, produtividade, aplicações infantis, armazenamento na nuvem, notícias, fitness — avalie se a utilização real justifica cada custo',
  'Multiple cloud storage services, two music streaming accounts, overlapping TV packages  identify and consolidate to reduce unnecessary cost':
    'Vários serviços de armazenamento na nuvem, duas contas de streaming de música, pacotes de TV sobrepostos — identifica e consolida para reduzir custos desnecessários',
  'Annual vs. monthly billing (typically 2040% cheaper); family plans vs. individual; bundled services that replace multiple singles':
    'Faturação anual vs. mensal (tipicamente 20–40% mais barato); planos familiares vs. individuais; pacotes de serviços que substituem múltiplas subscrições individuais',
  'Check for: duplicate services, unused subscriptions, price increases without notification, free trials that have converted to paid, services billing to forgotten cards':
    'Verifica: serviços duplicados, subscrições não usadas, aumentos de preço sem aviso, períodos experimentais que passaram a pagos, serviços a cobrar em cartões esquecidos',
  'Impulse purchasing under time pressure leads to overspending. For items over a threshold, research before buying.':
    'Compras impulsivas sob pressão de tempo levam a gastos excessivos. Para artigos acima de um certo valor, pesquise antes de comprar.',
  'Incorrect sizes, faulty items, changed minds - track return deadlines and complete returns before they expire.':
    'Tamanhos incorretos, artigos defeituosos, mudanças de opinião — acompanhe os prazos de devolução e conclua-as antes de expirarem.',
  'Multiple active orders from different retailers create a tracking burden. Missed deliveries require rescheduling and complaint management.':
    'Múltiplas encomendas ativas de diferentes retalhistas criam um fardo de acompanhamento. Entregas falhadas exigem reagendamento e gestão de reclamações.',
  'Blocking alone is insufficient; children need active education on privacy, strangers online, content quality, cyberbullying, and digital balance  ongoing, not one talk':
    'Bloquear não chega — as crianças precisam de educação ativa sobre privacidade, estranhos online, qualidade de conteúdo, cyberbullying e equilíbrio digital — contínua, não uma conversa única',
  'Screen time limits, content filters, app approvals, purchase restrictions  test each control by logging in as the child, not just configuring as the admin':
    'Limites de tempo de ecrã, filtros de conteúdo, aprovação de aplicações, restrições de compras — teste cada controlo iniciando sessão como a criança, não apenas configurando como administrador',
  'Both adults must apply the same device rules  inconsistency is exploited immediately by children and creates the worst possible outcome: rules without effect':
    'Ambos os adultos devem aplicar as mesmas regras para os dispositivos — a inconsistência é explorada imediatamente pelas crianças e cria o pior resultado possível: regras sem efeito',
  'Each device and app has different parental control implementations  achieving consistent household standards requires active setup across every platform':
    'Cada dispositivo e aplicação tem implementações diferentes de controlo parental — alcançar padrões domésticos consistentes requer configuração ativa em cada plataforma',
  'Use device screen time data to inform conversations about digital balance  review the data before the conversation, not during it under conflict pressure':
    'Use os dados de tempo de ecrã do dispositivo para orientar conversas sobre equilíbrio digital — reveja os dados antes da conversa, não durante a mesma sob pressão de conflito',
  'Controls appropriate for a 5-year-old are wrong for a 10-year-old  review and revise at each birthday as a minimum; more frequently if concerns arise':
    'Os controlos adequados para uma criança de 5 anos não servem para uma de 10 — reveja e ajuste pelo menos a cada aniversário; com mais frequência se surgirem preocupações',
  'Weak or reused passwords represent genuine financial and identity theft exposure  password auditing is a real household security task':
    'Palavras-passe fracas ou reutilizadas representam risco real de roubo financeiro e de identidade — auditar as palavras-passe é uma verdadeira tarefa de segurança doméstica',
  'Banking, investments, email, cloud storage, government accounts  2FA is the single most effective account security measure available':
    'Contas bancárias, investimentos, email, armazenamento na nuvem, contas governamentais — a autenticação de dois fatores é a medida de segurança de conta mais eficaz disponível',
  'Both adults must have access to all household accounts  single-adult account access is a critical single point of failure if that adult is unavailable':
    'Ambos os adultos devem ter acesso a todas as contas do lar — o acesso restrito a um único adulto é um ponto crítico de falha se esse adulto ficar indisponível',
  'If the primary account holder is incapacitated, can the other adult access banking, utilities, insurance, cloud storage? Document access credentials securely.':
    'Se o titular principal da conta ficar incapacitado, o outro adulto consegue aceder ao banco, serviços, seguros, armazenamento na nuvem? Documente as credenciais de acesso de forma segura.',
  'Children gaining device access, household members leaving, new services set up  access should be actively managed, not accumulated organically':
    'Crianças a obter acesso a dispositivos, membros do lar a sair, novos serviços configurados — o acesso deve ser gerido ativamente, não acumulado de forma orgânica',
  'Monitor HaveIBeenPwned; update all affected accounts immediately; check for unusual account activity in the following 72 hours':
    'Consulta o HaveIBeenPwned; atualiza imediatamente todas as contas afetadas; verifica atividade invulgar nas contas durante as 72 horas seguintes',
  'Any adult left in charge must receive: emergency list, full home address with postcode for emergency services, and a medical summary for each child':
    'Qualquer adulto que fique a tomar conta deve receber: lista de emergência, morada completa com código postal para os serviços de emergência, e resumo médico de cada criança',
  'GP, dentist, paediatrician, nearest A&E, school, key family contacts, utility emergency numbers, insurance claims lines, plumber, electrician':
    'Médico de família, dentista, pediatra, urgências mais próximas, escola, contactos familiares principais, números de emergência dos serviços, linhas de seguros, canalizador, eletricista',
  'Children should be able to tell emergency services their home address  practise this verbally regularly':
    'As crianças devem saber dizer a sua morada aos serviços de emergência — pratique isto verbalmente com regularidade',
  'Printed copy in a consistent known location; digital shared note accessible to both adults offline if possible  dual format ensures access in any scenario':
    'Cópia impressa num local fixo e conhecido; nota digital partilhada acessível a ambos os adultos offline se possível — o duplo formato garante acesso em qualquer cenário',
  'New GP, new school, new insurer  stale emergency contact lists are actively dangerous; update promptly, not eventually':
    'Novo médico de família, nova escola, novo seguro — listas de contactos de emergência desatualizadas são ativamente perigosas; atualize rapidamente, não eventualmente',
  'Check bottled water (replace every 18 months), food tins (per label date), batteries (3-year shelf life), medications  rotate into regular household use':
    'Verifica água engarrafada (substituir a cada 18 meses), latas (pela data do rótulo), pilhas (validade de 3 anos), medicação — integra no uso doméstico normal por rotação',
  'Spare EpiPen, asthma inhaler, daily prescription medications  emergency kit copies, checked and in-date. Critical for families with medical requirements':
    'EpiPen suplente, inalador para asma, medicação diária prescrita — cópias no kit de emergência, verificadas e dentro da validade. Fundamental para famílias com necessidades médicas',
  '72-hour minimum per person: 4 litres water/day, non-perishable food, torch, batteries, cash, medications, warm layers, radio':
    'Mínimo de 72 horas por pessoa: 4 litros de água/dia, comida não perecível, lanterna, pilhas, dinheiro vivo, medicação, roupa quente, rádio',
  'Passports, insurance documents, account numbers, medical records for children, household emergency contacts  waterproof container, accessible within 2 minutes':
    'Passaportes, documentos de seguros, números de conta, registos médicos das crianças, contactos de emergência — contentor impermeável, acessível em menos de 2 minutos',
  'After using emergency supplies in an actual or near-emergency event, restock within 1 week  do not leave the kit depleted':
    'Depois de usares artigos de emergência num evento real ou quase-emergência, repõe dentro de 1 semana — não deixes o kit incompleto',
  'Choking and cardiac arrest are household emergencies  practise CPR at refresher training; discuss choking response with all adults annually':
    'O engasgamento e a paragem cardíaca são emergências domésticas — pratique reanimação em formações de reciclagem; discuta a resposta ao engasgamento com todos os adultos anualmente',
  'This decision requires active knowledge; review the NHS guide annually; discuss with children in age-appropriate terms as they grow':
    'Esta decisão requer conhecimento ativo — revê as orientações do INEM anualmente; conversa com as crianças em termos adequados à idade à medida que crescem',
  'Verify contents against a standard checklist; replace expired items; restock depleted consumables  do not discover gaps during an emergency':
    'Verifica o conteúdo com uma checklist padrão; substitui artigos expirados; repõe consumíveis gastos — não descubras falhas durante uma emergência',
  'Standard kit minimum; household-specific additions for known conditions: EpiPen, asthma inhaler, antihistamine, medical tape':
    'Kit mínimo padrão; acrescenta artigos específicos para condições conhecidas da família: EpiPen, inalador para asma, anti-histamínico, adesivo médico',
  'At least one adult should hold current paediatric first aid certification  courses recertify every 3 years; childminders are legally required to hold this':
    'Pelo menos um adulto deve ter certificação atualizada de primeiros socorros pediátricos — os cursos requerem recertificação a cada 3 anos; as amas são legalmente obrigadas a possuí-la',
  'Both adults and any regular babysitter or caregiver must know exactly where the first aid kit is  ideally in the same location permanently':
    'Os dois adultos e qualquer babysitter ou cuidador regular têm de saber exatamente onde está o kit — idealmente sempre no mesmo sítio',
  'Who calls 999; who takes which child; who grabs the emergency document pack; who checks other bedrooms  ambiguity in an actual emergency costs lives':
    'Quem liga o 112; quem leva qual criança; quem agarra a pasta de emergência; quem verifica os outros quartos — ambiguidade numa emergência real custa vidas',
  'Gas isolation valve, electrical consumer unit, water stopcock  not just know where they are; physically show the other adult the operation':
    'Válvula de corte do gás, quadro elétrico, torneira de corte da água — não basta saber onde estão; mostre fisicamente ao outro adulto como funcionam',
  'A practised drill completes in under 2 minutes; an unpracticed one fails under the stress of an actual alarm  practice is non-negotiable':
    'Um simulacro praticado completa-se em menos de 2 minutos; um não praticado falha sob o stress de um alarme real — praticar não é opcional',
  'Practice every exit route for fire including at night; identify which window can be safely exited; walk the route, do not just describe it':
    'Pratica cada saída de emergência para incêndio, incluindo à noite; identifica por que janelas se pode sair em segurança; percorre o trajeto, não te limites a descrevê-lo',
  'Stranger awareness, knowing home address and parent phone number, what to do if lost, how to call emergency services.':
    'Consciência sobre estranhos, saber a morada de casa e o número de telemóvel dos pais, o que fazer se se perderem, como ligar para os serviços de emergência.',
  'Motion-sensor lights on driveways and entrances. Replace bulbs promptly - darkness invites opportunistic crime.':
    'Luzes com sensor de movimento em entradas e acessos. Substitua as lâmpadas prontamente — a escuridão convida ao crime oportunista.',
  'Track who has house keys: cleaners, neighbours, family. Change locks after lost keys or relationship changes.':
    'Registe quem tem chaves de casa: empregadas de limpeza, vizinhos, família. Mude as fechaduras após perda de chaves ou alterações de relações.',
  'Test alarm, check batteries, update codes periodically. Ensure all adults know how to arm, disarm, and respond to alerts.':
    'Teste o alarme, verifique as pilhas, atualize os códigos periodicamente. Assegure que todos os adultos sabem armar, desarmar e responder aos alertas.',
  'Locks can fail gradually. Test every external door and accessible window. Replace or repair before a security event.':
    'As fechaduras podem falhar gradualmente. Teste cada porta exterior e janela acessível. Substitua ou repare antes de um incidente de segurança.',
  'Camping stove, extra blankets, thermos flasks for hot water. Winter power outages with children require advance planning.':
    'Fogão de campismo, cobertores extra, termos para água quente. Cortes de energia no inverno com crianças exigem planeamento antecipado.',
  'Both adults must know how to shut off water, electricity, and gas in an emergency. Test annually.':
    'Ambos os adultos devem saber como cortar a água, a eletricidade e o gás numa emergência. Teste anualmente.',
  'Communication during power outages depends on charged devices. Keep a power bank charged at all times.':
    'A comunicação durante cortes de energia depende de dispositivos carregados. Mantenha um power bank sempre carregado.',
  'One torch per floor minimum. Check batteries quarterly. Children should know where torches are kept.':
    'No mínimo uma lanterna por piso. Verifique as pilhas trimestralmente. As crianças devem saber onde as lanternas estão guardadas.',
  'If in a flood-risk area: sandbags, valuables elevated, insurance documentation accessible, evacuation route known.':
    'Se estiver numa zona de risco de inundação: sacos de areia, objetos de valor em local elevado, documentação do seguro acessível, rota de evacuação conhecida.',
  'Snow, flooding, fallen trees - know 2-3 alternative routes and have a decision framework for when to keep children home.':
    'Neve, inundações, árvores caídas — conheça 2–3 rotas alternativas e tenha critérios definidos para decidir quando manter as crianças em casa.',
  'Fans, blackout blinds, hydration supplies, knowing signs of heat stroke in children. Climate change makes this increasingly relevant.':
    'Ventoinhas, estores blackout, reservas de hidratação, saber reconhecer sinais de golpe de calor em crianças. As alterações climáticas tornam isto cada vez mais relevante.',
  'Secure garden furniture, close windows, move vehicles from under trees, charge devices, fill water containers.':
    'Prenda os móveis de jardim, feche as janelas, afaste os veículos de debaixo das árvores, carregue os dispositivos, encha recipientes de água.',
  'Correctly fitted helmet, replaced after any impact, sized up as the child grows. Non-negotiable for every journey.':
    'Capacete bem ajustado, substituído após qualquer impacto, com tamanho adequado à medida que a criança cresce. Inegociável em cada percurso.',
  'Brake function, tyre pressure, chain lubrication, handlebar height, seat height - check monthly and before any road use.':
    'Funcionamento dos travões, pressão dos pneus, lubrificação da corrente, altura do guiador, altura do selim — verificar mensalmente e antes de qualquer utilização na estrada.',
  "Pavement only, dismount at roads, speed limits near pedestrians. Children's scooter control is often overestimated by parents.":
    'Apenas no passeio, desmontar junto às estradas, limites de velocidade perto de peões. O controlo da trotinete pelas crianças é frequentemente sobrestimado pelos pais.',
  'Cycle together multiple times before allowing independent cycling. Identify and mitigate every hazard point on the route.':
    'Pedale junto várias vezes antes de permitir que andem de bicicleta sozinhos. Identifique e mitigue cada ponto de perigo no percurso.',
  'Lock bikes at home and at school. Record frame numbers and photograph each bike for insurance and police reports.':
    'Tranque as bicicletas em casa e na escola. Registe os números do quadro e fotografe cada bicicleta para fins de seguro e queixas policiais.',
  'Progress from pavements to quiet roads to Bikeability training. Road sense develops over years and cannot be rushed.':
    'Progrida dos passeios para estradas tranquilas até à formação em ciclismo. A consciência rodoviária desenvolve-se ao longo de anos e não pode ser acelerada.',
  'Manage carpool schedules with other families: who drives which day, handling cancellations, ensuring car seats are transferred.':
    'Gira os horários de boleia partilhada com outras famílias: quem conduz em que dia, gestão de cancelamentos, garantir que as cadeirinhas são transferidas.',
  'Different children need different seats. Swapping between vehicles requires correct installation every time.':
    'Crianças diferentes precisam de cadeirinhas diferentes. A troca entre veículos requer instalação correta de cada vez.',
  "If the car won't start, if the bus is cancelled, if the road is flooded - every regular journey needs a Plan B that doesn't require improvisation.":
    'Se o carro não pegar, se o autocarro for cancelado, se a estrada estiver inundada — cada percurso habitual precisa de um Plano B que não exija improviso.',
  'Seatbelt compliance, sibling conflict in the car, road safety on foot. Every journey is a supervision task, not just transport.':
    'Cumprimento do uso do cinto, conflitos entre irmãos no carro, segurança rodoviária a pé. Cada viagem é uma tarefa de supervisão, não apenas transporte.',
  'Resident permits, school drop-off zones, parking fines - one missed renewal or wrong parking costs money and time.':
    'Dísticos de residente, zonas de paragem escolar, multas de estacionamento — uma renovação esquecida ou um estacionamento errado custa dinheiro e tempo.',
  "Ensure bus/train passes are valid and topped up. Children's passes have age-based expiry that requires renewal.":
    'Assegure que os passes de autocarro/comboio estão válidos e carregados. Os passes infantis têm validade baseada na idade que requer renovação.',
  'Check traffic apps, weather forecast, and roadworks before departure. Route may need to change daily.':
    'Verifique as aplicações de trânsito, a previsão meteorológica e as obras na estrada antes de partir. O percurso pode ter de mudar diariamente.',
  'Fuel, parking, bus fares, train tickets, cycling maintenance - total monthly transport cost is often underestimated.':
    'Combustível, estacionamento, tarifas de autocarro, bilhetes de comboio, manutenção da bicicleta — o custo mensal total de transporte é frequentemente subestimado.',
  'If the usual bus route is disrupted, know the alternative. Check transport apps before departure during disruption periods.':
    'Se o percurso habitual de autocarro for interrompido, conheça a alternativa. Verifique as aplicações de transportes antes de sair durante períodos de perturbação.',
  'Annual season tickets require renewal planning. Compare costs: season ticket vs. pay-as-you-go vs. cycling.':
    'Os passes anuais requerem planeamento de renovação. Compare custos: passe anual vs. pagamento por viagem vs. bicicleta.',
  'Not all buses are accessible, not all stations have lifts. Route planning with a pushchair requires specific research.':
    'Nem todos os autocarros são acessíveis, nem todas as estações têm elevadores. O planeamento de percursos com carrinho de bebé requer pesquisa específica.',
  'Reading bus numbers, understanding timetables, tapping Oyster cards, journey planning. Builds independence progressively.':
    'Ler os números dos autocarros, compreender horários, passar cartões de transporte, planear percursos. Constrói a independência progressivamente.',
  'Gradual time zone adjustment, maintaining sleep routines, re-establishing normal schedule within 2-3 days of return.':
    'Ajuste gradual ao fuso horário, manutenção das rotinas de sono, restabelecimento do horário normal dentro de 2–3 dias após o regresso.',
  'Audiobooks, snacks, games, comfort toys, travel pillows, sick bags. A well-prepared car journey is bearable; an unprepared one is miserable.':
    'Audiolivros, snacks, jogos, peluches de conforto, almofadas de viagem, sacos de enjoo. Uma viagem de carro bem preparada é suportável; uma sem preparação é penosa.',
  'Children need breaks every 2 hours maximum. Identify service stations with play areas, changing facilities, and food options.':
    'As crianças precisam de pausas no máximo a cada 2 horas. Identifique áreas de serviço com zonas de brincadeira, fraldário e opções de alimentação.',
  'Passports, boarding passes, hotel confirmations, insurance, EHIC, medication, emergency contacts - create a checklist and verify the night before.':
    'Passaportes, cartões de embarque, confirmações de hotel, seguro, Cartão Europeu de Seguro de Doença, medicação, contactos de emergência — crie uma checklist e verifique na véspera.',
  'Early booking reduces cost significantly. Airport parking, family railcards, advance tickets - plan before prices rise.':
    'A reserva antecipada reduz significativamente os custos. Estacionamento no aeroporto, cartões ferroviários familiares, bilhetes antecipados — planeie antes que os preços subam.',
  'Never start Monday with an empty tank. Weekend refuel prevents rushed weekday detours.':
    'Nunca comece a segunda-feira com o depósito vazio. Abastecer ao fim de semana evita desvios apressados durante a semana.',
  'Dirty windscreens in low sun or rain cause dangerous visibility reduction. Clean inside and outside weekly.':
    'Para-brisas sujos com sol rasante ou chuva causam redução perigosa de visibilidade. Limpe por dentro e por fora semanalmente.',
  "Children's artwork, snack wrappers, water bottles, forgotten toys - a weekly vehicle reset prevents gradual chaos.":
    'Desenhos das crianças, embalagens de snacks, garrafas de água, brinquedos esquecidos — uma limpeza semanal do veículo previne o caos gradual.',
  'Working aux cables, charged tablets, audiobook library, car-appropriate toys. A prepared car journey is a calm car journey.':
    'Cabos auxiliares a funcionar, tablets carregados, biblioteca de audiolivros, brinquedos adequados para o carro. Uma viagem preparada é uma viagem tranquila.',
  'Tissues, wipes, plastic bags, spare clothes for young children, phone charger, umbrella - maintain the vehicle kit.':
    'Lenços, toalhitas, sacos de plástico, roupa suplente para crianças pequenas, carregador de telemóvel, guarda-chuva — mantenha o kit do veículo.',
  'When one parent arrives home, a 5-minute verbal handover prevents information gaps that cause duplicate effort or missed tasks.':
    'Quando um dos pais chega a casa, uma passagem verbal de informação de 5 minutos evita lacunas que causam esforço duplicado ou tarefas esquecidas.',
  'Permission slips, appointment letters, event flyers, school menus - one location where all household paper lives until actioned.':
    'Autorizações, cartas de consultas, folhetos de eventos, ementas escolares — um único local onde toda a correspondência do lar fica até ser tratada.',
  'Playdate invitations, party RSVPs, emergency contacts, carpool coordination - all require parent contact details. Build and maintain the list.':
    'Convites para brincar, confirmações de festas, contactos de emergência, coordenação de boleias — tudo requer contactos dos pais. Construa e mantenha a lista.',
  'ClassDojo, Seesaw, ParentMail, WhatsApp parent groups - multiple communication channels require daily monitoring.':
    'ClassDojo, Seesaw, ParentMail, grupos de WhatsApp de pais — múltiplos canais de comunicação requerem monitorização diária.',
  'Open all letters, sort into action/file/bin. Empty school bags completely. Undiscovered permission slips miss deadlines.':
    'Abra todas as cartas, separe em ação/arquivo/lixo. Esvazie completamente as mochilas escolares. Autorizações não descobertas falham prazos.',
  'Emails from teachers, Class Dojo messages, payment requests, trip permissions - delayed responses cause follow-up chasing.':
    'Emails de professores, mensagens do Class Dojo, pedidos de pagamento, autorizações de visitas de estudo — respostas atrasadas geram insistências.',
  'Major purchase receipts, warranty cards, guarantee certificates. When the washing machine fails at 23 months, you need the 24-month warranty proof immediately.':
    'Recibos de compras importantes, cartões de garantia, certificados de garantia. Quando a máquina de lavar avaria aos 23 meses, é preciso a prova de garantia de 24 meses imediatamente.',
  'Electronics, jewellery, bicycles, musical instruments. Photograph each item with serial number visible. Essential for insurance claims after theft or fire.':
    'Eletrónica, joalharia, bicicletas, instrumentos musicais. Fotografe cada artigo com o número de série visível. Essencial para reclamações de seguro após roubo ou incêndio.',
  'Vacuum bags, water filter cartridges, fridge water filters, dishwasher salt, washing machine cleaner. Running out disables the appliance.':
    'Sacos de aspirador, cartuchos de filtro de água, filtros de água do frigorífico, sal para a máquina de lavar loiça, detergente de limpeza da máquina de lavar roupa. Ficarem esgotados inutiliza o eletrodoméstico.',
  'Total household contents value increases as items are acquired. Underinsurance means partial payout on a total-loss claim. Update sum insured annually.':
    'O valor total do recheio da casa aumenta à medida que se adquirem artigos. Um seguro insuficiente significa indemnização parcial numa reclamação por perda total. Atualize o capital segurado anualmente.',
  'Boiler: 10-15 years. Washing machine: 8-12 years. Fridge: 10-15 years. Anticipating replacement prevents emergency purchasing at inflated prices.':
    'Caldeira: 10–15 anos. Máquina de lavar: 8–12 anos. Frigorífico: 10–15 anos. Antecipar a substituição evita compras de emergência a preços inflacionados.',
  'Vaccination records, allergy details, past illnesses, specialist reports, medication history. Required at every new medical appointment.':
    'Registos de vacinação, detalhes de alergias, doenças anteriores, relatórios de especialistas, historial de medicação. Necessário em cada nova consulta médica.',
  'Bedtime routine steps, food preferences, medication locations, alarm codes, pet feeding. A grandparent or babysitter should be able to run the house from written instructions.':
    'Passos da rotina de deitar, preferências alimentares, localização da medicação, códigos do alarme, alimentação dos animais. Um avô ou babysitter deve conseguir gerir a casa a partir de instruções escritas.',
  'Dripping tap, squeaky door, missing tile, broken blind - maintain a list and batch-address periodically rather than forgetting.':
    'Torneira a pingar, porta a ranger, azulejo em falta, estore partido — mantenha uma lista e resolva em lote periodicamente em vez de se esquecer.',
  'Digital or physical filing of every appliance manual. When the dishwasher shows error code E4, you need the manual immediately.':
    'Arquivo digital ou físico de todos os manuais dos eletrodomésticos. Quando a máquina de lavar loiça mostra o código de erro E4, é preciso o manual imediatamente.',
  'Plumber, electrician, locksmith, roofer, boiler engineer - record names, numbers, quality assessment, and dates of work.':
    'Canalizador, eletricista, serralheiro, telhador, técnico de caldeiras — registe nomes, números, avaliação da qualidade e datas dos trabalhos.',
  'Note gift ideas when mentioned casually. Birthday and Christmas shopping under time pressure produces poor gifts and overspending.':
    'Anote ideias para presentes quando são mencionadas casualmente. Compras de aniversário e Natal sob pressão de tempo resultam em prendas fracas e gastos excessivos.',
  'Published rota: who does what, when. Visible accountability reduces the invisible manager burden.':
    'Escala publicada: quem faz o quê, quando. A responsabilização visível reduz o fardo do gestor invisível.',
  'Dripping tap, squeaky hinge, missing grout, broken blind. Document everything; batch-address quarterly.':
    'Torneira a pingar, dobradiça a ranger, rejuntamento em falta, estore partido. Documente tudo; resolva em lote trimestralmente.',
  'Shared digital list that both adults and older children can add to. When something runs low, it goes on the list immediately.':
    'Lista digital partilhada à qual ambos os adultos e as crianças mais velhas podem acrescentar. Quando algo está a acabar, vai para a lista imediatamente.',
  'Current sizes for each child, items approaching too-small, seasonal needs list. Prevents emergency shopping under time pressure.':
    'Tamanhos atuais de cada criança, peças que estão a ficar pequenas, lista de necessidades sazonais. Previne compras de emergência sob pressão de tempo.',
  'Cleaning products, toiletries, batteries, lightbulbs, bin bags - know the consumption rate and buy before running out.':
    'Produtos de limpeza, artigos de higiene, pilhas, lâmpadas, sacos do lixo — conheça a taxa de consumo e compre antes de acabarem.',
  'Bills, letters, junk mail, school communications, official documents. Sort into: action required, file, recycle. Do not let post accumulate unopened.':
    'Contas, cartas, publicidade, comunicações da escola, documentos oficiais. Separe em: ação necessária, arquivo, reciclagem. Não deixe o correio acumular-se por abrir.',
  'Register with Mail Preference Service, opt out of unaddressed mail, unsubscribe from catalogues. Reduces daily processing volume.':
    'Registe-se no serviço de preferências de correio, recuse correspondência não endereçada, cancele a subscrição de catálogos. Reduz o volume diário de processamento.',
  'Bills to pay, forms to complete, appointments to book, renewals to action. Delay turns simple tasks into urgent crises.':
    'Contas para pagar, formulários para preencher, consultas para marcar, renovações para tratar. O atraso transforma tarefas simples em crises urgentes.',
  'Repackage items, print return labels, arrange collection or drop-off, track refund processing. Return windows expire - act within 48 hours of deciding to return.':
    'Reembale os artigos, imprima as etiquetas de devolução, organize a recolha ou entrega, acompanhe o processamento do reembolso. Os prazos de devolução expiram — aja dentro de 48 horas após decidir devolver.',
  'Multiple active orders from different retailers. Track delivery dates, arrange redelivery for missed packages, manage safe-place instructions.':
    'Múltiplas encomendas ativas de diferentes retalhistas. Acompanhe as datas de entrega, organize a reentrega de pacotes falhados, gira as instruções de local seguro.',
  'Swimming lessons, music practice, bin collection day, meter reading dates - enter all recurring items once and verify at start of each term/year.':
    'Aulas de natação, prática de música, dia de recolha do lixo, datas de leitura do contador — introduza todos os itens recorrentes uma vez e verifique no início de cada período/ano.',
  'A 3pm appointment that requires 30 minutes travel means leaving at 2:25. Without travel time in the calendar, scheduling creates false availability.':
    'Uma consulta às 15h que requer 30 minutos de viagem significa sair às 14h25. Sem o tempo de deslocação no calendário, o agendamento cria uma falsa disponibilidade.',
  'Visual distinction between work, school, medical, social, and household tasks enables quick scanning and conflict detection.':
    'A distinção visual entre tarefas de trabalho, escola, saúde, sociais e domésticas permite uma consulta rápida e a deteção de conflitos.',
  'When two commitments overlap, one adult must resolve it. Unresolved conflicts become day-of crises.':
    'Quando dois compromissos se sobrepõem, um dos adultos deve resolver. Conflitos não resolvidos tornam-se crises no próprio dia.',
  'Work meetings, travel, late finishes - all must be visible on the household calendar to enable accurate planning.':
    'Reuniões de trabalho, viagens, saídas tardias — tudo deve estar visível no calendário do lar para permitir um planeamento preciso.',
  'Every appointment, playdate, deadline, and delivery must go into the shared calendar at the point of commitment, not later.':
    'Cada consulta, encontro para brincar, prazo e entrega deve ir para o calendário partilhado no momento do compromisso, não depois.',
  'Named tasks, clear expectations, review at end of week. Builds responsibility and reduces adult workload over time.':
    'Tarefas nomeadas, expectativas claras, revisão no final da semana. Constrói responsabilidade e reduz a carga de trabalho dos adultos ao longo do tempo.',
  "Childminder, cleaner, gardener, tutor - confirm each person's schedule for the week. Don't assume recurring arrangements are unchanged.":
    'Ama, empregada de limpeza, jardineiro, explicador — confirme o horário de cada pessoa para a semana. Não assuma que os acordos recorrentes se mantêm inalterados.',
  'Permission slip due Tuesday, dentist Wednesday, direct debit Thursday - surface the non-negotiable deadlines at the start of the week.':
    'Autorização a entregar terça-feira, dentista quarta-feira, débito direto quinta-feira — identifique os prazos inegociáveis no início da semana.',
  "Every week has one day that's harder than the others. Identify it in advance and reduce other demands on that day.":
    'Todas as semanas têm um dia mais difícil do que os outros. Identifique-o com antecedência e reduza as restantes exigências nesse dia.',
  'A printed or digital weekly overview posted in the kitchen: who is where, when, who is collecting whom. Visual reference reduces daily questions.':
    'Um resumo semanal impresso ou digital afixado na cozinha: quem está onde, quando, quem vai buscar quem. A referência visual reduz as perguntas diárias.',
  'Reduces daily \\"what\'s for dinner?\\" negotiations. Children who know the plan resist less at mealtimes.':
    'Reduz as negociações diárias de \\"o que é o jantar?\\". As crianças que conhecem o plano resistem menos à hora das refeições.',
  'Adults deprioritise own grooming when household demands are high. Neglecting personal appearance affects professional credibility and self-esteem.':
    'Os adultos desvalorizam os próprios cuidados pessoais quando as exigências domésticas são elevadas. Descurar a aparência pessoal afeta a credibilidade profissional e a autoestima.',
  'Adults in caregiving roles often wear the same worn-out clothes for years. Assess wardrobe seasonally and budget for replacements.':
    'Adultos em funções de cuidador usam frequentemente a mesma roupa gasta durante anos. Avalie o guarda-roupa sazonalmente e orce para substituições.',
  'Assess work clothing seasonally. Worn or ill-fitting professional clothing affects career perception.':
    'Avalie a roupa de trabalho sazonalmente. Roupa profissional gasta ou com mau corte afeta a perceção profissional.',
  'Contact lenses, skincare, deodorant, razors - running out causes morning disruption. Maintain a minimum 2-week buffer.':
    'Lentes de contacto, cuidados de pele, desodorizante, lâminas de barbear — ficarem esgotados causa perturbação matinal. Mantenha um stock mínimo de 2 semanas.',
  "Adults deprioritise their own health appointments in favour of children's. Book alongside children's appointments for efficiency.":
    'Os adultos adiam as suas próprias consultas de saúde a favor das dos filhos. Marque em paralelo com as consultas das crianças para maior eficiência.',
  'Unspoken needs become resentment. Articulate what you need to function sustainably - rest, help, time, acknowledgement.':
    'Necessidades não expressas transformam-se em ressentimento. Articule aquilo de que precisa para funcionar de forma sustentável — descanso, ajuda, tempo, reconhecimento.',
  'Not exercise for health, not socialising for obligation - one activity that exists solely because it brings joy.':
    'Não exercício por saúde, nem socialização por obrigação — uma atividade que existe unicamente porque traz alegria.',
  'Adult friendships atrophy without deliberate maintenance. Schedule a monthly call, coffee, or activity.':
    'As amizades adultas atrofiam sem manutenção deliberada. Agende uma chamada, café ou atividade mensal.',
  'Irritability, insomnia, resentment, loss of motivation, physical symptoms - recognise the signs in yourself before others point them out.':
    'Irritabilidade, insónia, ressentimento, perda de motivação, sintomas físicos — reconheça os sinais em si próprio antes que os outros os apontem.',
  'Reading, exercise, creative pursuits, socialising - personal fulfilment is not selfish, it is sustainability. Schedule it or lose it.':
    'Leitura, exercício, atividades criativas, socialização — a realização pessoal não é egoísmo, é sustentabilidade. Agende-a ou perca-a.',
  'Devices fragment attention. Designate phone-free periods during meals, bedtime, and weekend activities.':
    'Os dispositivos fragmentam a atenção. Designe períodos sem telemóvel durante as refeições, à hora de dormir e nas atividades de fim de semana.',
  'School gate friendships, NCT groups, local parent meetups. These relationships provide practical support and emotional solidarity.':
    'Amizades à porta da escola, grupos de pais, encontros locais de pais. Estas relações proporcionam apoio prático e solidariedade emocional.',
  'Pre-parent friendships provide identity continuity. They require extra effort but are worth preserving.':
    'As amizades anteriores à parentalidade proporcionam continuidade de identidade. Requerem esforço extra mas vale a pena preservá-las.',
  "If you can't name 3 people you could call in a crisis, your support network needs rebuilding. This is a priority, not a luxury.":
    'Se não consegue nomear 3 pessoas a quem poderia ligar numa crise, a sua rede de apoio precisa de ser reconstruída. Isto é uma prioridade, não um luxo.',
  'Not every invitation is restorative. Protect energy by declining events that feel obligatory rather than enjoyable.':
    'Nem todos os convites são revitalizantes. Proteja a sua energia recusando eventos que pareçam obrigatórios em vez de agradáveis.',
  'Each adult needs social connection outside the household. A monthly outing with friends requires planning and childcare coordination.':
    'Cada adulto precisa de contacto social fora do lar. Uma saída mensal com amigos requer planeamento e coordenação de cuidados infantis.',
  "Adults defer own clothing needs for years. Assess what fits, what's worn, what's missing. Budget for basics and replacements.":
    'Os adultos adiam as próprias necessidades de vestuário durante anos. Avalie o que serve, o que está gasto, o que falta. Orce para peças básicas e substituições.',
  'Adults - especially primary carers - often exclude their own clothing from the household budget. This is unsustainable and affects self-esteem.':
    'Os adultos — especialmente os cuidadores principais — frequentemente excluem o próprio vestuário do orçamento do lar. Isto é insustentável e afeta a autoestima.',
  "A small number of versatile, quality pieces reduces daily decision fatigue and ensures you're always presentable. Quality over quantity.":
    'Um número reduzido de peças versáteis e de qualidade reduz a fadiga de decisão diária e garante que está sempre apresentável. Qualidade acima de quantidade.',
  'Winter coats, summer dresses, layering pieces. Clean before storing. Vacuum bags for bulky items. Moth protection for woollens.':
    'Casacos de inverno, vestidos de verão, peças de sobreposição. Lave antes de guardar. Sacos de vácuo para peças volumosas. Proteção antitraça para lãs.',
  "Hybrid working, compressed hours, term-time only, job share - reassess what's possible and optimal as children's needs change.":
    'Trabalho híbrido, horário comprimido, trabalho apenas em período letivo, partilha de funções — reavalie o que é possível e ótimo à medida que as necessidades das crianças mudam.',
  'Parenting demands can cause professional stagnation. Allocate time for learning even during intensive caregiving periods.':
    'As exigências da parentalidade podem causar estagnação profissional. Reserve tempo para aprendizagem mesmo durante períodos intensivos de cuidado.',
  'Keep CV current even if not job-seeking. Opportunities arise unexpectedly and a stale CV costs them.':
    'Mantenha o currículo atualizado mesmo que não esteja à procura de emprego. As oportunidades surgem inesperadamente e um currículo desatualizado custa-lhe essas oportunidades.',
  'Leaving work on time, not checking emails during family time, using annual leave fully - each boundary requires active defence.':
    'Sair do trabalho a horas, não verificar emails durante o tempo em família, usar as férias na totalidade — cada limite requer defesa ativa.',
  'Professional isolation increases during intensive parenting years. Maintain 2-3 key professional relationships actively.':
    'O isolamento profissional aumenta durante os anos de parentalidade intensiva. Mantenha ativamente 2–3 relações profissionais chave.',
  'Is the current role sustainable with household demands? Are there flexible working options not yet explored?':
    'O cargo atual é sustentável com as exigências domésticas? Existem opções de trabalho flexível ainda não exploradas?',
  'Most adults vastly underestimate their screen time. Weekly review creates awareness and accountability.':
    'A maioria dos adultos subestima vastamente o seu tempo de ecrã. A revisão semanal cria consciência e responsabilização.',
  'Bedrooms device-free, dining table phone-free. Physical rules are easier to maintain than willpower-based ones.':
    'Quartos sem dispositivos, mesa de jantar sem telemóveis. Regras físicas são mais fáceis de manter do que as baseadas em força de vontade.',
  'Doom-scrolling and constant news checking degrade mental health. Set specific times for news consumption.':
    'O scroll compulsivo e a verificação constante de notícias degradam a saúde mental. Defina horários específicos para o consumo de notícias.',
  'Only essential notifications should ping. Everything else should be checked intentionally, not reactively.':
    'Apenas as notificações essenciais devem apitar. Tudo o resto deve ser verificado intencionalmente, não reativamente.',
  'If you check your phone during dinner, children learn that dinner is interruptible. Consistency between rules and modelling.':
    'Se verifica o telemóvel durante o jantar, as crianças aprendem que o jantar é interrompível. Consistência entre regras e exemplo.',
  'Email overwhelm is a real cognitive drain. Monthly unsubscribe session reduces daily processing burden.':
    'A sobrecarga de emails é um verdadeiro desgaste cognitivo. Uma sessão mensal de cancelamento de subscrições reduz o fardo diário de processamento.',
  'Financial independence within a partnership is healthy. Both adults should have accessible individual funds.':
    'A independência financeira dentro de uma relação é saudável. Ambos os adultos devem ter fundos individuais acessíveis.',
  'Income protection, critical illness, life insurance - cover that protects the individual and the family if they cannot work.':
    'Proteção de rendimento, seguro de doença grave, seguro de vida — cobertura que protege o indivíduo e a família caso não possa trabalhar.',
  'Especially important for the adult who reduced working hours for childcare. Career breaks create pension gaps that compound over decades.':
    'Especialmente importante para o adulto que reduziu o horário de trabalho para cuidar dos filhos. As pausas na carreira criam lacunas na reforma que se agravam ao longo de décadas.',
  'Particularly for the primary caregiver: ensure salary keeps pace with market rate. Caregiving years should not permanently suppress earning potential.':
    'Particularmente para o cuidador principal: assegure que o salário acompanha o valor de mercado. Os anos dedicados ao cuidado não devem suprimir permanentemente o potencial de rendimento.',
  "Both adults must actively facilitate the other's personal time. This is not permission-seeking - it is mutual investment in each other's wellbeing.":
    'Ambos os adultos devem facilitar ativamente o tempo pessoal do outro. Isto não é pedir autorização — é um investimento mútuo no bem-estar de cada um.',
  'Not exercise for health, not socialising out of obligation - something that makes you interesting and fulfilled as an individual. Music, art, writing, learning, creating.':
    'Não exercício por saúde, nem socialização por obrigação — algo que o torne interessante e realizado como indivíduo. Música, arte, escrita, aprendizagem, criação.',
  'The pull to use personal time for household tasks is powerful. Resist it. The household will survive one hour without your management.':
    'A tentação de usar o tempo pessoal para tarefas domésticas é forte. Resista. O lar sobreviverá uma hora sem a sua gestão.',
  'Track whether scheduled personal time was taken or sacrificed. Consistent sacrifice is a burnout trajectory that must be corrected.':
    'Acompanhe se o tempo pessoal agendado foi aproveitado ou sacrificado. O sacrifício constante é uma trajetória de esgotamento que deve ser corrigida.',
  'If it is not in the calendar with the same status as a work meeting, it will be displaced by household demands every single time.':
    'Se não estiver no calendário com o mesmo estatuto que uma reunião de trabalho, será substituído pelas exigências domésticas de todas as vezes.',
  'Babysitter booking, bedtime routine briefing, and backup plan if the sitter cancels.':
    'Reserva de babysitter, briefing sobre a rotina de deitar e plano alternativo caso a babysitter cancele.',
  'Stock a range including quality non-alcoholic alternatives. Never pressure guests to drink. Designated driver consideration.':
    'Ter uma variedade de bebidas incluindo alternativas sem álcool de qualidade. Nunca pressionar os convidados a beber. Ter em conta quem vai conduzir.',
  'The pressure to present a tidy, welcoming home adds a full cleaning session on top of food preparation.':
    'A pressão de apresentar uma casa arrumada e acolhedora acrescenta uma sessão completa de limpeza para além da preparação da comida.',
  'Board games, garden activities, themed evenings. Hosting is richer when it includes shared experience beyond a meal.':
    'Jogos de tabuleiro, atividades no jardim, noites temáticas. Receber convidados é mais rico quando inclui experiências partilhadas para além da refeição.',
  'Menu planning considering dietary requirements, shopping, cooking, table setting, and post-dinner cleaning.':
    'Planeamento do menu tendo em conta restrições alimentares, compras, cozinhar, pôr a mesa e limpeza após o jantar.',
  'Social reciprocity requires tracking: who hosted last, who is owed an invitation. Letting the balance drift creates awkwardness.':
    'A reciprocidade social exige acompanhamento: quem recebeu por último, a quem se deve um convite. Deixar o equilíbrio descuidar-se gera situações constrangedoras.',
  "First day of school doorstep photos, birthday morning room decoration, half-birthday surprises. These moments don't happen spontaneously - they are planned by one adult.":
    'Fotos à porta no primeiro dia de escola, decoração do quarto na manhã de aniversário, surpresas de meio aniversário. Estes momentos não acontecem espontaneamente — são planeados por um adulto.',
  "When the child starts questioning, handle with sensitivity. Protect younger siblings' belief. Transition from believing to being part of the magic for others.":
    'Quando a criança começa a questionar, lidar com sensibilidade. Proteger a crença dos irmãos mais novos. Fazer a transição de acreditar para fazer parte da magia para os outros.',
  'Capture the look on their face when they find Easter eggs, the letter to Santa, the lost tooth in the pillow. These photos become the most treasured.':
    'Captar a expressão do rosto quando encontram os ovos da Páscoa, a carta ao Pai Natal, o dente perdido debaixo da almofada. Estas fotos tornam-se as mais preciosas.',
  'Letters, gifts under pillows, stockings, carrot for reindeer, footprints in flour. Each ritual requires conceiving the narrative, planning the details, and executing without being caught.':
    'Cartas, presentes debaixo da almofada, meias de Natal, cenoura para as renas, pegadas na farinha. Cada ritual exige conceber a narrativa, planear os detalhes e executar sem ser apanhado.',
  'Fill advent calendar daily (24 small gifts or activities), manage excitement levels, create anticipation without over-promising.':
    'Preencher diariamente o calendário do Advento (24 pequenos presentes ou atividades), gerir os níveis de entusiasmo, criar expectativa sem prometer demais.',
  'Purchase and store gifts where children cannot find them. Wrap after bedtime. Manage delivery packaging that reveals contents. This is a multi-week stealth operation.':
    'Comprar e guardar presentes onde as crianças não os encontrem. Embrulhar depois de estarem deitadas. Gerir embalagens de entrega que revelem o conteúdo. É uma operação furtiva de várias semanas.',
  'If hosting at home: deep clean, set up decorations, prepare food, manage the event, then complete post-party restoration.':
    'Se a festa for em casa: limpeza profunda, montar decorações, preparar comida, gerir o evento e depois fazer a reposição total pós-festa.',
  'Collect allergy and dietary information from all parents. Provide safe alternatives. One missed allergy is a medical emergency.':
    'Recolher informação sobre alergias e restrições alimentares de todos os pais. Disponibilizar alternativas seguras. Uma alergia esquecida é uma emergência médica.',
  'Help child write or draw thank-you notes. Model gratitude. Keep a gift log to remember who gave what.':
    'Ajudar a criança a escrever ou desenhar cartões de agradecimento. Dar o exemplo de gratidão. Manter um registo dos presentes para lembrar quem deu o quê.',
  'Venue, theme, catering, entertainment, invitations, party bags - each decision cascades into logistics. Last-minute parties are expensive and stressful.':
    'Local, tema, catering, animação, convites, saquinhos de lembranças — cada decisão gera uma cadeia logística. Festas de última hora são caras e stressantes.',
  'Assembly of party bags, cake distribution, and sending thank-you messages afterwards.':
    'Preparação dos saquinhos de lembranças, distribuição do bolo e envio de mensagens de agradecimento depois da festa.',
  "The child's own gifts plus gifts for attending friends' parties throughout the year. Track whose party is when.":
    'Os presentes da própria criança mais presentes para as festas dos amigos ao longo do ano. Registar de quem é a festa e quando.',
  'Popular venues and entertainers book 2-3 months ahead. Soft play, outdoor venues, magicians, face painters - research and compare.':
    'Locais e animadores populares esgotam 2-3 meses antes. Parques de diversão, espaços ao ar livre, mágicos, pinturas faciais — pesquisar e comparar.',
  'Digital or physical invitations 3-4 weeks ahead. Chase non-responders. Final numbers needed for catering and party bags.':
    'Convites digitais ou físicos com 3-4 semanas de antecedência. Contactar quem não respondeu. Números finais necessários para o catering e os saquinhos.',
  'Who visits whom, when, for how long. Managing multiple family obligations during a short holiday period requires diplomatic negotiation.':
    'Quem visita quem, quando, durante quanto tempo. Gerir múltiplas obrigações familiares durante um curto período de férias requer negociação diplomática.',
  'Tree, decorations, advent calendars, outdoor lights - children expect seasonal transformation. Storage, setup, and removal each take hours.':
    'Árvore, decorações, calendários do Advento, luzes exteriores — as crianças esperam uma transformação sazonal. Armazenamento, montagem e desmontagem levam horas cada.',
  "Sugar, late nights, routine disruption, gift anticipation - children's behaviour deteriorates through December. Manage expectations proactively.":
    'Açúcar, noites tardias, perturbação da rotina, expectativa dos presentes — o comportamento das crianças deteriora-se ao longo de dezembro. Gerir as expectativas de forma proativa.',
  'Take down decorations, pack carefully, label boxes, dispose of tree, return to normal household operation.':
    'Retirar as decorações, embalar com cuidado, etiquetar as caixas, desfazer-se da árvore, voltar ao funcionamento normal da casa.',
  'Children, partner, extended family, teachers, childminder - create a master gift list with budget allocation per person.':
    'Crianças, parceiro/a, família alargada, professores, ama — criar uma lista principal de presentes com orçamento atribuído por pessoa.',
  'Christmas or equivalent celebration meal for extended family requires multi-day preparation planning. Work backward from serving time.':
    'A refeição de Natal ou celebração equivalente para a família alargada requer planeamento de vários dias. Planear de trás para a frente a partir da hora de servir.',
  'Last-minute shopping is more expensive, lower quality, and adds stress. Complete by mid-December.':
    'Compras de última hora são mais caras, de menor qualidade e acrescentam stress. Concluir até meados de dezembro.',
  'Physical cards, digital updates, or family newsletter. Maintaining connections requires annual effort.':
    'Postais físicos, mensagens digitais ou carta de família. Manter os laços requer um esforço anual.',
  'Cake sales, biscuit decorating, themed food - these requests come frequently and always on busy weeks.':
    'Vendas de bolos, decoração de bolachas, comida temática — estes pedidos surgem frequentemente e sempre em semanas atarefadas.',
  'Non-uniform days, sponsored events, collection drives. Each requires money, preparation, or physical participation.':
    'Dias sem uniforme, eventos de angariação de fundos, recolhas de donativos. Cada um requer dinheiro, preparação ou participação presencial.',
  'End-of-term teacher gifts, collection coordination, card signing. Often falls to one parent who manages for the whole class.':
    'Presentes de fim de período para os professores, coordenação da recolha de dinheiro, assinatura do cartão. Recai frequentemente sobre um dos pais que gere tudo pela turma.',
  'World Book Day, Halloween, charity days, cultural celebrations - last-minute costume creation is a recurring stress point.':
    'Dia do Livro, Halloween, dias solidários, celebrações culturais — a criação de fatos à última hora é uma fonte recorrente de stress.',
  'Specific items requested by school with short notice. Add to shopping list when the request arrives, not the night before.':
    'Itens específicos pedidos pela escola com pouco aviso prévio. Adicionar à lista de compras quando o pedido chega, não na véspera.',
  'Heating efficiency drops dramatically with air leaks around doors and windows. Fix before heating season begins.':
    'A eficiência do aquecimento cai drasticamente com fugas de ar em torno de portas e janelas. Reparar antes do início da época de aquecimento.',
  'Store outdoor toys, drain paddling pools, clean and oil garden tools. Left-out equipment degrades over winter.':
    'Guardar brinquedos de exterior, esvaziar piscinas insufláveis, limpar e lubrificar ferramentas de jardim. O equipamento deixado de fora degrada-se durante o inverno.',
  'Autumn leaves block gutters and downpipes. Blocked drainage causes water damage to walls and foundations over winter.':
    'As folhas de outono entopem caleiras e tubos de queda. A drenagem bloqueada causa danos por água nas paredes e fundações durante o inverno.',
  'Security lights, path lights, porch light. Replace bulbs and check timers before clocks go back.':
    'Luzes de segurança, iluminação de caminhos, luz da entrada. Substituir lâmpadas e verificar temporizadores antes da mudança da hora.',
  "Paracetamol (adult and child), ibuprofen, thermometer, honey, tissues, vapour rub. Don't shop for medicine when ill.":
    'Paracetamol (adulto e criança), ibuprofeno, termómetro, mel, lenços, pomada descongestionante. Não ir comprar medicamentos quando se está doente.',
  'Iron-on labels, permanent marker, shoe labels. Unlabelled items disappear within the first week. This is tedious but non-negotiable.':
    'Etiquetas de engomar, marcador permanente, etiquetas para sapatos. Itens sem identificação desaparecem na primeira semana. É entediante mas indispensável.',
  'Acknowledge nervousness as normal, arrange playdates with new classmates before term, visit school grounds, maintain reassuring routine.':
    'Reconhecer o nervosismo como normal, organizar encontros com novos colegas antes do início do período, visitar as instalações da escola, manter uma rotina reconfortante.',
  'Attend meet-the-teacher events, read the year group newsletter, understand homework expectations, communication channels, and key dates for the term.':
    'Assistir às reuniões de apresentação dos professores, ler a newsletter do ano escolar, compreender as expectativas em relação aos trabalhos de casa, canais de comunicação e datas importantes do período.',
  "Stationery, textbooks, art supplies, calculator, PE kit, school bag. Cross-reference the school's list item by item. Don't assume last year's supplies are adequate.":
    'Material de escritório, manuais, material de artes, calculadora, equipamento de educação física, mochila. Verificar a lista da escola item a item. Não assumir que o material do ano anterior é suficiente.',
  'Summer bedtimes drift by 1-2 hours. Shift by 15 minutes every 2 days. Starting on September 1st is too late.':
    'As horas de deitar no verão desviam-se 1-2 horas. Ajustar 15 minutos a cada 2 dias. Começar a 1 de setembro é tarde demais.',
  'Club sign-ups, music lessons, sports teams often happen in the first week. Spaces fill immediately. Have preferences decided before term starts.':
    'Inscrições em clubes, aulas de música, equipas desportivas acontecem frequentemente na primeira semana. As vagas esgotam imediatamente. Ter as preferências decididas antes do início do período.',
  'Schools require updated forms at the start of each year. Phone numbers, medical conditions, allergy updates, photo permissions, pickup authorisations.':
    'As escolas exigem formulários atualizados no início de cada ano. Números de telefone, condições médicas, atualizações de alergias, permissões de fotografia, autorizações de recolha.',
  'Children grow over summer. Every uniform item must be tried on in August. Popular sizes sell out in late August - buy early.':
    'As crianças crescem durante o verão. Cada peça do uniforme deve ser experimentada em agosto. Os tamanhos mais procurados esgotam no final de agosto — comprar cedo.',
  'Shift bedtime by 10-15 minutes per day for a week before the clocks change. Abrupt changes create a week of sleep disruption.':
    'Ajustar a hora de deitar em 10-15 minutos por dia durante a semana anterior à mudança da hora. Alterações abruptas criam uma semana de perturbação do sono.',
  'Dark mornings require reflective clothing for school walks. Dark evenings change after-school outdoor play options.':
    'As manhãs escuras exigem roupa refletora para o caminho da escola. As noites escuras alteram as opções de brincadeiras ao ar livre depois das aulas.',
  'Oven, microwave, car, heating timer, manual watches. Incorrect heating timers waste energy for days before someone notices.':
    'Forno, micro-ondas, carro, temporizador do aquecimento, relógios manuais. Temporizadores de aquecimento incorretos desperdiçam energia durante dias antes de alguém reparar.',
  'Walk the property exterior after winter. Note frost damage, storm damage, and wear requiring repair before summer.':
    'Percorrer o exterior da propriedade após o inverno. Anotar danos causados pela geada, tempestades e desgaste que necessitem de reparação antes do verão.',
  'Winter humidity, cooking moisture, and reduced ventilation create stale air. Spring airing cycle resets indoor air quality.':
    'A humidade do inverno, o vapor da cozinha e a ventilação reduzida criam ar viciado. O arejamento primaveril renova a qualidade do ar interior.',
  'Seed sowing, planting times, lawn feeding, hedge trimming schedule. Each has a narrow optimal window.':
    'Sementeiras, épocas de plantação, fertilização do relvado, calendário de poda de sebes. Cada uma tem uma janela de oportunidade curta.',
  'More visible dust in brighter rooms, outdoor cleaning becomes possible, barbecue cleaning. Adjust the routine for the season.':
    'O pó torna-se mais visível em divisões mais iluminadas, a limpeza exterior torna-se possível, limpeza do grelhador. Ajustar a rotina à estação.',
  'Oil, sharpen blades, replace spark plugs, check fuel. First-cut-of-the-year failure is entirely preventable with pre-season service.':
    'Lubrificar, afiar lâminas, substituir velas de ignição, verificar o combustível. A avaria no primeiro corte do ano é totalmente evitável com manutenção pré-época.',
  'Ants, wasps, flies, moths - warm weather increases pest pressure. Proactive measures (screens, sealed food, clean bins) reduce reactive problems.':
    'Formigas, vespas, moscas, traças — o tempo quente aumenta a pressão de pragas. Medidas proativas (redes, alimentos selados, caixotes limpos) reduzem problemas reativos.',
  'Paddling pool supervision, pond covers, water table safety. Drowning risk increases dramatically in summer months.':
    'Supervisão na piscina insuflável, coberturas para lagos, segurança de mesas de água. O risco de afogamento aumenta drasticamente nos meses de verão.',
  'Clean outdoor furniture, check trampoline safety, set up paddling pool area, ensure shade options.':
    'Limpar mobiliário de exterior, verificar a segurança do trampolim, montar a área da piscina insuflável, garantir opções de sombra.',
  "Clean filters, test function, stock replacement filters. Demand for AC service peaks in July when it's too late.":
    'Limpar filtros, testar o funcionamento, ter filtros de substituição em stock. A procura de manutenção de ar condicionado atinge o pico em julho, quando já é tarde.',
  'Check sunscreen expiry dates from last year. SPF degrades over time. Buy fresh each season.':
    'Verificar as datas de validade dos protetores solares do ano anterior. O fator de proteção degrada-se com o tempo. Comprar novo a cada temporada.',
  'Annual chimney sweep before first use. Carbon monoxide risk from blocked flues is life-threatening.':
    'Limpeza anual da chaminé antes da primeira utilização. O risco de monóxido de carbono por condutas obstruídas é potencialmente fatal.',
  'Bedroom temperature 16-20°C for sleeping children. Draft excluders, window insulation, appropriate duvets by tog rating.':
    'Temperatura do quarto entre 16-20°C para crianças a dormir. Vedantes de correntes de ar, isolamento de janelas, edredões adequados conforme a gramagem.',
  'Lagging on exposed pipes, outdoor tap covers, drain outdoor hoses. Burst pipes from frost cause catastrophic water damage.':
    'Isolamento em canos expostos, proteções para torneiras exteriores, drenar mangueiras de exterior. Canos rebentados pela geada causam danos catastróficos por água.',
  'Book boiler service in August-September. Bleed all radiators. Check thermostatic valves work. Cold snaps with a broken boiler are a household emergency.':
    'Agendar a manutenção da caldeira em agosto-setembro. Purgar todos os radiadores. Verificar se as válvulas termostáticas funcionam. Vagas de frio com a caldeira avariada são uma emergência doméstica.',
  'Road salt for paths, de-icer for car, thermal layers for children. Available in October; sold out by December.':
    'Sal para caminhos, descongelante para o carro, camadas térmicas para as crianças. Disponível em outubro; esgotado em dezembro.',
  "New Year's Eve, Valentine's Day, summer Saturday nights - high-demand dates require 3-4 weeks advance booking.":
    'Réveillon, Dia dos Namorados, sábados à noite no verão — datas de grande procura requerem reserva com 3-4 semanas de antecedência.',
  'What went well, any difficulties, what time children actually slept. Information helps improve future sitter briefings.':
    'O que correu bem, quaisquer dificuldades, a que horas as crianças adormeceram de facto. Esta informação ajuda a melhorar os briefings futuros com a babysitter.',
  'Check local going rates. Pay promptly. Good babysitters are in demand - underpaying loses them to other families.':
    'Verificar os preços praticados na zona. Pagar prontamente. Boas babysitters têm muita procura — pagar abaixo do valor faz perdê-las para outras famílias.',
  'Bedtime routine, food restrictions, emergency contacts, medication, screen rules, alarm codes. Written notes, not just verbal.':
    'Rotina de deitar, restrições alimentares, contactos de emergência, medicação, regras de ecrãs, códigos de alarme. Instruções escritas, não apenas verbais.',
  'DBS check, references, first aid knowledge, experience with children of similar ages. Build a roster of 2-3 trusted sitters.':
    'Verificação de antecedentes criminais, referências, conhecimentos de primeiros socorros, experiência com crianças de idades semelhantes. Criar uma lista de 2-3 babysitters de confiança.',
  "Engage with the child's development observations. Ask questions. Align home and nursery approaches.":
    'Envolver-se nas observações sobre o desenvolvimento da criança. Fazer perguntas. Alinhar as abordagens de casa e da creche.',
  'Morning handover of mood, sleep, medication, dietary notes. Afternoon collection debrief on activities, behaviour, incidents.':
    'Passagem de informação matinal sobre humor, sono, medicação, notas alimentares. Resumo na recolha da tarde sobre atividades, comportamento e incidentes.',
  'Nursery to school, childminder change, room transitions within nursery - each transition requires preparation, settling-in visits, and emotional support.':
    'Da creche para a escola, mudança de ama, transições de sala na creche — cada transição requer preparação, visitas de adaptação e apoio emocional.',
  'Nurseries require parents to supply consumables. Running low causes calls to bring supplies mid-workday.':
    'As creches exigem que os pais forneçam consumíveis. Ficar com pouco stock resulta em telefonemas para trazer material a meio do dia de trabalho.',
  "Late payment may affect the child's place. Set up direct debit or calendar reminders for payment dates.":
    'Atrasos no pagamento podem afetar o lugar da criança. Configurar débito direto ou lembretes no calendário para as datas de pagamento.',
  'Quality feedback, schedule changes, bonus at Christmas, birthday acknowledgement. Good household help is hard to find and worth retaining.':
    'Feedback de qualidade, alterações de horário, bónus no Natal, reconhecimento de aniversário. Boa ajuda doméstica é difícil de encontrar e vale a pena reter.',
  'Regular domestic workers may create employer obligations. Payroll, holiday pay, employer liability insurance - check legal requirements.':
    'Trabalhadores domésticos regulares podem criar obrigações patronais. Processamento salarial, subsídio de férias, seguro de responsabilidade do empregador — verificar os requisitos legais.',
  'Product locations, priority areas, things not to touch, alarm codes, key management. Verbal instructions get forgotten.':
    'Localização dos produtos, áreas prioritárias, o que não tocar, códigos de alarme, gestão de chaves. Instruções verbais são esquecidas.',
  'Finding reliable household help: references, trial period, clear expectations, fair pay, written agreement on duties and hours.':
    'Encontrar ajuda doméstica de confiança: referências, período experimental, expectativas claras, pagamento justo, acordo escrito sobre funções e horários.',
  'Gas Safe registration, NICEIC for electricians, public liability insurance. Unqualified work is dangerous and may void home insurance.':
    'Certificação de gás, certificação para eletricistas, seguro de responsabilidade civil. Trabalho não qualificado é perigoso e pode anular o seguro da casa.',
  'Three quotes minimum for jobs over a budget threshold. Compare scope of work not just price. Cheapest is rarely best.':
    'Mínimo de três orçamentos para trabalhos acima de um limite orçamental. Comparar o âmbito do trabalho, não apenas o preço. O mais barato raramente é o melhor.',
  'Written records of what was done, when, by whom, guarantee period. Essential for insurance claims and future work.':
    'Registos escritos do que foi feito, quando, por quem e período de garantia. Essencial para reclamações de seguros e trabalhos futuros.',
  'Plumber, electrician, locksmith, roofer, glazier, painter. Build the list through recommendations before you need emergency callout.':
    'Canalizador, eletricista, serralheiro, telhador, vidraceiro, pintor. Construir a lista através de recomendações antes de precisar de uma chamada de emergência.',
  'Checkatrade, Google reviews, personal recommendations. Verify recent reviews and look for patterns in complaints.':
    'Avaliações online, comentários no Google, recomendações pessoais. Verificar avaliações recentes e procurar padrões nas reclamações.',
  'Inspect completed work thoroughly. Raise issues during the job, not after final payment when leverage is lost.':
    'Inspecionar o trabalho concluído minuciosamente. Levantar questões durante a obra, não após o pagamento final, quando se perde o poder de negociação.',
  'Piano practice, reading homework from tutor, speech therapy exercises - the parent must supervise and encourage between sessions.':
    'Prática de piano, leitura dos trabalhos de casa do explicador, exercícios de terapia da fala — o pai ou a mãe deve supervisionar e encorajar entre sessões.',
  'Are the lessons producing results? Is the child engaged? Regular review prevents paying for ineffective services indefinitely.':
    'As aulas estão a produzir resultados? A criança está envolvida? A avaliação regular evita pagar por serviços ineficazes indefinidamente.',
  'Music teacher, sports coach, speech therapist, occupational therapist - vet qualifications, DBS checks, references, and teaching approach.':
    'Professor de música, treinador desportivo, terapeuta da fala, terapeuta ocupacional — verificar qualificações, antecedentes criminais, referências e abordagem pedagógica.',
  'Weekly sessions need calendar blocking. Cancellation policies, makeup lessons, holiday scheduling.':
    'As sessões semanais precisam de bloqueio no calendário. Políticas de cancelamento, aulas de reposição, agendamento nas férias.',
  'Fixed tariff end dates trigger default rate increases. Set a calendar reminder 6 weeks before contract end. Use comparison sites.':
    'O fim dos tarifários fixos desencadeia aumentos para a tarifa base. Definir um lembrete no calendário 6 semanas antes do fim do contrato. Usar sites de comparação.',
  'A simple spreadsheet: supplier, tariff, start date, end date, monthly cost. Enables informed switching decisions and dispute evidence.':
    'Uma folha de cálculo simples: fornecedor, tarifa, data de início, data de fim, custo mensal. Permite decisões informadas de mudança e serve de prova em litígios.',
  'If a billing dispute is unresolved within 8 weeks, escalate to the Energy Ombudsman or equivalent. Document every interaction with dates and reference numbers.':
    'Se um litígio de faturação não for resolvido em 8 semanas, escalar para o Provedor de Energia ou entidade equivalente. Documentar cada interação com datas e números de referência.',
  'Read every bill, not just the total. Unexplained increases may indicate meter faults, billing errors, or tariff changes applied without adequate notice.':
    'Ler cada fatura por inteiro, não apenas o total. Aumentos inexplicáveis podem indicar avarias no contador, erros de faturação ou alterações tarifárias aplicadas sem aviso adequado.',
  'Elderly, disabled, chronically ill, families with children under 5. Free registration ensures priority reconnection during outages and additional support.':
    'Idosos, pessoas com deficiência, doentes crónicos, famílias com crianças menores de 5 anos. O registo gratuito garante reconexão prioritária durante interrupções e apoio adicional.',
  'Monthly or quarterly readings prevent estimated bills. Estimated bills accumulate into large correction charges that disrupt household budgets.':
    'Leituras mensais ou trimestrais evitam faturas estimadas. Faturas estimadas acumulam-se em grandes acertos que perturbam os orçamentos familiares.',
  'Long-term financial and environmental benefit. Research payback periods, available grants, and compatibility with property. Complex but high-value decisions.':
    'Benefício financeiro e ambiental a longo prazo. Pesquisar períodos de retorno, subsídios disponíveis e compatibilidade com o imóvel. Decisões complexas mas de grande valor.',
  'Door seals, window draught strips, loft insulation depth, cavity wall insulation condition. Heat loss wastes money and creates cold spots.':
    'Vedantes de portas, fitas isolantes em janelas, espessura do isolamento do sótão, estado do isolamento das paredes. A perda de calor desperdiça dinheiro e cria zonas frias.',
  'Track daily and monthly usage. Identify spikes indicating appliance issues or behavioural changes.':
    'Acompanhar o consumo diário e mensal. Identificar picos que indiquem problemas com eletrodomésticos ou mudanças de hábitos.',
  'Heating empty rooms wastes money and energy. Smart thermostat or manual scheduling aligned to actual household presence.':
    'Aquecer divisões vazias desperdiça dinheiro e energia. Termostato inteligente ou programação manual alinhada com a presença real no lar.',
  'ECO scheme, Great British Insulation Scheme, boiler upgrade grants. Eligibility changes frequently. Check annually as schemes open and close.':
    'Programas de eficiência energética, apoios ao isolamento, incentivos para substituição de caldeiras. Os critérios de elegibilidade mudam frequentemente. Verificar anualmente à medida que os programas abrem e fecham.',
  'Fixed vs. variable, dual fuel discounts, off-peak rates. Annual tariff review can save significant amounts.':
    'Fixo vs. variável, descontos de gás e eletricidade juntos, tarifas fora de ponta. A revisão anual do tarifário pode poupar montantes significativos.',
  'TVs, game consoles, chargers left plugged in. Phantom loads add 5-10% to electricity bills.':
    'Televisões, consolas de jogos, carregadores ligados à corrente. Os consumos em standby acrescentam 5-10% à fatura de eletricidade.',
  'Council food waste bin or home compost. Reduces general waste volume and environmental impact.':
    'Contentor municipal de resíduos alimentares ou compostagem caseira. Reduz o volume de lixo geral e o impacto ambiental.',
  'Council recycling centres accept hazardous waste. Never in household bins. Check local council website for disposal points.':
    'Os ecocentros municipais aceitam resíduos perigosos. Nunca nos caixotes domésticos. Consultar o site da câmara municipal para pontos de recolha.',
  'Consider biodegradable nappies, nappy collection services, or transition to reusables. Disposable nappies are a significant household waste contributor.':
    'Considerar fraldas biodegradáveis, serviços de recolha de fraldas ou transição para reutilizáveis. As fraldas descartáveis são um contribuinte significativo para o lixo doméstico.',
  'Charity shops for wearable clothes, textile banks for worn items, council collection for electronics. Not in general waste.':
    'Lojas de caridade para roupa utilizável, contentores de têxteis para peças gastas, recolha municipal para eletrónica. Nunca no lixo comum.',
  'Reusable bags, refill stations, loose fruit and vegetables, avoiding over-packaged products. Requires conscious purchasing decisions.':
    'Sacos reutilizáveis, estações de recarga, fruta e legumes avulso, evitar produtos com excesso de embalagem. Requer decisões de compra conscientes.',
  'Contaminated recycling is sent to landfill. Know exactly what goes in each bin. Rules vary by council and change periodically.':
    'Reciclagem contaminada vai para aterro. Saber exatamente o que vai em cada contentor. As regras variam por município e mudam periodicamente.',
  'Beeswax wraps, reusable water bottles, cloth napkins, rechargeable batteries. Initial investment saves money and waste long-term.':
    'Películas de cera de abelha, garrafas de água reutilizáveis, guardanapos de pano, pilhas recarregáveis. O investimento inicial poupa dinheiro e resíduos a longo prazo.',
  'Buy once, buy well: furniture, clothing, tools. Cheap replacements cost more over time and generate waste.':
    'Comprar uma vez, comprar bem: mobiliário, roupa, ferramentas. Substituições baratas custam mais ao longo do tempo e geram desperdício.',
  "Don't store outgrown items indefinitely. List for sale within a month of outgrowing or donate. Storage space has value.":
    'Não guardar itens que já não servem indefinidamente. Colocar à venda no prazo de um mês ou doar. O espaço de arrumação tem valor.',
  'Local shops, farmers markets, click-and-collect vs. individual home delivery. Balance convenience with environmental impact.':
    'Lojas locais, mercados de agricultores, recolha em loja vs. entrega ao domicílio. Equilibrar conveniência com impacto ambiental.',
  "Facebook Marketplace, NCT sales, charity shops for toys, clothes, equipment. Children's items often barely used before outgrown.":
    'Facebook Marketplace, feiras de artigos em segunda mão, lojas de caridade para brinquedos, roupa e equipamento. Os artigos de criança são frequentemente pouco usados antes de ficarem pequenos.',
  'A dripping tap wastes thousands of litres annually. Identify and repair immediately - usually a washer replacement.':
    'Uma torneira a pingar desperdiça milhares de litros por ano. Identificar e reparar imediatamente — normalmente basta substituir a anilha.',
  'Dual flush conversion, low-flow shower heads, tap aerators. Simple installations with measurable impact on water bills.':
    'Conversão para descarga dupla, chuveiros de baixo caudal, arejadores de torneira. Instalações simples com impacto mensurável na fatura da água.',
  'Check meter before and after a 2-hour no-use period. Any movement indicates a leak requiring investigation.':
    'Verificar o contador antes e depois de um período de 2 horas sem utilização. Qualquer movimento indica uma fuga que necessita de investigação.',
  'Monthly readings prevent large bill adjustments. Estimated bills are consistently inaccurate.':
    'Leituras mensais evitam grandes acertos na fatura. As faturas estimadas são consistentemente imprecisas.',
  'Water butts on downpipes. Reduces mains water usage for garden, car washing, and outdoor cleaning.':
    'Depósitos de recolha de água pluvial nos tubos de queda. Reduz a utilização de água da rede para o jardim, lavagem do carro e limpeza exterior.',
  'Children and pets should not be present during loading and unloading. Arrange trusted care for the full day.':
    'Crianças e animais de estimação não devem estar presentes durante a carga e descarga. Providenciar cuidados de confiança para o dia inteiro.',
  'Photograph meters at departure and arrival. Incorrect readings cause billing disputes that take months to resolve.':
    'Fotografar os contadores à partida e à chegada. Leituras incorretas causam litígios de faturação que demoram meses a resolver.',
  'Items left behind are rarely retrievable. Systematic room-by-room check before handing over keys.':
    'Os objetos esquecidos raramente são recuperáveis. Verificação sistemática divisão a divisão antes de entregar as chaves.',
  "Kettle, toilet paper, phone chargers, medications, children's bedding and comfort items, basic tools, cleaning supplies. Accessible last.":
    'Chaleira, papel higiénico, carregadores de telemóvel, medicamentos, roupa de cama e objetos de conforto das crianças, ferramentas básicas, produtos de limpeza. Acessíveis por último.',
  'Label every box with room and contents. Priority items (beds, kitchen essentials) loaded last so they come off first.':
    'Etiquetar cada caixa com a divisão e o conteúdo. Itens prioritários (camas, essenciais de cozinha) carregados por último para serem descarregados primeiro.',
  'New home has unknown hazards: unfamiliar stairs, different window types, garden features. Audit and secure before first unsupervised moment.':
    'A casa nova tem perigos desconhecidos: escadas diferentes, tipos de janelas diferentes, elementos do jardim. Avaliar e proteger antes do primeiro momento sem supervisão.',
  'Children need routine stability after disruption. Re-establish bedtime, mealtime, and morning routines as quickly as possible.':
    'As crianças precisam de estabilidade na rotina após perturbações. Restabelecer as rotinas de deitar, refeições e manhã o mais rapidamente possível.',
  'First impressions set the tone. A brief introduction establishes goodwill and opens communication channels for future issues.':
    'As primeiras impressões definem o tom. Uma breve apresentação estabelece boa vontade e abre canais de comunicação para questões futuras.',
  'NHS GP registration can take 2-4 weeks. Register on arrival, not when someone gets ill.':
    'A inscrição no médico de família pode demorar 2-4 semanas. Inscrever-se à chegada, não quando alguém adoece.',
  'Pre-order broadband: installation takes 2-3 weeks. Register for council tax immediately to avoid penalty.':
    'Encomendar a internet com antecedência: a instalação demora 2-3 semanas. Registar-se para o imposto municipal imediatamente para evitar penalizações.',
  'DVLA, bank, insurance, electoral roll, HMRC, employer, school, subscriptions, deliveries. Use a master checklist.':
    'Finanças, banco, seguros, recenseamento eleitoral, Segurança Social, empregador, escola, subscrições, entregas. Usar uma lista de verificação principal.',
  'In-year school applications can take weeks. Apply before moving to minimise time without a school place.':
    'Candidaturas escolares fora do prazo normal podem demorar semanas. Candidatar-se antes da mudança para minimizar o tempo sem vaga escolar.',
  'Notice period, exchange date, completion date, mortgage offer expiry, school application deadlines. One missed deadline can collapse the chain.':
    'Período de pré-aviso, data de troca de contratos, data de conclusão, validade da proposta de crédito, prazos de candidatura escolar. Um prazo falhado pode derrubar toda a cadeia.',
  'Moving everything including unused items costs money and effort. Sort ruthlessly: keep, sell, donate, bin.':
    'Mudar tudo incluindo itens não utilizados custa dinheiro e esforço. Selecionar sem piedade: guardar, vender, doar, deitar fora.',
  'Three quotes minimum. Check insurance cover, packing services, storage options. Cheapest quote may not include adequate protection.':
    'Mínimo de três orçamentos. Verificar cobertura de seguro, serviços de embalagem, opções de armazenamento. O orçamento mais barato pode não incluir proteção adequada.',
  'Visit new area, read books about moving, maintain connections with current friends. Acknowledge their feelings about leaving.':
    'Visitar a nova zona, ler livros sobre mudanças, manter os laços com os amigos atuais. Reconhecer os sentimentos da criança em relação à partida.',
  'Catchment areas, Ofsted reports, commute times, GP availability, crime statistics. Every factor affects family quality of life.':
    'Áreas de residência, relatórios de avaliação escolar, tempos de deslocação, disponibilidade de médico de família, estatísticas de criminalidade. Cada fator afeta a qualidade de vida da família.',
  'Statutory pay is significantly below full salary. Model household finances for the full leave period and adjust spending in advance.':
    'O subsídio parental é significativamente inferior ao salário completo. Projetar as finanças do lar para todo o período de licença e ajustar os gastos antecipadamente.',
  "Guilt, separation anxiety, identity shift. These feelings are normal and valid. Seek peer support from parents who've navigated the same transition.":
    'Culpa, ansiedade de separação, mudança de identidade. Estes sentimentos são normais e válidos. Procurar apoio de outros pais que já passaram pela mesma transição.',
  'Phased return, reduced hours, hybrid working. Statutory right to request flexible working. Submit request with clear proposal.':
    'Regresso faseado, horário reduzido, trabalho híbrido. Direito legal de solicitar trabalho flexível. Submeter o pedido com uma proposta clara.',
  'Nursery waiting lists can be 6-12 months. Register during pregnancy. Explore childminder, nanny share, and family options.':
    'As listas de espera de creches podem ter 6-12 meses. Inscrever durante a gravidez. Explorar opções de ama, partilha de ama e apoio familiar.',
  'MAT B1 form from midwife, employer notification deadlines (15 weeks before due), shared parental leave options. Know your rights.':
    'Certificado médico da parteira, prazos de notificação ao empregador (15 semanas antes da data prevista), opções de licença parental partilhada. Conhecer os seus direitos.',
  'Hospital will not discharge without a car seat. Install and check fitting 4 weeks before due date. Many fire stations offer free checks.':
    'O hospital não dá alta sem cadeirinha de carro. Instalar e verificar a fixação 4 semanas antes da data prevista. Muitas corporações de bombeiros oferecem verificações gratuitas.',
  'Mother: nightwear, snacks, charger, notes, going-home clothes. Baby: sleepsuits, hat, nappies, car seat outfit. Partner: snacks, change of clothes.':
    'Mãe: roupa de dormir, snacks, carregador, notas, roupa para o regresso a casa. Bebé: babygrows, gorro, fraldas, roupa para a cadeirinha. Parceiro/a: snacks, muda de roupa.',
  'Moses basket or cot, car seat (Group 0), pram, changing mat, monitor. Research safety ratings, not just aesthetics.':
    'Alcofa ou berço, cadeirinha de carro (Grupo 0), carrinho de bebé, muda-fraldas, intercomunicador. Pesquisar classificações de segurança, não apenas estética.',
  'Firm flat mattress, feet-to-foot position, clear cot, room temperature 16-20°C. Review Lullaby Trust guidance.':
    'Colchão firme e plano, posição pés-para-o-fundo, berço livre de objetos, temperatura do quarto 16-20°C. Consultar as orientações de sono seguro.',
  'Nappies, wipes, breast pads, maternity pads, pain relief, easy meals in freezer. You will not shop for 2 weeks post-birth.':
    'Fraldas, toalhitas, discos de amamentação, pensos pós-parto, analgésicos, refeições fáceis no congelador. Não vai poder ir às compras nas 2 semanas após o parto.',
  'Wash in non-bio detergent before first use. Organise by size: newborn, 0-3 months, 3-6 months. Have each size accessible.':
    'Lavar com detergente hipoalergénico antes da primeira utilização. Organizar por tamanho: recém-nascido, 0-3 meses, 3-6 meses. Ter cada tamanho acessível.',
  'Apply immediately after birth registration. Backdated only 3 months. Missing the window loses money permanently.':
    'Solicitar imediatamente após o registo de nascimento. Retroativo apenas 3 meses. Perder o prazo significa perder dinheiro permanentemente.',
  'Day 1, day 5, day 10-14, 6-8 weeks. Weight monitoring, jaundice check, feeding assessment, heel prick test. Do not skip any.':
    'Dia 1, dia 5, dia 10-14, 6-8 semanas. Monitorização do peso, verificação de icterícia, avaliação da alimentação, teste do pezinho. Não saltar nenhuma.',
  'Breastfeeding support: lactation consultant, La Leche League, health visitor. Formula preparation: correct measurement, sterilisation, temperature.':
    'Apoio à amamentação: consultora de lactação, La Leche League, enfermeira de saúde. Preparação de leite artificial: medição correta, esterilização, temperatura.',
  'Everyone wants to visit. Set boundaries: visiting hours, maximum duration, expectation that visitors help (bring food, hold baby while you shower).':
    'Toda a gente quer visitar. Definir limites: horários de visita, duração máxima, expectativa de que as visitas ajudem (trazer comida, segurar o bebé enquanto toma banho).',
  'Persistent low mood beyond 2 weeks, intrusive thoughts, inability to bond, severe anxiety. Contact GP or health visitor immediately.':
    'Humor persistentemente baixo para além de 2 semanas, pensamentos intrusivos, incapacidade de criar vínculo, ansiedade severa. Contactar o médico de família ou enfermeira de saúde imediatamente.',
  'Birth recovery takes 6-12 weeks minimum. Overactivity delays healing. Accept help. Delegate household tasks.':
    'A recuperação pós-parto demora no mínimo 6-12 semanas. Atividade excessiva atrasa a cicatrização. Aceitar ajuda. Delegar tarefas domésticas.',
  'The non-birthing parent must absorb significantly more household load during recovery. This is not optional, it is medically necessary.':
    'O progenitor que não deu à luz deve assumir significativamente mais carga doméstica durante a recuperação. Isto não é opcional, é medicamente necessário.',
  'Legal requirement. Book registry office appointment. Both parents attend if married. Obtain birth certificate.':
    'Requisito legal. Marcar consulta no registo civil. Ambos os pais comparecem se casados. Obter a certidão de nascimento.',
  'Dating scan, anomaly scan, routine appointments. Each has a specific gestational window. Missed appointments cannot always be rescheduled.':
    'Ecografia de datação, ecografia morfológica, consultas de rotina. Cada uma tem uma janela gestacional específica. Consultas perdidas nem sempre podem ser remarcadas.',
  'Breathing techniques, birth process education, newborn care basics, breastfeeding preparation. Knowledge reduces fear.':
    'Técnicas de respiração, educação sobre o processo de parto, noções básicas de cuidados ao recém-nascido, preparação para a amamentação. O conhecimento reduz o medo.',
  'Pregnancy exhaustion is real. Childcare for existing children during appointments and rest periods requires advance planning.':
    'O cansaço na gravidez é real. Os cuidados com os filhos existentes durante consultas e períodos de descanso requerem planeamento antecipado.',
  'Folic acid, vitamin D, iron monitoring. Avoid: raw fish, soft cheese, pâté, excess caffeine. Nutritional needs change by trimester.':
    'Ácido fólico, vitamina D, monitorização do ferro. Evitar: peixe cru, queijo fresco de pasta mole, patê, cafeína em excesso. As necessidades nutricionais mudam por trimestre.',
  'Reduced fetal movement, bleeding, severe headache, visual changes, persistent vomiting. Know when to call triage immediately.':
    'Redução dos movimentos fetais, hemorragia, dor de cabeça intensa, alterações visuais, vómitos persistentes. Saber quando ligar para a triagem imediatamente.',
  'Pain relief options, birth positions, skin-to-skin, cord clamping, feeding intentions. Informed preferences reduce anxiety.':
    'Opções de alívio da dor, posições de parto, contacto pele-a-pele, corte do cordão, intenções de alimentação. Preferências informadas reduzem a ansiedade.',
  'Airbnb, holiday cottages, camping within driving distance. A 2-night staycation breaks up long school holidays without the cost and stress of overseas travel.':
    'Airbnb, casas de férias, campismo a curta distância de carro. Uma escapadinha de 2 noites quebra as férias escolares longas sem o custo e stress de viajar para o estrangeiro.',
  'Many attractions now require pre-booking. Arriving without a booking wastes the journey and disappoints children.':
    'Muitas atrações agora exigem reserva prévia. Chegar sem reserva desperdiça a viagem e desilude as crianças.',
  'Plan the most stimulating activities for the morning, wind down after lunch. Know when the tiredness tipping point hits and leave before meltdown.':
    'Planear as atividades mais estimulantes para a manhã, acalmar depois do almoço. Saber quando o ponto de cansaço chega e sair antes da birra.',
  'Snacks, water, wipes, first aid, sun cream, rain jackets, change of clothes. A pre-packed bag reduces departure preparation to 10 minutes.':
    'Snacks, água, toalhitas, kit de primeiros socorros, protetor solar, impermeáveis, muda de roupa. Um saco pré-preparado reduz a preparação de saída para 10 minutos.',
  'Pack picnic or identify affordable food stops. Attraction catering is expensive and often nutritionally poor. Planning saves money and tantrums.':
    'Preparar piquenique ou identificar paragens de comida acessíveis. A restauração nas atrações é cara e frequentemente de fraca qualidade nutricional. Planear poupa dinheiro e birras.',
  "National Trust properties, farms, beaches, museums, adventure parks within 1-2 hours. Build a running list so weekend planning doesn't start from zero.":
    'Propriedades históricas, quintas, praias, museus, parques de aventura a 1-2 horas de distância. Criar uma lista contínua para que o planeamento do fim de semana não comece do zero.',
  'Mealtimes and bedtimes within 1 hour of normal. Complete routine abandonment creates re-entry chaos on return.':
    'Horários de refeições e de deitar com variação máxima de 1 hora. O abandono total da rotina cria caos de readaptação no regresso.',
  'Holiday overspending creates post-holiday financial stress. Set daily budget and track: dining, activities, souvenirs, transport.':
    'Gastar demais nas férias cria stress financeiro pós-férias. Definir orçamento diário e registar: refeições, atividades, lembranças, transportes.',
  'Reapply sunscreen every 2 hours, ensure water intake in heat, assess food hygiene at restaurants. Children cannot self-regulate these.':
    'Reaplicar protetor solar a cada 2 horas, garantir ingestão de água com calor, avaliar a higiene alimentar nos restaurantes. As crianças não conseguem autorregular-se nestes aspetos.',
  'Direct line-of-sight supervision at all times near water. Drowning is silent and fast. No phone use during water supervision.':
    'Supervisão visual direta permanente perto de água. O afogamento é silencioso e rápido. Nada de telemóvel durante a supervisão aquática.',
  "Price comparison, flexible dates, seat selection for families, luggage allowance for children's equipment. Book early for best prices.":
    'Comparação de preços, datas flexíveis, seleção de lugares para famílias, franquia de bagagem para equipamento das crianças. Reservar cedo para melhores preços.',
  "Self-catering reduces food costs and allows nap schedules. Hotels provide convenience. Assess based on children's ages and needs.":
    'Alojamento com cozinha reduz custos de alimentação e permite horários de sesta. Os hotéis oferecem conveniência. Avaliar com base na idade e necessidades das crianças.',
  'Pre-existing conditions declared, winter sports add-on if needed, adequate medical cover for destination. Read the policy, not just the price.':
    'Condições pré-existentes declaradas, cobertura adicional para desportos de inverno se necessário, cobertura médica adequada ao destino. Ler a apólice, não apenas o preço.',
  "Antimalarials, traveller's diarrhoea preparation, sun intensity, local food safety. Preparation prevents holiday illness.":
    'Antimaláricos, preparação para diarreia do viajante, intensidade solar, segurança alimentar local. A preparação previne doenças nas férias.',
  'Toddler-friendly is different from teenager-friendly. Flight duration, climate, health risks, food options all vary by age group.':
    'O que é adequado para bebés é diferente do que é adequado para adolescentes. Duração do voo, clima, riscos de saúde, opções alimentares — tudo varia conforme o grupo etário.',
  'Select best photos, back up to cloud, share with family. Do this within a week while memories are fresh.':
    'Selecionar as melhores fotos, fazer backup na nuvem, partilhar com a família. Fazer isto no prazo de uma semana enquanto as memórias estão frescas.',
  'Jet lag, late nights, relaxed rules - all need correcting in the first 2-3 days. Early bedtimes, consistent wake times, normal meals.':
    'Jet lag, noites tardias, regras relaxadas — tudo precisa de correção nos primeiros 2-3 dias. Deitar cedo, horas de acordar consistentes, refeições normais.',
  "Lost luggage, medical treatment, cancellations - file claims within the policy's specified timeframe. Keep all receipts during travel.":
    'Bagagem perdida, tratamento médico, cancelamentos — apresentar reclamações dentro do prazo especificado na apólice. Guardar todos os recibos durante a viagem.',
  'Delayed unpacking extends holiday chaos into the workweek. Prioritise laundry, food shopping, and routine restoration.':
    'Atrasar as malas prolonga o caos das férias para a semana de trabalho. Dar prioridade à roupa para lavar, compras de comida e restabelecimento da rotina.',
  'Mail holding or trusted neighbour collection, light timers, heating minimum, plant watering. Unoccupied house signals invite break-ins.':
    'Retenção de correio ou recolha por vizinho de confiança, temporizadores de luzes, aquecimento mínimo, rega das plantas. Sinais de casa desocupada convidam a assaltos.',
  'Kennels, pet sitter, or trusted friend. Provide detailed feeding, medication, and exercise instructions. Book months ahead for peak periods.':
    'Canil, pet sitter ou amigo de confiança. Fornecer instruções detalhadas de alimentação, medicação e exercício. Reservar com meses de antecedência para épocas altas.',
  'Flights, transfers, accommodation, car hire, activities. One unconfirmed booking can unravel the entire trip.':
    'Voos, transferes, alojamento, aluguer de carro, atividades. Uma reserva não confirmada pode desfazer toda a viagem.',
  'Master packing list template reused each trip. Customise by destination: beach vs. city vs. adventure. Include medication and documents.':
    'Lista de bagagem modelo reutilizada em cada viagem. Personalizar por destino: praia vs. cidade vs. aventura. Incluir medicação e documentos.',
  'All regular medications plus: Calpol, antihistamine, plasters, sun cream, insect repellent, rehydration sachets, thermometer.':
    'Toda a medicação habitual mais: paracetamol infantil, anti-histamínico, pensos rápidos, protetor solar, repelente de insetos, saquetas de reidratação, termómetro.',
  'New small toys, downloaded content, activity books, preferred snacks. Novelty keeps children engaged longer than familiar items.':
    'Brinquedos pequenos novos, conteúdos descarregados, livros de atividades, snacks preferidos. A novidade mantém as crianças entretidas durante mais tempo do que itens familiares.',
  'Compare interest rates and terms. Remortgage is typically cheapest but takes 4-8 weeks. Arrange finance before committing to contractors.':
    'Comparar taxas de juro e condições. O refinanciamento do crédito habitação é tipicamente o mais barato mas demora 4-8 semanas. Arranjar financiamento antes de se comprometer com empreiteiros.',
  'Every renovation goes over budget. A 15% contingency is minimum, 20% for older properties. Without contingency, you run out of money before completion.':
    'Todas as renovações ultrapassam o orçamento. Uma margem de contingência de 15% é o mínimo, 20% para imóveis mais antigos. Sem contingência, o dinheiro acaba antes da conclusão.',
  'Required for structural, electrical, gas, and drainage work. Without the certificate, the work is technically illegal and will cause problems when selling.':
    'Obrigatório para trabalhos estruturais, elétricos, de gás e drenagem. Sem o certificado, a obra é tecnicamente ilegal e causará problemas na venda.',
  "Don't rely on contractor to source everything. Research tiles, fixtures, appliances yourself. Contractor markup on materials can be 30-50%.":
    'Não depender do empreiteiro para adquirir tudo. Pesquisar azulejos, acessórios e eletrodomésticos por conta própria. A margem do empreiteiro nos materiais pode ser de 30-50%.',
  "Spreadsheet tracking every invoice, receipt, and payment. Categorise by trade, material, and contingency usage. If you don't track, you can't control.":
    'Folha de cálculo a registar cada fatura, recibo e pagamento. Categorizar por tipo de trabalho, material e utilização da contingência. Se não registar, não consegue controlar.',
  'Renovations increase rebuild cost. Notify insurer during and after works. Check cover includes contractor liability during the build phase.':
    'As renovações aumentam o custo de reconstrução. Notificar a seguradora durante e após as obras. Verificar se a cobertura inclui responsabilidade do empreiteiro durante a fase de construção.',
  'Scope of work, payment schedule tied to milestones, start date, completion date, penalty for delay, dispute resolution. Verbal agreements are worthless.':
    'Âmbito dos trabalhos, calendário de pagamentos vinculado a etapas, data de início, data de conclusão, penalização por atraso, resolução de litígios. Acordos verbais não valem nada.',
  "Don't wait until completion to inspect. Check work at each stage: foundations, first fix, second fix, finishing. Problems hidden behind plasterboard are expensive to fix.":
    'Não esperar pela conclusão para inspecionar. Verificar o trabalho em cada fase: fundações, primeira fase, segunda fase, acabamentos. Problemas escondidos atrás do pladur são caros de resolver.',
  'Never pay more than 10-15% deposit. Stage payments against verified completed work. Final 10% retained until snagging is complete. This is your leverage.':
    'Nunca pagar mais de 10-15% de sinal. Pagamentos faseados mediante trabalho concluído e verificado. 10% final retido até a resolução de defeitos estar completa. Este é o seu poder de negociação.',
  'Site visit or call at agreed frequency. Document decisions, changes, and concerns in writing - email trail, not just conversation.':
    'Visita à obra ou telefonema com frequência acordada. Documentar decisões, alterações e preocupações por escrito — registo de emails, não apenas conversas.',
  'Every change to the agreed scope must be documented with cost implication BEFORE the work is done. Unapproved changes are the primary source of budget overruns.':
    'Cada alteração ao âmbito acordado deve ser documentada com a implicação de custos ANTES do trabalho ser feito. Alterações não aprovadas são a principal fonte de derrapagem orçamental.',
  'Like-for-like comparison requires identical scope in each quote. Vague quotes always grow. Insist on material specifications, labour costs, and timeline separately.':
    'A comparação direta requer âmbito idêntico em cada orçamento. Orçamentos vagos crescem sempre. Insistir em especificações de materiais, custos de mão-de-obra e prazos em separado.',
  'Public liability insurance, professional indemnity, trade body membership (Federation of Master Builders, NICEIC, Gas Safe). Call 2-3 previous clients.':
    'Seguro de responsabilidade civil, seguro de indemnização profissional, filiação em associação profissional (associação de construtores, certificação de eletricistas, certificação de gás). Contactar 2-3 clientes anteriores.',
  "Contractor must maintain minimum one working toilet and water supply at all times. If heating is off, temporary heaters for children's bedrooms.":
    'O empreiteiro deve manter no mínimo uma casa de banho funcional e abastecimento de água em permanência. Se o aquecimento estiver desligado, aquecedores temporários para os quartos das crianças.',
  'Construction starts at 8am. Dust infiltrates every room. Noise prevents naps. Plan temporary relocation if work is extensive and children are young.':
    'A obra começa às 8h. O pó infiltra-se em todas as divisões. O barulho impede as sestas. Planear uma mudança temporária se a obra for extensa e as crianças pequenas.',
  'Design disagreements, budget anxiety, and months of disruption strain partnerships. Schedule regular check-ins about feelings, not just tile choices.':
    'Desacordos sobre o design, ansiedade orçamental e meses de perturbação colocam pressão na relação. Agendar conversas regulares sobre sentimentos, não apenas sobre escolhas de azulejos.',
  'Dust, sharp materials, open wiring, unstable structures, chemical fumes. Physical barriers, locked site access, and constant vigilance during working hours.':
    'Pó, materiais cortantes, cablagem exposta, estruturas instáveis, vapores químicos. Barreiras físicas, acesso à obra trancado e vigilância constante durante o horário de trabalho.',
  "Dust sheets, furniture covers, temporary floor protection. Contractor liability insurance doesn't cover everything. Prevent damage rather than claiming.":
    'Panos de proteção, capas para mobiliário, proteção temporária do chão. O seguro de responsabilidade do empreiteiro não cobre tudo. Prevenir danos em vez de reclamar.',
  "Microwave, kettle, toaster, mini fridge in another room. Plan meals that don't require a full kitchen. Budget for increased takeaway spending.":
    'Micro-ondas, chaleira, torradeira, mini frigorífico noutra divisão. Planear refeições que não necessitem de uma cozinha completa. Prever aumento de gastos com comida de fora.',
  'Permitted development rights, conservation area restrictions, listed building constraints, party wall agreements. Getting this wrong means demolishing completed work.':
    'Direitos de construção permitida, restrições em zonas de proteção, condicionantes de edifícios classificados, acordos de parede meeira. Errar nisto significa demolir trabalho concluído.',
  'Structural changes, extensions, loft conversions require professional drawings. Budget 4-8 weeks for design iteration before any building work begins.':
    'Alterações estruturais, ampliações, conversões de sótão requerem projetos profissionais. Prever 4-8 semanas para iterações de design antes de qualquer obra começar.',
  'Kitchen renovation means no cooking for weeks. Bathroom renovation means sharing one bathroom. Plan temporary solutions before work begins.':
    'Renovação da cozinha significa não cozinhar durante semanas. Renovação da casa de banho significa partilhar uma só casa de banho. Planear soluções temporárias antes do início das obras.',
  'Room function, aesthetic preferences, storage needs, accessibility requirements, future-proofing for children growing up. Ambiguity creates cost overruns and disappointment.':
    'Função da divisão, preferências estéticas, necessidades de arrumação, requisitos de acessibilidade, preparação para o crescimento das crianças. A ambiguidade gera derrapagens orçamentais e desilusão.',
  'Socket placement, window locks, stair design, material durability, non-toxic finishes. Retrofitting child safety is harder and more expensive than designing it in.':
    'Posição das tomadas, fechos de janelas, design das escadas, durabilidade dos materiais, acabamentos não tóxicos. Adaptar a segurança infantil depois é mais difícil e caro do que incluí-la no projeto.',
  'Pinterest boards, magazine clippings, showroom visits. Communicate vision to contractors visually, not verbally - verbal descriptions are interpreted differently by everyone.':
    'Painéis do Pinterest, recortes de revistas, visitas a showrooms. Comunique a visão aos empreiteiros visualmente, não verbalmente — descrições verbais são interpretadas de forma diferente por cada pessoa.',
  'Standard applications take 8-13 weeks for decision. Pre-application advice from the council can prevent costly refusals. Budget for potential redesign.':
    'Os pedidos normais demoram 8 a 13 semanas para decisão. Aconselhamento prévio com a câmara municipal pode evitar recusas dispendiosas. Preveja orçamento para eventuais reformulações do projeto.',
  'Go through every room with a notepad: paint finish, sealant gaps, socket alignment, door operation, tile grouting, scratches. Natural daylight reveals more than artificial.':
    'Percorra cada divisão com um bloco de notas: acabamento da pintura, falhas na vedação, alinhamento das tomadas, funcionamento das portas, argamassa dos azulejos, riscos. A luz natural revela mais do que a artificial.',
  "Construction dust is fine and pervasive. Professional post-build clean recommended. Don't move belongings back until dust is fully cleared - respiratory risk for children.":
    'O pó da obra é fino e penetrante. Recomenda-se uma limpeza profissional pós-obra. Não volte a colocar os pertences até o pó estar completamente eliminado — risco respiratório para as crianças.',
  'Numbered list with photos. Set a deadline for completion. Retain final payment until all snags are resolved.':
    'Lista numerada com fotografias. Defina um prazo para conclusão. Retenha o pagamento final até todos os defeitos estarem resolvidos.',
  'Planning permissions, building regulations, party wall agreements, electrical certificates. Missing documentation reduces property value and delays sales.':
    'Licenças de construção, regulamentos de edificação, acordos de parede meeira, certificados elétricos. Documentação em falta reduz o valor do imóvel e atrasa vendas.',
  'Electrical certificate, gas safe certificate, building regs sign-off, product warranties, contractor guarantee. File together for future reference and sale.':
    'Certificado elétrico, certificado de gás, aprovação de regulamento de construção, garantias dos produtos, garantia do empreiteiro. Arquive tudo junto para referência futura e para a venda.',
  'What went well, what failed, contractor performance, budget accuracy, timeline accuracy. Document for reference if you ever renovate again.':
    'O que correu bem, o que falhou, desempenho do empreiteiro, precisão do orçamento, precisão do cronograma. Documente para referência caso volte a fazer obras.',
  'Homebuyer report for post-1930s, full building survey for older properties. Skipping survey to save money risks catastrophic undiscovered defects.':
    'Relatório de comprador para imóveis pós-1930, vistoria completa para imóveis mais antigos. Dispensar a vistoria para poupar dinheiro arrisca defeitos catastróficos não descobertos.',
  'Payslips, bank statements, ID, proof of deposit, employer reference. Missing documents delay the entire process. Prepare a complete file in advance.':
    'Recibos de vencimento, extratos bancários, identificação, comprovativo de entrada, referência da entidade empregadora. Documentos em falta atrasam todo o processo. Prepare um dossier completo com antecedência.',
  'Conveyancing takes 8-16 weeks. Early instruction prevents delays. Compare solicitor quotes but prioritise responsiveness over cheapest fee.':
    'A transmissão de propriedade demora 8 a 16 semanas. Iniciar cedo evita atrasos. Compare orçamentos de advogados, mas priorize a capacidade de resposta em vez do preço mais baixo.',
  'Chain collapses are common. Maintain communication with agent and solicitor. Have a contingency plan if the chain breaks.':
    'Ruturas na cadeia de compra e venda são comuns. Mantenha comunicação com o agente e o advogado. Tenha um plano de contingência caso a cadeia se quebre.',
  'Land Registry sold prices, Rightmove estimates, local agent knowledge. Overpaying has a 25-year mortgage cost. Data-informed negotiation saves thousands.':
    'Preços registados de vendas anteriores, estimativas de portais imobiliários, conhecimento de agentes locais. Pagar a mais tem um custo de 25 anos de crédito habitação. Uma negociação baseada em dados poupa milhares.',
  "Solicitor raises enquiries with seller's solicitor. Your prompt responses keep the chain moving. Delays cascade through every linked transaction.":
    'O advogado levanta questões junto do advogado do vendedor. As suas respostas rápidas mantêm a cadeia em movimento. Os atrasos propagam-se por todas as transações interligadas.',
  'Stamp duty, solicitor fees, survey fee, mortgage arrangement fee, removal costs, immediate repairs, furnishing. Total additional costs can be 5-10% of purchase price.':
    'IMT, honorários do advogado, custos da vistoria, comissão do crédito habitação, custos de mudança, reparações imediatas, mobiliário. Os custos adicionais totais podem ser 5 a 10% do preço de compra.',
  'A new development, phone mast, or road scheme can devastate property value and quality of life. Check the local council planning portal.':
    'Uma nova construção, antena de telecomunicações ou projeto rodoviário pode devastar o valor do imóvel e a qualidade de vida. Consulte o portal de urbanismo da câmara municipal.',
  'Number of bedrooms, garden, school catchment, commute time, budget ceiling. Agree before searching - moving goalposts waste months of viewing time.':
    'Número de quartos, jardim, área escolar, tempo de deslocação, limite orçamental. Acordem antes de começar a procurar — mudar os critérios desperdiça meses de visitas.',
  'Sellers take offers seriously only from buyers with AIP. Compare fixed, variable, offset mortgages. Use a whole-of-market broker.':
    'Os vendedores só levam a sério propostas de compradores com pré-aprovação de crédito. Compare créditos de taxa fixa, variável e mista. Recorra a um intermediário de crédito independente.',
  'Ofsted reports, Environment Agency flood maps, local council planning portal, crime statistics, broadband availability. Each factor affects family quality of life.':
    'Relatórios de avaliação escolar, mapas de zonas de inundação, portal de urbanismo da câmara, estatísticas de criminalidade, disponibilidade de internet. Cada fator afeta a qualidade de vida da família.',
  'Take a checklist to every viewing: damp signs, boiler age, roof condition, window state, noise levels, storage, natural light. Photos and notes on every property.':
    'Leve uma checklist a cada visita: sinais de humidade, idade da caldeira, estado do telhado, condição das janelas, níveis de ruído, arrumação, luz natural. Fotografias e notas sobre cada imóvel.',
  'Quiet Sunday differs from rush-hour Monday. School run traffic, evening noise, parking availability, pub noise at weekends - visit before committing.':
    'Um domingo tranquilo é diferente de uma segunda-feira em hora de ponta. Trânsito na hora de levar os filhos à escola, ruído noturno, disponibilidade de estacionamento, barulho de bares ao fim de semana — visite antes de se comprometer.',
  'You are legally responsible for the property from exchange. Insurance must be in place from that moment, not from completion.':
    'É legalmente responsável pelo imóvel a partir da troca de contratos. O seguro deve estar ativo a partir desse momento, não a partir da conclusão.',
  'Removal company, key handover, utility readings, mail redirection, children and pet care. Everything happens on one day.':
    'Empresa de mudanças, entrega de chaves, leituras dos contadores, reencaminhamento de correio, cuidados com crianças e animais. Tudo acontece num só dia.',
  'Saying goodbye to friends, school, bedroom. Allow and acknowledge grief. Maintain contact with old friends. Give children agency in new room setup.':
    'Despedir-se dos amigos, da escola, do quarto. Permita e reconheça o luto. Mantenha o contacto com os amigos antigos. Dê às crianças poder de decisão na montagem do novo quarto.',
  'Redirect all post from old address. Update address everywhere but expect to miss some - redirection catches the gaps.':
    'Reencaminhe toda a correspondência da morada antiga. Atualize a morada em todo o lado, mas espere falhar algumas — o reencaminhamento apanha as falhas.',
  'Large bank transfers may require advance notice to your bank. Allow 2-3 business days. Last-minute transfer failures collapse chains.':
    'Transferências bancárias de grandes montantes podem exigir aviso prévio ao banco. Preveja 2 a 3 dias úteis. Falhas de transferência de última hora fazem colapsar cadeias de compra.',
  "Completion date, what's included, any special conditions. Exchange is legally binding - errors after exchange are extremely costly to resolve.":
    'Data de conclusão, o que está incluído, quaisquer condições especiais. A troca de contratos é juridicamente vinculativa — erros após a troca são extremamente dispendiosos de resolver.',
  'Fix dripping taps, touch up paintwork, replace broken handles, clean grout, tidy garden. Small investment in presentation returns multiples at sale.':
    'Repare torneiras a pingar, retoque a pintura, substitua puxadores partidos, limpe a argamassa, arranje o jardim. Um pequeno investimento na apresentação multiplica o retorno na venda.',
  "Remove 30-50% of possessions, family photos, children's artwork. Buyers need to imagine their family in the space, not yours.":
    'Retire 30 a 50% dos pertences, fotografias de família, desenhos das crianças. Os compradores precisam de imaginar a família deles no espaço, não a sua.',
  'Energy Performance Certificate, property information form, fixtures and fittings form, management pack for leasehold. Missing documents delay the sale.':
    'Certificado energético, ficha de informação do imóvel, lista de equipamentos incluídos, documentação do condomínio. Documentos em falta atrasam a venda.',
  'Keep the house viewing-ready daily - exhausting with children. Create a \\"viewing ready in 15 minutes\\" routine. Remove pets and pet evidence.':
    'Mantenha a casa pronta para visitas diariamente — exaustivo com crianças. Crie uma rotina de "pronta para visita em 15 minutos". Retire os animais e os vestígios de animais.',
  'Deep clean, fresh flowers, clear surfaces, all lights on, beds made, garden tidy. Photography day determines how many buyers see your property.':
    'Limpeza profunda, flores frescas, superfícies desimpedidas, todas as luzes acesas, camas feitas, jardim arranjado. O dia das fotografias determina quantos compradores veem o seu imóvel.',
  "Sole vs. multi-agency, fixed fee vs. percentage, online vs. high street. Agent marketing quality varies enormously. Check their current listings' photo quality.":
    'Exclusividade vs. várias agências, valor fixo vs. percentagem, online vs. loja física. A qualidade de marketing dos agentes varia enormemente. Verifique a qualidade das fotografias dos anúncios atuais.',
  'Repayment thresholds, interest accrual, write-off period. Student loans are not like other debt but understanding the commitment before signing matters.':
    'Limites de reembolso, acumulação de juros, período de prescrição. Os empréstimos para estudantes não são como outras dívidas, mas compreender o compromisso antes de assinar é importante.',
  'Klarna, Clearpay, Afterpay target young consumers aggressively. Explain how missed payments affect credit scores and create debt spirals.':
    'Klarna, Clearpay, Afterpay visam os jovens consumidores de forma agressiva. Explique como pagamentos em falta afetam a pontuação de crédito e criam espirais de dívida.',
  'Show how a £500 purchase on credit at 20% APR costs £600+. Use real numbers. Abstract concepts become concrete when they see the maths.':
    'Mostre como uma compra de 500€ a crédito com 20% de TAEG custa mais de 600€. Use números reais. Os conceitos abstratos tornam-se concretos quando veem as contas.',
  'Explain that financial behaviour from age 18 creates a credit history affecting future mortgages, phone contracts, and car finance.':
    'Explique que o comportamento financeiro a partir dos 18 anos cria um historial de crédito que afeta futuros créditos habitação, contratos de telemóvel e financiamentos automóvel.',
  'Discuss household budget decisions openly. Children who grow up in financial silence repeat financial mistakes. Transparency teaches more than lectures.':
    'Discuta as decisões orçamentais da casa abertamente. Crianças que crescem em silêncio financeiro repetem erros financeiros. A transparência ensina mais do que sermões.',
  'Mortgage = asset-building. Credit card for daily spending = value-destroying. Nuanced understanding prevents blanket fear or reckless borrowing.':
    'Crédito habitação = construção de património. Cartão de crédito para gastos diários = destruição de valor. Uma compreensão nuanceada evita tanto o medo generalizado como o endividamento irresponsável.',
  'Weekly review of what they spent, what they saved. Non-judgemental discussion of choices. This builds financial self-awareness.':
    'Revisão semanal do que gastaram e do que pouparam. Discussão sem julgamentos sobre as escolhas feitas. Isto constrói autoconsciência financeira.',
  'Age 16+ full current account. Explain overdrafts, standing orders, direct debits, statements. Walk through the setup together.':
    'A partir dos 16 anos, conta à ordem completa. Explique descobertos, ordens permanentes, débitos diretos, extratos. Acompanhe a abertura de conta.',
  'GoHenry, RoosterMoney, Starling Kite, NatWest Rooster. Compare features, fees, and parental controls before choosing.':
    'GoHenry, RoosterMoney, Starling Kite, NatWest Rooster. Compare funcionalidades, custos e controlos parentais antes de escolher.',
  'Never share card details, recognise fake websites, understand in-app purchases, subscription traps. Digital financial safety is essential.':
    'Nunca partilhar dados do cartão, reconhecer sites falsos, compreender compras dentro de aplicações, armadilhas de subscrição. A segurança financeira digital é essencial.',
  'Contactless payment makes money invisible. Actively show children the bank balance changing after each purchase. Make the abstract concrete.':
    'O pagamento contactless torna o dinheiro invisível. Mostre ativamente às crianças o saldo bancário a mudar após cada compra. Torne o abstrato concreto.',
  'Start from age 5-6. Fixed amount vs. earned through chores debate - decide the family approach and be consistent.':
    'Comece a partir dos 5-6 anos. Valor fixo vs. ganho através de tarefas — decida a abordagem familiar e seja consistente.',
  'Extra chores, car washing, garden help - age 8+ can learn that effort generates additional income. Negotiate rates together.':
    'Tarefas extra, lavar o carro, ajudar no jardim — a partir dos 8 anos podem aprender que o esforço gera rendimento adicional. Negociem os valores em conjunto.',
  'Reliability teaches children that income is predictable and budgetable. Forgetting to pay undermines the entire learning system.':
    'A regularidade ensina às crianças que o rendimento é previsível e permite planear. Esquecer-se de pagar mina todo o sistema de aprendizagem.',
  'Inflation concept, increased responsibility, reward for maturity. Explain why the amount changes - this is economics education.':
    'Conceito de inflação, aumento de responsabilidade, recompensa pela maturidade. Explique por que o valor muda — isto é educação económica.',
  'Sweets, toys, apps - define boundaries. Children learn budgeting only when their money has a real purpose and limit.':
    'Guloseimas, brinquedos, aplicações — defina limites. As crianças só aprendem a gerir o orçamento quando o seu dinheiro tem um propósito real e um limite.',
  'When a child saves enough and buys their goal item, acknowledge the achievement. The pride of self-funded purchase is a lasting financial lesson.':
    'Quando uma criança poupa o suficiente e compra o que desejava, reconheça a conquista. O orgulho de uma compra autofinanciada é uma lição financeira duradoura.',
  'A specific toy, game, or experience they want. Calculate how many weeks of saving required. Visual progress chart builds patience and delayed gratification.':
    'Um brinquedo, jogo ou experiência específica que queiram. Calcule quantas semanas de poupança são necessárias. Um gráfico visual de progresso constrói paciência e gratificação diferida.',
  'Parent matches 50p for every pound saved, for example. Teaches that saving is valued and accelerates goal achievement.':
    'Os pais igualam, por exemplo, 50 cêntimos por cada euro poupado. Ensina que a poupança é valorizada e acelera a concretização de objetivos.',
  "Junior ISA or children's savings account. Visit the bank together. Show statements. Make saving visible and tangible.":
    'Conta poupança jovem. Vá ao banco com a criança. Mostre os extratos. Torne a poupança visível e tangível.',
  'Divide income into three jars or accounts: saving for goals, spending now, giving to others. Physical jars for younger children, digital for older.':
    'Divida o rendimento em três frascos ou contas: poupança para objetivos, gastos imediatos, dar aos outros. Frascos físicos para os mais novos, digital para os mais velhos.',
  'When a child says \\"I need this toy\\" - gently distinguish need from want. Not as denial, but as a thinking framework they\'ll use for life.':
    'Quando uma criança diz "preciso deste brinquedo" — distinga com delicadeza necessidade de desejo. Não como recusa, mas como um modelo de pensamento que usarão para a vida.',
  'Electricity, food, rent - children who understand that the house costs money develop earlier financial responsibility. Age 8+ can grasp basics.':
    'Eletricidade, alimentação, renda — crianças que compreendem que a casa custa dinheiro desenvolvem responsabilidade financeira mais cedo. A partir dos 8 anos conseguem entender o básico.',
  'Birthday gift shopping for a friend with a set budget. Holiday souvenir budget. Choosing within constraints teaches trade-offs.':
    'Comprar um presente de aniversário para um amigo com um orçamento definido. Orçamento para lembranças de férias. Escolher dentro de limites ensina a fazer compromissos.',
  'Compare prices at the supermarket, discuss value vs. brand, explain why the family chooses certain products. Make financial thinking visible.':
    'Compare preços no supermercado, discuta valor vs. marca, explique por que a família escolhe certos produtos. Torne o raciocínio financeiro visível.',
  'Why YouTube recommends products, influencer sponsorships, limited-time pressure tactics. Critical media literacy is financial education.':
    'Por que o YouTube recomenda produtos, patrocínios de influenciadores, táticas de pressão por tempo limitado. A literacia mediática crítica é educação financeira.',
  'Realistic expectations, contingency plans for unexpected results, clearing process knowledge. Be present on results day regardless of outcome.':
    'Expectativas realistas, planos de contingência para resultados inesperados, conhecimento do processo de colocação. Esteja presente no dia dos resultados independentemente do desfecho.',
  'Personal statement drafting, reference coordination, open day visits, accommodation applications, student finance. A 6-month administrative project.':
    'Redação da carta de motivação, coordenação de referências, visitas a jornadas de portas abertas, candidatura a alojamento, financiamento estudantil. Um projeto administrativo de 6 meses.',
  'Quiet space, revision materials, timetable support, nutrition during exam periods. Reduce household demands on the studying teenager.':
    'Espaço sossegado, materiais de estudo, apoio na organização do horário, alimentação adequada durante os exames. Reduza as exigências domésticas sobre o adolescente em estudo.',
  'Not all teenagers suit university. Research apprenticeships, T-Levels, BTECs, gap years. Support the right path, not the expected one.':
    'Nem todos os adolescentes se adequam à universidade. Pesquise estágios profissionais, cursos profissionais, anos sabáticos. Apoie o caminho certo, não o esperado.',
  'Research career pathways, university requirements, subject combinations. Attend options evenings. The choices made at 14 constrain options at 18.':
    'Pesquise percursos profissionais, requisitos universitários, combinações de disciplinas. Participe nas noites de orientação. As escolhas feitas aos 14 condicionam as opções aos 18.',
  'Part-time job applications, interview preparation, appropriate workplace clothing. First employment teaches skills school cannot.':
    'Candidaturas a trabalho em part-time, preparação para entrevistas, vestuário adequado para o trabalho. O primeiro emprego ensina competências que a escola não consegue.',
  'Start with short periods, increase gradually. Rules: no friends without permission, emergency numbers posted, door locked, cooker off.':
    'Comece com períodos curtos, aumente gradualmente. Regras: não receber amigos sem autorização, números de emergência afixados, porta trancada, fogão desligado.',
  'Later curfew earns with demonstrated trustworthiness. Each new freedom is a negotiation, not a gift - this teaches negotiation skills for adult life.':
    'O alargamento do horário ganha-se com confiança demonstrada. Cada nova liberdade é uma negociação, não uma oferta — isto ensina competências de negociação para a vida adulta.',
  'Teenagers naturally pull away. Keep communication channels open without forcing. Shared activities, car conversations, late-night kitchen talks.':
    'Os adolescentes afastam-se naturalmente. Mantenha os canais de comunicação abertos sem forçar. Atividades partilhadas, conversas no carro, conversas noturnas na cozinha.',
  'Teenagers need a consultant, not a commander. The parenting style must evolve or the relationship breaks under the weight of control battles.':
    'Os adolescentes precisam de um consultor, não de um comandante. O estilo parental tem de evoluir ou a relação quebra sob o peso das lutas pelo controlo.',
  'Teenagers still live in a shared home. Cooking one meal per week, own laundry, room tidying, respectful communication - non-negotiable regardless of mood.':
    'Os adolescentes continuam a viver numa casa partilhada. Cozinhar uma refeição por semana, tratar da própria roupa, arrumar o quarto, comunicação respeitosa — inegociável independentemente do humor.',
  'Provisional licence application at 15 years 11 months, theory test preparation, instructor selection, supervised practice, insurance cost research.':
    'Pedido de licença de aprendizagem aos 15 anos e 11 meses, preparação para o exame teórico, escolha do instrutor, prática supervisionada, pesquisa de custos de seguro.',
  "Age-appropriate, factual, values-aligned conversations. If parents don't fill this space, the internet and peers will. Ongoing over years, not a single lecture.":
    'Conversas adequadas à idade, factuais, alinhadas com os valores da família. Se os pais não preencherem este espaço, a internet e os colegas irão fazê-lo. Contínuo ao longo dos anos, não uma única palestra.',
  'Start at age 8-9 before the first signs. Waiting until puberty is underway means the child has already been confused or misinformed by peers. Ongoing dialogue, not one talk.':
    'Comece aos 8-9 anos, antes dos primeiros sinais. Esperar até a puberdade começar significa que a criança já ficou confusa ou mal informada pelos colegas. Diálogo contínuo, não uma única conversa.',
  'First period kit (pads, spare underwear, pain relief) for school bag. Track cycles initially. Normalise conversation at home.':
    'Kit para a primeira menstruação (pensos, roupa interior sobressalente, analgésico) para a mochila da escola. Registe os ciclos inicialmente. Normalize a conversa em casa.',
  'Body image concerns, comparison with peers, early or late development anxiety. Listen without dismissing. Professional support if distress is persistent.':
    'Preocupações com a imagem corporal, comparação com os colegas, ansiedade por desenvolvimento precoce ou tardio. Oiça sem desvalorizar. Apoio profissional se a angústia for persistente.',
  'Deodorant, sanitary products, skin care, razor - have them available before the child needs to ask. Reduce embarrassment by normalising.':
    'Desodorizante, produtos de higiene menstrual, cuidados de pele, lâmina de barbear — tenha-os disponíveis antes de a criança precisar de pedir. Reduza o embaraço normalizando.',
  "Daily showering, deodorant use, hair washing frequency, skin care routine. Teenagers need explicit guidance, not assumptions that they'll figure it out.":
    'Duche diário, uso de desodorizante, frequência de lavagem do cabelo, rotina de cuidados de pele. Os adolescentes precisam de orientação explícita, não de pressupostos de que vão descobrir sozinhos.',
  'Loot boxes, in-game purchases, sports betting marketing targeting teenagers. Monitor payment methods and discuss addictive design.':
    'Loot boxes, compras dentro de jogos, marketing de apostas desportivas dirigido a adolescentes. Monitorize os métodos de pagamento e discuta o design viciante.',
  'If the teenager ever feels unsafe - party, date, peer situation - they can call for a pickup with no interrogation in the moment. Discuss later.':
    'Se o adolescente se sentir inseguro — festa, encontro, situação com colegas — pode ligar a pedir boleia sem ser interrogado no momento. Conversem depois.',
  'Evidence-based conversation about effects, risks, legality, peer pressure. Open dialogue reduces risk more than prohibition alone.':
    'Conversa baseada em evidências sobre efeitos, riscos, legalidade, pressão dos pares. O diálogo aberto reduz o risco mais do que a proibição isolada.',
  'Location sharing, expected return time, check-in protocol, safe transport plan. Rules reduce risk while gradually increasing freedom.':
    'Partilha de localização, hora prevista de regresso, protocolo de contacto, plano de transporte seguro. As regras reduzem o risco enquanto aumentam gradualmente a liberdade.',
  'Shift from parental controls to coached self-regulation. Discuss grooming, catfishing, sexting consequences, digital permanence.':
    'Transição dos controlos parentais para a autorregulação orientada. Discuta aliciamento online, catfishing, consequências do sexting, permanência digital.',
  'Self-harm, eating disorders, social withdrawal, academic decline, substance use, sleep reversal. Know the warning signs and act early.':
    'Autolesão, perturbações alimentares, isolamento social, declínio escolar, consumo de substâncias, inversão do sono. Conheça os sinais de alerta e aja cedo.',
  'Staying with groups, phone charged, emergency money, trusted adult to call, never accepting drinks from strangers. Practise saying no.':
    'Manter-se em grupo, telemóvel carregado, dinheiro de emergência, adulto de confiança para contactar, nunca aceitar bebidas de desconhecidos. Pratique dizer não.',
  'Friendship group changes, bullying, identity exploration. Adolescence is socially brutal. Be the safe space they can return to.':
    'Mudanças no grupo de amigos, bullying, exploração de identidade. A adolescência é socialmente brutal. Seja o espaço seguro a que podem regressar.',
  'Open your home, be friendly but not intrusive. Knowing the friend group is your best risk-assessment tool. Closed-door isolation is a warning sign.':
    'Abra a sua casa, seja simpático mas não intrusivo. Conhecer o grupo de amigos é a sua melhor ferramenta de avaliação de risco. O isolamento de porta fechada é um sinal de alerta.',
  'Parties, sleepovers, concerts, shopping trips, revision sessions. The logistics shift from parent-arranged to teenager-demanded, often at short notice.':
    'Festas, dormidas fora, concertos, idas às compras, sessões de estudo. A logística passa de organizada pelos pais a exigida pelo adolescente, muitas vezes com pouco aviso.',
  'Respond with love and acceptance. Educate yourself. Connect with support organisations (Stonewall, Mermaids). Your reaction defines the relationship going forward.':
    'Responda com amor e aceitação. Informe-se. Contacte organizações de apoio (ILGA, Associação LGBTI). A sua reação define a relação daqui em diante.',
  'Listen without judgement, discuss healthy relationship characteristics, consent, boundaries. If you react with alarm, they stop telling you.':
    'Oiça sem julgar, discuta características de relações saudáveis, consentimento, limites. Se reagir com alarme, deixam de lhe contar.',
  "Forget PE kit? They miss PE. Don't do homework? They face the teacher. Natural consequences teach more than parental rescue.":
    'Esqueceu o equipamento de educação física? Fica sem aula. Não fez os trabalhos de casa? Enfrenta o professor. As consequências naturais ensinam mais do que o resgate parental.',
  'Caring for something living teaches responsibility. Start with a plant (age 5), progress to fish, then larger pets with supervision.':
    'Cuidar de algo vivo ensina responsabilidade. Comece com uma planta (5 anos), passe para peixes, depois animais maiores com supervisão.',
  'Weekend plans, holiday destination input, meal planning contributions. Being heard in family decisions builds agency and reduces resistance.':
    'Planos de fim de semana, opinião sobre destinos de férias, contributos no planeamento de refeições. Ser ouvido nas decisões familiares constrói autonomia e reduz resistência.',
  'What to wear, which activity, what to eat within options. Start with 2 choices for young children, expand options with age.':
    'O que vestir, que atividade escolher, o que comer dentro das opções. Comece com 2 escolhas para crianças pequenas, amplie as opções com a idade.',
  'Struggling is learning. Swooping in to fix removes the growth opportunity. Tolerate their frustration. Offer support only when genuinely stuck.':
    'Lutar é aprender. Intervir para resolver retira a oportunidade de crescimento. Tolere a frustração deles. Ofereça apoio apenas quando estiverem genuinamente bloqueados.',
  'Morning routine visual checklist, homework timer, getting-ready countdown. Externalise time management before expecting internalised time awareness.':
    'Checklist visual da rotina matinal, temporizador para trabalhos de casa, contagem decrescente para sair de casa. Externalize a gestão do tempo antes de esperar consciência temporal interiorizada.',
  'By age 5: dress themselves. By 8: make a simple meal. By 10: do own laundry. By 12: navigate public transport alone. Plan the progression deliberately.':
    'Aos 5 anos: vestir-se sozinho. Aos 8: preparar uma refeição simples. Aos 10: tratar da própria roupa. Aos 12: usar transportes públicos sozinho. Planeie a progressão deliberadamente.',
  'How to call 999, what to say, how to apply a plaster, when to get an adult. By age 10, basic first aid should be understood.':
    'Como ligar o 112, o que dizer, como aplicar um penso, quando chamar um adulto. Aos 10 anos, os primeiros socorros básicos devem ser compreendidos.',
  'Define what \\"tidy room\\" actually means at each age. Demonstrate, then supervise, then inspect, then trust. Each stage takes weeks not days.':
    'Defina o que "quarto arrumado" realmente significa em cada idade. Demonstre, depois supervisione, depois inspecione, depois confie. Cada etapa leva semanas, não dias.',
  'Age 5: spreading, stirring. Age 7: simple meals (toast, pasta). Age 10: follow a recipe independently. Age 12: plan and cook a family meal. Invest time now, save time forever.':
    '5 anos: barrar, mexer. 7 anos: refeições simples (torradas, massa). 10 anos: seguir uma receita sozinho. 12 anos: planear e cozinhar uma refeição para a família. Invista tempo agora, poupe tempo para sempre.',
  'Age 6: sort colours. Age 8: load machine and select cycle. Age 10: full laundry cycle including folding. Accept imperfection during learning.':
    '6 anos: separar as cores. 8 anos: carregar a máquina e selecionar o programa. 10 anos: ciclo completo de roupa, incluindo dobrar. Aceite imperfeição durante a aprendizagem.',
  'Showering independently, hair washing, dental care without prompting, deodorant use. The handover from parent-managed to self-managed happens between 7-12.':
    'Tomar duche sozinho, lavar o cabelo, cuidados dentários sem lembrete, uso de desodorizante. A transição de gerido pelos pais para autogerido acontece entre os 7 e os 12 anos.',
  'Stay where you are, find a shop worker or parent with children, know your address, know a phone number. Practise the script.':
    'Fica onde estás, procura um funcionário da loja ou um adulto com crianças, sabe a tua morada, sabe um número de telefone. Pratique o guião.',
  "By age 6, a child should know their home address and at least one parent's phone number from memory. Practise regularly.":
    'Aos 6 anos, uma criança deve saber de cor a morada de casa e pelo menos o número de telefone de um dos pais. Pratique regularmente.',
  "Walk to school alone (age-dependent on route safety), navigate to a friend's house, use local shops. Build gradually from accompanied to independent.":
    'Ir a pé para a escola sozinho (dependendo da idade e segurança do percurso), ir a casa de um amigo, usar lojas locais. Construa gradualmente do acompanhado para o independente.',
  'First accompanied, then shadowed, then solo on familiar routes. Bus numbers, timetables, tapping in/out, what to do if they miss a stop.':
    'Primeiro acompanhado, depois seguido à distância, depois sozinho em percursos conhecidos. Números dos autocarros, horários, validação do passe, o que fazer se passar a paragem.',
  'Crossing roads, pedestrian crossings, visibility at night, cycle safety. The teaching must precede the independence by months.':
    'Atravessar estradas, passadeiras, visibilidade noturna, segurança em bicicleta. O ensino deve preceder a independência em vários meses.',
  'Lock screen when stepping away, secure confidential papers, keep cables and equipment safe from small children.':
    'Bloqueie o ecrã ao afastar-se, guarde documentos confidenciais, mantenha cabos e equipamento a salvo de crianças pequenas.',
  'Test speed for video calls. Have phone hotspot as backup. Broadband failure during a client presentation is a career risk.':
    'Teste a velocidade para videochamadas. Tenha o hotspot do telemóvel como alternativa. Uma falha de internet durante uma apresentação a clientes é um risco profissional.',
  'Working from the kitchen table with children present is not remote working - it is simultaneous failure at both tasks. Physical separation is essential.':
    'Trabalhar na mesa da cozinha com crianças presentes não é teletrabalho — é falhar nas duas tarefas em simultâneo. A separação física é essencial.',
  'Employer may fund equipment. Proper ergonomic setup prevents back pain, eye strain, and projects professionalism on video calls.':
    'O empregador pode financiar o equipamento. Uma configuração ergonómica adequada previne dores nas costas, cansaço visual e transmite profissionalismo nas videochamadas.',
  'If both adults can WFH, alternate intensive-work days and primary-carer days. Both doing both simultaneously means both do both badly.':
    'Se ambos os adultos podem trabalhar de casa, alternem entre dias de trabalho intensivo e dias de cuidador principal. Ambos fazerem as duas coisas em simultâneo significa que ambos fazem as duas mal.',
  'Extended screen time on WFH days is a survival strategy, not a parenting failure. Compensate on non-working days rather than adding guilt to an already stressful situation.':
    'Tempo de ecrã prolongado nos dias de teletrabalho é uma estratégia de sobrevivência, não uma falha parental. Compense nos dias sem trabalho em vez de juntar culpa a uma situação já stressante.',
  'Every school holiday day where an adult works from home needs a childcare plan. Assuming children will self-entertain guarantees neither work nor childcare succeed.':
    'Cada dia de férias escolares em que um adulto trabalha de casa precisa de um plano de cuidados infantis. Assumir que as crianças se vão entreter sozinhas garante que nem o trabalho nem os cuidados resultam.',
  'Craft boxes, puzzle sets, building projects, pre-downloaded content. Novelty items reserved specifically for WFH days maintain engagement longer.':
    'Caixas de trabalhos manuais, puzzles, projetos de construção, conteúdos pré-descarregados. Novidades reservadas especificamente para dias de teletrabalho mantêm o interesse por mais tempo.',
  'Block calendar for school holiday weeks, shift meetings to non-cover days, batch focused work into early morning or evening. Communicate proactively with team.':
    'Bloqueie a agenda para semanas de férias escolares, mude reuniões para dias sem cobertura infantil, concentre o trabalho focado de manhã cedo ou à noite. Comunique proativamente com a equipa.',
  'Green card on door = can interrupt. Red card = do not disturb unless emergency. Simple systems work better than verbal rules for young children.':
    'Cartão verde na porta = pode interromper. Cartão vermelho = não incomodar exceto emergência. Sistemas simples funcionam melhor do que regras verbais para crianças pequenas.',
  'When the door is closed, parent is working. Explain in age-appropriate terms. Consistent enforcement teaches children to respect the boundary.':
    'Quando a porta está fechada, o pai/mãe está a trabalhar. Explique em termos adequados à idade. Aplicação consistente ensina as crianças a respeitar o limite.',
  'Children will appear on screen. Colleagues understand. Have a calm removal plan rather than angry reactions that create distress and guilt.':
    'As crianças vão aparecer no ecrã. Os colegas compreendem. Tenha um plano calmo de remoção em vez de reações de irritação que criam angústia e culpa.',
  'Lunch with the family, school pickup, afternoon snack time. Strategic break placement maintains connection without destroying productivity.':
    'Almoço com a família, ir buscar à escola, lanche da tarde. Pausas estrategicamente colocadas mantêm a ligação sem destruir a produtividade.',
  'A 10-minute ritual between closing the laptop and engaging with children: change clothes, make tea, brief walk. Without transition, work stress contaminates family time.':
    'Um ritual de 10 minutos entre fechar o portátil e interagir com as crianças: mudar de roupa, preparar um chá, uma breve caminhada. Sem transição, o stress do trabalho contamina o tempo em família.',
  'NHS autism/ADHD assessment waits can exceed 2-3 years. Research private assessment options, costs, and whether the NHS will accept private diagnoses.':
    'Os tempos de espera para avaliação de autismo/PHDA no sistema público podem ultrapassar 2 a 3 anos. Pesquise opções de avaliação privada, custos e se o serviço público aceita diagnósticos privados.',
  'Gather school reports, developmental history, video evidence of behaviours. Attend with written notes. These appointments determine access to support.':
    'Reúna relatórios escolares, historial de desenvolvimento, vídeos de comportamentos. Compareça com notas escritas. Estas consultas determinam o acesso a apoios.',
  'Grief for the expected trajectory, relief at having answers, anxiety about the future. Both parents process differently. Seek peer support groups.':
    'Luto pelo percurso esperado, alívio por ter respostas, ansiedade quanto ao futuro. Ambos os pais processam de forma diferente. Procure grupos de apoio entre pares.',
  'Delayed speech, sensory sensitivities, social difficulties, learning gaps, behavioural patterns. Trust parental instinct - you know your child better than any checklist.':
    'Atraso na fala, sensibilidades sensoriais, dificuldades sociais, lacunas na aprendizagem, padrões comportamentais. Confie no instinto parental — conhece o seu filho melhor do que qualquer checklist.',
  'Put the request in writing. Verbal requests get lost. Document every concern with dates and specific examples. Schools have a legal duty to assess.':
    'Faça o pedido por escrito. Pedidos verbais perdem-se. Documente cada preocupação com datas e exemplos específicos. As escolas têm o dever legal de avaliar.',
  'Avoid social media misinformation. NHS, NICE guidelines, established charities (NAS, ADDISS, Mencap). Build knowledge to advocate effectively.':
    'Evite desinformação das redes sociais. Orientações do sistema de saúde, de entidades oficiais, associações estabelecidas. Construa conhecimento para advogar eficazmente.',
  'Visual schedules, transition warnings, consistent sequences. Routine changes require advance preparation. Surprises cause disproportionate distress.':
    'Horários visuais, avisos de transição, sequências consistentes. Mudanças de rotina exigem preparação antecipada. Surpresas causam angústia desproporcionada.',
  'Home-school diary, email updates, pickup briefings. Children with SEND need tighter communication loops between home and school.':
    'Caderneta casa-escola, atualizações por email, briefings na hora de ir buscar. Crianças com NEE precisam de circuitos de comunicação mais apertados entre casa e escola.',
  'Speech exercises, sensory diet activities, social stories, visual timetables, occupational therapy exercises. Consistency between home and school is essential.':
    'Exercícios de fala, atividades de dieta sensorial, histórias sociais, horários visuais, exercícios de terapia ocupacional. A consistência entre casa e escola é essencial.',
  'Timing, dosage monitoring, side effect tracking, prescription renewals, school medication forms. Missing doses has immediate behavioural or medical impact.':
    'Horários, monitorização de dosagens, registo de efeitos secundários, renovação de receitas, formulários de medicação escolar. Falhar doses tem impacto comportamental ou médico imediato.',
  'Noise levels, lighting, clothing textures, food textures, crowded spaces. Anticipate triggers and modify the environment proactively.':
    'Níveis de ruído, iluminação, texturas de roupa, texturas de alimentos, espaços lotados. Antecipe os gatilhos e modifique o ambiente proativamente.',
  'Siblings of children with SEND often receive less attention, carry emotional burden, and feel guilt about their own frustrations. Proactive support is essential.':
    'Os irmãos de crianças com NEE frequentemente recebem menos atenção, carregam peso emocional e sentem culpa pelas suas próprias frustrações. O apoio proativo é essencial.',
  'Lengthy forms requiring detailed evidence of care needs. Describe the worst days, not average days. Seek help from SCOPE or Citizens Advice.':
    'Formulários extensos que exigem evidências detalhadas de necessidades de cuidados. Descreva os piores dias, não os dias médios. Procure ajuda de associações de apoio ao cidadão.',
  'Write a detailed parental request letter. Include professional reports, school evidence, and specific examples of need. The local authority has 6 weeks to respond.':
    'Escreva uma carta de pedido parental detalhada. Inclua relatórios profissionais, evidências da escola e exemplos específicos de necessidade. A autarquia tem 6 semanas para responder.',
  'Review whether the school is actually delivering what the EHCP specifies. If not, raise formally in writing. The EHCP is a legal document.':
    'Verifique se a escola está efetivamente a cumprir o que o PEI especifica. Se não estiver, reclame formalmente por escrito. O PEI é um documento legal.',
  'Vague outcomes like \\"will improve social skills\\" are unenforceable. Push for SMART outcomes: specific, measurable, achievable, relevant, time-bound.':
    'Resultados vagos como "vai melhorar as competências sociais" são inaplicáveis. Exija resultados SMART: específicos, mensuráveis, alcançáveis, relevantes, com prazo definido.',
  'Every letter, email, report, and meeting note filed chronologically. This file is your evidence base for any dispute or tribunal.':
    'Cada carta, email, relatório e ata de reunião arquivados cronologicamente. Este dossier é a sua base de evidências para qualquer disputa ou tribunal.',
  'Gather evidence, seek IPSEA or SOS!SEN advice, consider legal representation. Tribunal is stressful but the success rate for parents is high.':
    'Reúna evidências, procure aconselhamento de associações especializadas, considere representação legal. O tribunal é stressante, mas a taxa de sucesso dos pais é elevada.',
  'Local and online support groups provide practical advice, emotional support, and shared understanding that friends and family often cannot.':
    'Grupos de apoio locais e online oferecem aconselhamento prático, apoio emocional e compreensão partilhada que amigos e família frequentemente não conseguem dar.',
  'No professional sees the whole picture. The parent is the integration point. Ensure reports are shared between all parties. Chair your own multi-agency meetings if needed.':
    'Nenhum profissional vê o quadro completo. O pai/mãe é o ponto de integração. Assegure que os relatórios são partilhados entre todas as partes. Conduza as suas próprias reuniões multi-serviços, se necessário.',
  'SEND parents report higher rates of burnout, anxiety, and depression than the general parenting population. Professional support is not optional.':
    'Pais de crianças com NEE reportam taxas mais elevadas de esgotamento, ansiedade e depressão do que a população parental em geral. O apoio profissional não é opcional.',
  'Every transition is exponentially harder for children with SEND. Start planning 12-18 months ahead. Visit, prepare social stories, arrange extra settling time.':
    'Cada transição é exponencialmente mais difícil para crianças com NEE. Comece a planear 12 a 18 meses antes. Visite, prepare histórias sociais, organize tempo extra de adaptação.',
  'Short breaks, holiday schemes for children with disabilities, overnight respite. Often available through local authority or charities but require application.':
    'Pausas curtas, programas de férias para crianças com deficiência, descanso noturno. Frequentemente disponíveis através da autarquia ou associações, mas requerem candidatura.',
  'Grandparents, babysitters, holiday clubs all need written guidance on triggers, strategies, medication, and emergency protocols specific to the child.':
    'Avós, babysitters, campos de férias — todos precisam de orientações escritas sobre gatilhos, estratégias, medicação e protocolos de emergência específicos da criança.',
  'A lifetime of possessions to sort through. Emotionally charged decisions about what to keep, donate, sell, or discard. Allow months, not days.':
    'Uma vida inteira de pertences para selecionar. Decisões emocionalmente carregadas sobre o que guardar, doar, vender ou descartar. Preveja meses, não dias.',
  'Advance care planning, DNACPR discussions, hospice involvement, funeral pre-planning. Having these conversations early reduces crisis decision-making.':
    'Planeamento antecipado de cuidados, discussões sobre reanimação, envolvimento de cuidados paliativos, pré-planeamento do funeral. Ter estas conversas cedo reduz decisões em crise.',
  'Estate agent, solicitor, house clearance, property maintenance while empty. Often simultaneous with the emotional upheaval of the care transition.':
    'Agente imobiliário, advogado, despejo da casa, manutenção do imóvel enquanto vazio. Frequentemente simultâneo com a turbulência emocional da transição para cuidados.',
  'Guilt, grief, relief, anger. Both the parent and the adult child experience complex emotions. This is one of the hardest transitions in adult life.':
    'Culpa, luto, alívio, raiva. Tanto o progenitor como o filho adulto experienciam emoções complexas. Esta é uma das transições mais difíceis da vida adulta.',
  'Location, CQC rating, specialist provision (dementia), cost, visiting policies, staff ratios. Visit at different times of day unannounced if possible.':
    'Localização, classificação de qualidade, especialização (demência), custo, políticas de visita, rácio de funcionários. Visite a diferentes horas do dia, sem aviso prévio, se possível.',
  'GP, consultant, hospital. Older adults may not accurately relay information to doctors or remember instructions given. Be present or arrange an advocate.':
    'Médico de família, especialista, hospital. Os idosos podem não transmitir informação aos médicos com precisão ou não se lembrar das instruções. Esteja presente ou organize um acompanhante.',
  'GP, district nurse, consultant, physiotherapy, social services. The adult child often becomes the de facto care coordinator.':
    'Médico de família, enfermeiro domiciliário, especialista, fisioterapia, serviços sociais. O filho adulto torna-se frequentemente o coordenador de cuidados de facto.',
  'Visiting, liaising with ward staff, understanding treatment plans, preparing the home for discharge, arranging post-discharge care.':
    'Visitar, articular com o pessoal da enfermaria, compreender planos de tratamento, preparar a casa para a alta, organizar cuidados pós-alta.',
  'Pill organisers, pharmacy delivery, checking expiry dates, understanding interactions. Polypharmacy in elderly people is a serious safety risk.':
    'Caixas de comprimidos, entrega da farmácia, verificação de validades, compreensão de interações medicamentosas. A polimedicação em idosos é um risco sério de segurança.',
  'Repeated questions, confusion with finances, missed appointments, personality changes, getting lost on familiar routes. Document observations for GP discussion.':
    'Perguntas repetidas, confusão com finanças, consultas esquecidas, alterações de personalidade, perder-se em percursos familiares. Documente as observações para discussão com o médico de família.',
  'Grab rails, stair lifts, walk-in showers, pendant alarms, mobility aids. Occupational therapy assessment via GP referral or private purchase.':
    'Barras de apoio, elevadores de escada, bases de duche acessíveis, alarmes de emergência pessoais, auxiliares de mobilidade. Avaliação de terapia ocupacional por referência do médico de família ou compra privada.',
  'Attendance Allowance for over-65s who need care. Council tax reduction, pension credit, blue badge. Each has its own application process.':
    'Subsídio de dependência para maiores de 65 anos que necessitem de cuidados. Redução de impostos municipais, complemento de pensão, dístico de estacionamento. Cada um tem o seu próprio processo de candidatura.',
  'LPA for health and welfare AND property/finances. Must be done while the parent has mental capacity. Registering with OPG takes 8-10 weeks.':
    'Procuração para saúde e bem-estar E para bens e finanças. Deve ser feita enquanto o progenitor tem capacidade mental. O registo demora 8 a 10 semanas.',
  'Bills, banking, pension collection, benefits claims, property maintenance costs. Full financial management with legal accountability and record-keeping.':
    'Contas, gestão bancária, levantamento da pensão, pedidos de apoios sociais, custos de manutenção do imóvel. Gestão financeira total com responsabilidade legal e manutenção de registos.',
  'Self-funding threshold, deferred payment agreements, deprivation of assets rules. The financial framework for care homes is complex and high-stakes.':
    'Limiares de autofinanciamento, acordos de pagamento diferido, regras sobre dissipação de bens. O enquadramento financeiro para lares é complexo e de alto risco.',
  'Ensure will reflects current wishes. Discuss inheritance, funeral preferences, organ donation wishes while conversations are still possible.':
    'Assegure que o testamento reflete os desejos atuais. Discuta herança, preferências para o funeral, vontades sobre doação de órgãos enquanto as conversas ainda são possíveis.',
  'Cleaning, laundry, garden maintenance, shopping, changing lightbulbs, managing bins. These tasks accumulate as ability declines.':
    'Limpeza, roupa, manutenção do jardim, compras, trocar lâmpadas, gerir o lixo. Estas tarefas acumulam-se à medida que a capacidade diminui.',
  'Distance, availability, relationship dynamics. One sibling typically shoulders the majority. Explicit discussion and fair distribution prevents family fractures.':
    'Distância, disponibilidade, dinâmicas relacionais. Um irmão normalmente carrega a maioria. Discussão explícita e distribuição justa previne fraturas familiares.',
  'Phone calls, visits, arranging social activities, connecting with day centres or befriending services. Social isolation accelerates cognitive and physical decline.':
    'Telefonemas, visitas, organização de atividades sociais, ligação com centros de dia ou serviços de acompanhamento. O isolamento social acelera o declínio cognitivo e físico.',
  'Remove trip hazards, ensure adequate lighting, check heating works, maintain smoke alarms, check for scam mail. Falls are the leading cause of injury in elderly people.':
    'Remova perigos de tropeçar, assegure iluminação adequada, verifique se o aquecimento funciona, mantenha os detetores de fumo, verifique correspondência fraudulenta. As quedas são a principal causa de lesão em idosos.',
  'Cooking and delivering meals, arranging Meals on Wheels, monitoring fridge contents for expired food, ensuring adequate nutrition and hydration.':
    'Cozinhar e entregar refeições, organizar entrega de refeições ao domicílio, verificar o conteúdo do frigorífico para alimentos fora de prazo, garantir nutrição e hidratação adequadas.',
  'Driving or arranging transport. Loss of driving ability is a major independence milestone. Manage the emotional impact alongside the practical logistics.':
    'Conduzir ou organizar transporte. A perda da capacidade de conduzir é um marco importante de independência. Gira o impacto emocional a par da logística prática.',
  'Carers have a legal right to an assessment of their own needs. This can unlock respite, support services, and financial assistance.':
    'Os cuidadores têm direito legal a uma avaliação das suas próprias necessidades. Isto pode desbloquear descanso, serviços de apoio e assistência financeira.',
  "Children need their parent's attention. Elder care can invisibly consume every spare hour. Protect dedicated family time and children's activities.":
    'As crianças precisam da atenção dos pais. Os cuidados a idosos podem consumir invisivelmente todas as horas livres. Proteja o tempo dedicado à família e às atividades das crianças.',
  'The sandwich generation faces demands from above and below with their own needs compressed in between. This is a recognised burnout risk factor.':
    'A geração sanduíche enfrenta exigências de cima e de baixo, com as suas próprias necessidades comprimidas entre ambas. Este é um fator de risco reconhecido de esgotamento.',
  'You cannot be available 24/7 to both your children and your parents. Define what you can offer and communicate it clearly. Guilt is not a care plan.':
    'Não pode estar disponível 24 horas por dia tanto para os filhos como para os pais. Defina o que pode oferecer e comunique-o claramente. A culpa não é um plano de cuidados.',
  'Blended families need their own rituals and identity. But existing traditions with the other parent must not be displaced. Both can coexist.':
    'As famílias recompostas precisam dos seus próprios rituais e identidade. Mas as tradições existentes com o outro progenitor não devem ser substituídas. Ambas podem coexistir.',
  "Minimum 6 months of stable relationship before introduction. Brief outings first, not overnight. Follow the child's pace, not the adult's desire.":
    'Mínimo de 6 meses de relação estável antes da apresentação. Primeiro saídas breves, sem pernoitar. Siga o ritmo da criança, não o desejo do adulto.',
  'Perceived favouritism is the primary source of blended family conflict. Conscious, visible equity in time, attention, and resources.':
    'O favoritismo percecionado é a principal fonte de conflito em famílias recompostas. Equidade consciente e visível no tempo, atenção e recursos.',
  'Step-parents should not discipline initially. Build relationship through positive interactions. The biological parent remains the primary authority figure.':
    'Os padrastos/madrastas não devem disciplinar inicialmente. Construa a relação através de interações positivas. O progenitor biológico mantém-se como principal figura de autoridade.',
  'Blended families have a higher divorce rate. Deliberate couple time, aligned parenting approach, and professional support when needed.':
    'As famílias recompostas têm uma taxa de divórcio mais elevada. Tempo deliberado a dois, abordagem parental alinhada e apoio profissional quando necessário.',
  'Phone calls, video calls, photos of absent parent in the home. Children need to feel that loving both parents is safe and encouraged.':
    'Telefonemas, videochamadas, fotografias do progenitor ausente em casa. As crianças precisam de sentir que amar ambos os pais é seguro e encorajado.',
  "New partners and their children require careful, gradual introduction. Do not force bonding. Respect the child's pace. Loyalty conflicts are normal.":
    'Novos parceiros e os seus filhos requerem uma apresentação cuidadosa e gradual. Não force a ligação. Respeite o ritmo da criança. Conflitos de lealdade são normais.',
  'Regression, anxiety, aggression, school performance decline, sleep disruption. Professional support (school counsellor, CAMHS) if issues persist beyond 3-6 months.':
    'Regressão, ansiedade, agressividade, declínio do desempenho escolar, perturbações do sono. Apoio profissional (psicólogo escolar, pedopsiquiatria) se os problemas persistirem para além de 3 a 6 meses.',
  "Regardless of personal feelings. Children identify with both parents. Criticism of one parent is experienced as criticism of half the child's identity.":
    'Independentemente dos sentimentos pessoais. As crianças identificam-se com ambos os pais. A crítica a um progenitor é sentida como crítica a metade da identidade da criança.',
  'Family mediators, collaborative lawyers, parenting coordinators. Court should be the last resort. Mediation protects children from adversarial processes.':
    'Mediadores familiares, advogados colaborativos, coordenadores parentais. O tribunal deve ser o último recurso. A mediação protege as crianças de processos adversariais.',
  'Children need to know: it is not their fault, both parents still love them, the practical arrangements. Repeat these messages frequently.':
    'As crianças precisam de saber: não é culpa delas, ambos os pais continuam a amá-las, os arranjos práticos. Repita estas mensagens com frequência.',
  'Bedtimes, screen time, homework expectations, discipline approaches. Complete consistency is unrealistic but core rules should align to prevent child manipulation.':
    'Horas de deitar, tempo de ecrã, expectativas quanto aos trabalhos de casa, abordagens disciplinares. Consistência total é irrealista, mas as regras fundamentais devem estar alinhadas para evitar manipulação.',
  "Both parents should receive school emails, attend parents' evenings (together or separately), and be listed as emergency contacts. No parent should be informationally excluded.":
    'Ambos os progenitores devem receber emails da escola, participar nas reuniões de pais (juntos ou separados) e estar na lista de contactos de emergência. Nenhum progenitor deve ser excluído da informação.',
  'Medication, school uniform, comfort items, homework. Duplicate what you can. Pack transfer bags for items that must travel. Never make the child responsible for logistics.':
    'Medicação, uniforme escolar, objetos de conforto, trabalhos de casa. Duplique o que puder. Prepare sacos de transferência para os itens que precisam de viajar. Nunca responsabilize a criança pela logística.',
  'Use a parenting app (OurFamilyWizard, AppClose) or structured email. Keep communication child-focused. Do not use children as messengers.':
    'Use uma aplicação de coparentalidade (OurFamilyWizard, AppClose) ou email estruturado. Mantenha a comunicação focada nas crianças. Não use as crianças como mensageiras.',
  'Christmas, birthdays, school holidays, special occasions. Alternate fairly and decide well in advance. Children should not be forced to choose.':
    'Natal, aniversários, férias escolares, ocasiões especiais. Alterne de forma justa e decida com bastante antecedência. As crianças não devem ser forçadas a escolher.',
  'Shared calendar with pickup/drop-off times, locations, and responsibilities. Consistency reduces anxiety for children. Last-minute changes require advance notice.':
    'Calendário partilhado com horários de recolha/entrega, locais e responsabilidades. A consistência reduz a ansiedade das crianças. Alterações de última hora exigem aviso prévio.',
  'CMS calculator as baseline. Consider additional costs: school fees, childcare, activities, clothing. Regular review as circumstances change.':
    'Calculadora de pensão de alimentos como base. Considere custos adicionais: propinas, cuidados infantis, atividades, vestuário. Revisão regular à medida que as circunstâncias mudam.',
  'Mediation first, then court if necessary. Document the agreed arrangement. Informal agreements fail under pressure.':
    'Mediação primeiro, depois tribunal se necessário. Documente o acordo estabelecido. Acordos informais falham sob pressão.',
  "Solicitor advice, financial disclosure, consent orders. Protect children's housing stability as the primary concern.":
    'Aconselhamento jurídico, divulgação financeira, decisões por consentimento. Proteja a estabilidade habitacional das crianças como preocupação principal.',
  "Separation invalidates many existing legal arrangements. Update immediately to protect children's interests.":
    'A separação invalida muitos acordos legais existentes. Atualize imediatamente para proteger os interesses das crianças.',
  'When children attend secular schools, have non-religious friends, or question faith. Support exploration while maintaining family values.':
    'Quando as crianças frequentam escolas laicas, têm amigos não religiosos ou questionam a fé. Apoie a exploração mantendo os valores familiares.',
  'Absence for religious observance, dietary requirements at school, fasting accommodations, modesty requirements for PE/swimming.':
    'Faltas para observância religiosa, requisitos alimentares na escola, adaptações para o jejum, requisitos de pudor para educação física/natação.',
  'Halal, kosher, vegetarian for religious reasons, fasting periods. Source appropriate food, maintain separate preparation if required, communicate to schools.':
    'Halal, kosher, vegetariano por razões religiosas, períodos de jejum. Obtenha alimentos adequados, mantenha preparação separada se necessário, comunique às escolas.',
  'Ramadan, Lent, Yom Kippur. Adults fasting while caring for non-fasting children requires energy management and adapted routines.':
    'Ramadão, Quaresma, Yom Kippur. Adultos em jejum enquanto cuidam de crianças que não jejuam requer gestão de energia e rotinas adaptadas.',
  'Christmas, Eid, Diwali, Hanukkah, Passover, Vesak. Each requires specific preparation: food, decorations, gifts, family gatherings, community events.':
    'Natal, Eid, Diwali, Hanukkah, Páscoa Judaica, Vesak. Cada um requer preparação específica: comida, decorações, presentes, reuniões familiares, eventos comunitários.',
  'Faith school admissions (church attendance requirements, supplementary forms), weekend religious schools (madrasa, cheder, Sunday school).':
    'Admissão em escolas religiosas (requisitos de frequência na igreja, formulários complementares), escolas religiosas de fim de semana (madrassa, cheder, catequese).',
  'When parents have different faiths or levels of observance: which traditions to follow, how to explain differences to children, extended family expectations.':
    'Quando os pais têm fés diferentes ou níveis de observância distintos: que tradições seguir, como explicar as diferenças às crianças, expectativas da família alargada.',
  'Classes, preparation sessions, appropriate clothing, guest management, celebration planning. Each milestone involves weeks or months of preparation.':
    'Aulas, sessões de preparação, vestuário adequado, gestão de convidados, planeamento da celebração. Cada marco envolve semanas ou meses de preparação.',
  'Prayer routines, scripture reading, ethical discussions, religious media. Consistency between home practice and community practice reinforces values.':
    'Rotinas de oração, leitura das escrituras, discussões éticas, conteúdos religiosos. A consistência entre a prática em casa e a prática comunitária reforça os valores.',
  'Sunday school, youth groups, community meals, study groups, volunteering. Faith community involvement builds social support and identity.':
    'Catequese, grupos de jovens, refeições comunitárias, grupos de estudo, voluntariado. O envolvimento na comunidade de fé constrói apoio social e identidade.',
  "Appropriate clothing, timing, children's behaviour management during service, age-appropriate engagement. This is a logistical task as much as a spiritual one.":
    'Vestuário adequado, horários, gestão do comportamento das crianças durante o serviço religioso, envolvimento adequado à idade. Esta é uma tarefa tanto logística como espiritual.',
  "Block a half-day per quarter in the household calendar during the planning phase  not 'when we get around to it'":
    'Reservar meio dia por trimestre no calendário da casa durante a fase de planeamento — não «quando houver tempo»',
  "Starting the wash in the morning ensures bedding is dry and available for bedtime  timing discipline prevents the 'sleeping in a duvet cover' emergency":
    'Pôr a roupa de cama a lavar de manhã garante que esteja seca à noite — disciplina de horário evita a emergência de «dormir só com o edredão»',
  "Woollens flat-dry to prevent stretching; delicates air-dry away from direct heat; children's items checked for shrinkage if tumble-drying":
    'Peças de lã secar na horizontal para não deformar; peças delicadas secar ao ar longe do calor direto; roupa das crianças verificar se encolheu ao usar a máquina de secar',
  "All passports expiry dates in household calendar with 9-month renewal alert; children's passports expire every 5 years":
    'Datas de validade de todos os passaportes no calendário da casa com alerta de renovação 9 meses antes; os passaportes das crianças expiram de 5 em 5 anos',
  "Document all communications; escalate to the ombudsman if unresolved within the supplier's stated resolution timeframe":
    'Documentar todas as comunicações; escalar para o provedor/entidade reguladora se não for resolvido dentro do prazo indicado pelo fornecedor',
  "Compare premiums at renewal; ensure coverage is appropriate for the pet's age and growing health history; do not auto-renew without review":
    'Comparar prémios na renovação; garantir que a cobertura é adequada à idade e historial de saúde do animal; não renovar automaticamente sem rever',
  "Core vaccinations, annual health check, flea and tick treatment intervals, worm treatment intervals  maintain a pet health file parallel to children's":
    'Vacinação essencial, check-up anual, intervalos de tratamento contra pulgas e carraças, desparasitação — manter um dossier de saúde do animal em paralelo com o das crianças',
  "A specific external meeting point that every family member can reach independently  lamp post, neighbour's gate, corner of the street":
    'Um ponto de encontro exterior específico que cada membro da família consiga alcançar sozinho — poste de iluminação, portão do vizinho, esquina da rua',
};
