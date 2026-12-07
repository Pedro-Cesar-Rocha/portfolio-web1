import {
  BarChart3,
  Blocks,
  ClipboardList,
  Layers,
  LifeBuoy,
  Rocket,
  Smartphone,
  Workflow,
} from 'lucide-react'
import { IconeGithub, IconeLinkedin } from '../components/IconesMarca'

// Todos os textos do site ficam aqui.

export const brand = {
  name: 'Pedro Rocha',
  email: 'pedryrk07@gmail.com',
}

export const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/Pedro-Cesar-Rocha',
    icon: IconeGithub,
    className: 'social--github',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/pedro-cesar-rocha-23ba792b8',
    icon: IconeLinkedin,
    className: 'social--linkedin',
  },
]

export const navLinks = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#metodo', label: 'Como trabalho' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#orcamento', label: 'Orçamento' },
  { href: '#contato', label: 'Contato' },
]

export const hero = {
  title: 'Sistemas web pensados para negócios que crescem',
  subtitle:
    'Sou desenvolvedor e crio sistemas web, automações e painéis sob medida para pequenas e médias empresas.',
}

export const services = [
  {
    icon: Smartphone,
    title: 'Sistemas Web e Apps',
    text: 'Plataformas, painéis administrativos e aplicativos feitos do zero, com interface responsiva e código organizado.',
  },
  {
    icon: Blocks,
    title: 'Integrações e Automações',
    text: 'Conexão entre APIs e ferramentas que você já usa, eliminando tarefas manuais repetitivas.',
  },
  {
    icon: BarChart3,
    title: 'Painéis de Dados',
    text: 'Dashboards que reúnem os números importantes em um só lugar.',
  },
  {
    icon: LifeBuoy,
    title: 'Manutenção e Suporte',
    text: 'Correções, atualizações e melhorias para manter tudo estável e seguro.',
  },
]

export const steps = [
  {
    icon: ClipboardList,
    title: 'Briefing',
    text: 'Entendo o negócio e o problema antes de escrever qualquer código.',
  },
  {
    icon: Layers,
    title: 'Planejamento',
    text: 'Defino as tecnologias e a estrutura pensando em manutenção simples.',
  },
  {
    icon: Workflow,
    title: 'Desenvolvimento',
    text: 'Entregas curtas e frequentes, cada uma revisada com você.',
  },
  {
    icon: Rocket,
    title: 'Evolução',
    text: 'Depois do lançamento, acompanho o uso real e sigo melhorando.',
  },
]

// Valores usados no simulador de orçamento (em reais)
export const estimator = {
  types: [
    { id: 'site', label: 'Site institucional', price: 1500 },
    { id: 'sistema', label: 'Sistema web', price: 4000 },
    { id: 'automacao', label: 'Automação', price: 2000 },
    { id: 'painel', label: 'Painel de dados', price: 2500 },
  ],
  pricePerPage: 250,
  maxPages: 20,
  extras: [
    { id: 'login', label: 'Login de usuários', price: 800 },
    { id: 'admin', label: 'Área administrativa', price: 1200 },
    { id: 'integracao', label: 'Integração com outro sistema', price: 1000 },
    { id: 'suporte', label: '3 meses de suporte', price: 600 },
  ],
  deadlines: [
    { id: 'normal', label: 'Normal', multiplier: 1 },
    { id: 'urgente', label: 'Urgente (+30%)', multiplier: 1.3 },
  ],
}

export const projectTypes = estimator.types.map((type) => type.label)

export const about = [
  'Sou Pedro Cesar Rocha, desenvolvedor e estudante de Sistemas de Informação. Gosto de entender como uma empresa funciona antes de propor uma solução, porque um bom software é aquele que se encaixa na rotina de quem usa.',
  'Atualmente trabalho na Caixa Econômica Federal e também desenvolvo sistemas web, automações e painéis de dados.',
]
