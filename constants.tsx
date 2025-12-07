import { 
  Calculator, 
  ShieldCheck, 
  Gavel, 
  Settings, 
  BarChart3, 
  Scale 
} from 'lucide-react';
import { ProductData } from './types';

export const PRODUCTS: ProductData[] = [
  {
    id: 'taxtech',
    title: 'TaxTech',
    description: 'Plataforma SaaS nativa para a Reforma Tributária (IBS/CBS), automatizando cálculo, recolhimento e integração SPED.',
    differential: 'Especialização no novo sistema tributário. Solução nativa (não adaptada) que elimina incertezas da transição.',
    icon: Calculator
  },
  {
    id: 'regtech',
    title: 'RegTech',
    description: 'Inteligência Regulatória Colaborativa e Governança de IA para compliance financeiro e prevenção de fraudes.',
    differential: 'Combate a fraudes em rede (Open Finance) e governança antecipada ao AI Act e regulação brasileira.',
    icon: ShieldCheck
  },
  {
    id: 'odr',
    title: 'ODR',
    description: 'Resolução de Disputas Online focada em compliance digital e gestão de moderação de conteúdo em massa.',
    differential: 'Criação de um novo nicho: ODR para conformidade regulatória (DSA/Leis Digitais), não apenas volume.',
    icon: Gavel
  },
  {
    id: 'legalops',
    title: 'LegalOps',
    description: 'Enterprise Legal Management (ELM) unificado: gestão de matérias, despesas e faturamento em um só lugar.',
    differential: 'Plataforma integrada e localizada para o Brasil, preenchendo a lacuna de ferramentas fragmentadas.',
    icon: Settings
  },
  {
    id: 'legalanalytics',
    title: 'Legal Analytics',
    description: 'Automação de tarefas jurídicas de baixo risco e extração de padrões judiciais para insights estratégicos.',
    differential: 'Foco em eficiência operacional real sem incorrer em riscos regulatórios graves.',
    icon: BarChart3
  },
  {
    id: 'jurimetria',
    title: 'Jurimetria',
    description: 'Modelos "white-box" transparentes para análise preditiva em conformidade com a Resolução CNJ 615/2025.',
    differential: 'Compliance by design: única abordagem viável frente às restrições de "caixa-preta" do judiciário brasileiro.',
    icon: Scale
  }
];

export const NAV_LINKS = [
  { name: 'Produtos', href: '#products' },
  { name: 'Diferenciais', href: '#why' },
  { name: 'Sobre', href: '#about' },
  { name: 'Contato', href: '#contact' },
];