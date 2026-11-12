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

// Todos os textos do site ficam aqui.

export const brand = {
  name: 'Pedro Rocha',
  email: 'pedryrk07@gmail.com',
}

export const navLinks = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#metodo', label: 'Como trabalho' },
  { href: '#sobre', label: 'Sobre' },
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

export const about = [
  'Sou Pedro Cesar Rocha, desenvolvedor e estudante de Sistemas de Informação. Gosto de entender como uma empresa funciona antes de propor uma solução, porque um bom software é aquele que se encaixa na rotina de quem usa.',
  'Trabalho principalmente com desenvolvimento web, automações e dados.',
]
