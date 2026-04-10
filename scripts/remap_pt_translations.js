/**
 * Remaps PT translations to new template IDs.
 * Reads old householdTemplatesPt.ts, matches by English name, outputs new ID mapping.
 */
const fs = require('fs');
const path = require('path');

// Read the generated templates to get new ID -> English name mapping
const templatesFile = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'data', 'householdTemplates.ts'), 'utf8');

// Extract id and name from the TS file
const newIdToName = {};
const idNameRegex = /id: "([^"]+)",\s*\n\s*name: "([^"]+)"/g;
let match;
while ((match = idNameRegex.exec(templatesFile)) !== null) {
  newIdToName[match[1]] = match[2];
}

console.log(`Found ${Object.keys(newIdToName).length} new templates`);

// Old ID -> PT name mapping (from the existing file)
const oldMapping = {
  'tpl-1-0': ['Weekly Household Review & Forward Planning', 'Revisão Semanal e Planeamento'],
  'tpl-1-1': ['Monthly Budget Review', 'Revisão Mensal do Orçamento'],
  'tpl-1-2': ['Annual Household Calendar Setup', 'Configuração do Calendário Anual'],
  'tpl-1-3': ['Seasonal Household Transition Planning', 'Planeamento de Transição Sazonal'],
  'tpl-1-4': ['Annual Insurance & Subscription Audit', 'Auditoria Anual de Seguros e Subscrições'],
  'tpl-2-0': ['Morning School Routine', 'Rotina Matinal Escolar'],
  'tpl-2-1': ['After-School Collection & Transition', 'Recolha e Transição Pós-Escola'],
  'tpl-2-2': ['Evening Bath and Bedtime Routine', 'Rotina de Banho e Hora de Dormir'],
  'tpl-2-3': ['School Holiday & Childcare Coverage Planning', 'Planeamento de Férias e Cuidados'],
  'tpl-3-0': ['Annual Flu Vaccination', 'Vacinação Anual contra Gripe'],
  'tpl-3-1': ['Routine Paediatric Check-Ups', 'Consultas Pediátricas de Rotina'],
  'tpl-3-2': ['Acute Illness Management', 'Gestão de Doenças Agudas'],
  'tpl-3-3': ['Developmental Milestone Monitoring', 'Monitorização de Marcos de Desenvolvimento'],
  'tpl-3-4': ['Therapy & Specialist Appointments', 'Consultas de Terapia e Especialistas'],
  'tpl-3-5': ['Vision and Hearing Checks', 'Exames de Visão e Audição'],
  'tpl-4-0': ['Seasonal Wardrobe Rotation & Sizing', 'Rotação e Tamanhos de Roupa Sazonal'],
  'tpl-4-1': ['School Uniform Management & Labelling', 'Gestão de Uniformes Escolares'],
  'tpl-4-2': ['Car Seat & Safety Gear Lifecycle', 'Ciclo de Vida da Cadeirinha e Equipamento de Segurança'],
  'tpl-5-0': ['Homework Supervision & Academic Support', 'Supervisão de Trabalhos de Casa'],
  'tpl-5-1': ['Extracurricular Activity Scheduling', 'Agendamento de Atividades Extracurriculares'],
  'tpl-5-2': ['School Communication Management', 'Gestão de Comunicação Escolar'],
  'tpl-6-0': ['Playdate Coordination', 'Coordenação de Encontros de Brincadeira'],
  'tpl-6-1': ['Emotional Check-Ins & Wellbeing Monitoring', 'Monitorização Emocional e Bem-Estar'],
  'tpl-6-2': ['Friendship & Social Skills Development', 'Desenvolvimento Social e de Amizades'],
  'tpl-7-0': ['Weekly Meal Planning', 'Planeamento Semanal de Refeições'],
  'tpl-7-1': ['Pantry, Fridge & Freezer Stock Management', 'Gestão de Despensa e Frigorífico'],
  'tpl-7-2': ['Dietary Needs Tracking', 'Acompanhamento de Necessidades Alimentares'],
  'tpl-8-0': ['Weekly Grocery Shopping', 'Compras Semanais de Supermercado'],
  'tpl-8-1': ['Daily Cooking & Meal Preparation', 'Cozinhar e Preparação Diária de Refeições'],
  'tpl-8-2': ['Dishwasher & Kitchen Equipment Management', 'Gestão de Máquina de Lavar Loiça e Equipamento'],
  'tpl-8-3': ['Food Waste Management', 'Gestão de Desperdício Alimentar'],
  'tpl-9-0': ['Daily Surface & Tidying Maintenance', 'Manutenção Diária de Superfícies e Arrumação'],
  'tpl-9-1': ['Weekly Bathroom Deep Clean', 'Limpeza Profunda Semanal da Casa de Banho'],
  'tpl-9-2': ['Weekly Floor Cleaning (Vacuum & Mop)', 'Limpeza Semanal de Chão (Aspirar e Lavar)'],
  'tpl-9-3': ['Waste & Recycling Management', 'Gestão de Lixo e Reciclagem'],
  'tpl-10-0': ['Quarterly Deep Clean', 'Limpeza Profunda Trimestral'],
  'tpl-10-1': ['Mould Inspection & Prevention', 'Inspeção e Prevenção de Bolor'],
  'tpl-10-2': ['Filter & Consumable Replacement Programme', 'Programa de Substituição de Filtros e Consumíveis'],
  'tpl-10-3': ['Pest Prevention & Response', 'Prevenção e Resposta a Pragas'],
  'tpl-11-0': ['Weekly Laundry Cycle', 'Ciclo Semanal de Roupa'],
  'tpl-11-1': ['Bedding Rotation & Linen Management', 'Rotação de Roupa de Cama e Lençóis'],
  'tpl-11-2': ['Ironing & Garment Care', 'Engomar e Cuidado com Roupa'],
  'tpl-11-3': ['Seasonal Textile Storage', 'Armazenamento Sazonal de Têxteis'],
  'tpl-12-0': ['Smoke & CO Detector Programme', 'Programa de Detetores de Fumo e CO'],
  'tpl-12-1': ['Annual Boiler & Heating System Service', 'Manutenção Anual da Caldeira e Aquecimento'],
  'tpl-12-2': ['Leak Detection & Plumbing Prevention', 'Deteção de Fugas e Prevenção de Canalizações'],
  'tpl-12-3': ['Garden & Outdoor Maintenance', 'Manutenção do Jardim e Exterior'],
  'tpl-12-4': ['Tools & Household Equipment Management', 'Gestão de Ferramentas e Equipamento Doméstico'],
  'tpl-13-0': ['Monthly Bill & Direct Debit Management', 'Gestão Mensal de Contas e Débitos'],
  'tpl-13-1': ['Household Document Management', 'Gestão de Documentos Domésticos'],
  'tpl-13-2': ['Annual Tax Return & Financial Planning', 'Declaração Anual de Impostos e Planeamento Financeiro'],
  'tpl-13-3': ['School & Government Administration', 'Administração Escolar e Governamental'],
  'tpl-14-0': ['Annual GP Health Review', 'Revisão Anual de Saúde'],
  'tpl-14-1': ['Dental Maintenance (Adults)', 'Manutenção Dentária (Adultos)'],
  'tpl-14-2': ['Prescription & Medication Management', 'Gestão de Receitas e Medicação'],
  'tpl-14-3': ['Vision & Hearing Checks (Adults)', 'Exames de Visão e Audição (Adultos)'],
  'tpl-14-4': ['Adult Mental Health Maintenance', 'Manutenção da Saúde Mental'],
  'tpl-15-0': ['Birthday & Gift Management', 'Gestão de Aniversários e Presentes'],
  'tpl-15-1': ['Holiday & Seasonal Tradition Management', 'Gestão de Feriados e Tradições Sazonais'],
  'tpl-15-2': ['Partner / Couple Relationship Maintenance', 'Manutenção da Relação de Casal'],
  'tpl-15-3': ['Social Reciprocation & Community', 'Reciprocidade Social e Comunidade'],
  'tpl-16-0': ['Daily Feeding & Exercise', 'Alimentação e Exercício Diário'],
  'tpl-16-1': ['Veterinary Health Management', 'Gestão de Saúde Veterinária'],
  'tpl-16-2': ['Grooming & Hygiene Management', 'Gestão de Higiene e Tosquia'],
  'tpl-16-3': ['Pet Supplies & Holiday Boarding', 'Materiais para Animais e Alojamento em Férias'],
  'tpl-17-0': ['Monthly Subscription Audit', 'Auditoria Mensal de Subscrições'],
  'tpl-17-1': ['Password & Account Security Management', 'Gestão de Passwords e Segurança de Contas'],
  'tpl-17-2': ['Parental Controls & Screen Time Management', 'Controlo Parental e Tempo de Ecrã'],
  'tpl-17-3': ['Device Maintenance & Data Backup', 'Manutenção de Dispositivos e Backup de Dados'],
  'tpl-18-0': ['First Aid Kit Maintenance & Training', 'Manutenção do Kit de Primeiros Socorros'],
  'tpl-18-1': ['Emergency Contact List Management', 'Gestão da Lista de Contactos de Emergência'],
  'tpl-18-2': ['Home Evacuation & Emergency Plan', 'Plano de Evacuação e Emergência'],
  'tpl-18-3': ['Emergency Supply Inventory', 'Inventário de Materiais de Emergência'],
};

// Build English name -> PT name lookup
const englishToPt = {};
for (const [, [eng, pt]] of Object.entries(oldMapping)) {
  englishToPt[eng] = pt;
}

// Build new ID -> PT name mapping
const newMapping = {};
let matched = 0;
let unmatched = 0;
for (const [newId, engName] of Object.entries(newIdToName)) {
  if (englishToPt[engName]) {
    newMapping[newId] = englishToPt[engName];
    matched++;
  } else {
    unmatched++;
  }
}

console.log(`Matched: ${matched}, Unmatched (new tasks): ${unmatched}`);

// Output the new mapping as TS
let output = '';
for (const [id, ptName] of Object.entries(newMapping).sort()) {
  output += `  '${id}': '${ptName.replace(/'/g, "\\'")}',\n`;
}
console.log('\nNew TASK_NAMES_PT entries:');
console.log(output.substring(0, 500));
fs.writeFileSync(path.resolve(__dirname, 'new_task_names_pt.txt'), output);
