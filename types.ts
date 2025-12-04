

export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE',
}

// Mantemos o Enum para referência interna de padrões, mas a aplicação aceitará strings dinâmicas
export enum TransactionCategory {
  // Income Categories
  SERVICE = 'Serviços',
  CONSULTING = 'Consultoria',
  PROJECT = 'Projetos',
  RETAINER = 'Recorrência',
  PRODUCT = 'Produtos',
  INVESTMENT_RETURN = 'Rendimento',

  // Expense Categories
  MARKETING = 'Marketing',
  OPERATIONS = 'Operacional',
  SALARY = 'Salários',
  TAXES = 'Impostos',
  SOFTWARE = 'Software',
  OFFICE = 'Escritório',
  TRAVEL = 'Viagens',
  
  // General
  OTHER = 'Outros',
}

export const DEFAULT_INCOME_CATEGORIES = [
  'Serviços',
  'Consultoria',
  'Projetos',
  'Recorrência',
  'Produtos',
  'Rendimento',
  'Outros',
];

export const DEFAULT_EXPENSE_CATEGORIES = [
  'Operacional',
  'Salários',
  'Marketing',
  'Impostos',
  'Software',
  'Escritório',
  'Viagens',
  'Produtos',
  'Outros',
];

export type TransactionFrequency = 'Mensal' | 'Semanal' | 'Anual' | 'Única';

export type TransactionStatus = 'PENDING' | 'COMPLETED';

export type ReconciliationStatus = 'PENDING' | 'RECONCILED';

export interface BankAccount {
  id: string;
  name: string; // e.g., "Nubank Principal"
  bankName: string; // e.g., "Nu Pagamentos"
  accountNumber?: string;
  agency?: string;
  initialBalance: number;
  color?: string; // Visual color for the card
  isArchived?: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  type: string; // MIME type
  size: number;
  data: string; // Base64 string
  createdAt: string;
}

export interface Transaction {
  id: string;
  description: string;
  details?: string; // Descrição longa/detalhada
  amount: number;
  date: string;
  type: TransactionType;
  category: string; // Changed from TransactionCategory to string to allow custom categories
  status: TransactionStatus;
  isRecurring?: boolean;
  frequency?: TransactionFrequency;
  recurrenceEndDate?: string; // Data final da recorrência (opcional)
  hasReminder?: boolean;
  clientId?: string; // ID do cliente vinculado (opcional)
  dueDate?: string; // Data de vencimento para receitas (opcional)
  
  // Banking & Reconciliation
  bankAccountId?: string;
  reconciliationStatus?: ReconciliationStatus;

  // Attachments
  attachments?: Attachment[];
}

export enum LeadStatus {
  NEW = 'Novo',
  CONTACTED = 'Contatado',
  PROPOSAL = 'Proposta Enviada',
  NEGOTIATION = 'Em Negociação',
  CLOSED_WON = 'Fechado (Ganho)',
  CLOSED_LOST = 'Perdido',
}

export enum ClientPriority {
  LOW = 'Baixa',
  MEDIUM = 'Média',
  HIGH = 'Alta',
}

export interface InteractionLog {
  id: string;
  type: 'NOTE' | 'CALL' | 'EMAIL' | 'MEETING';
  content: string;
  date: string;
  user?: string; // Who created the log
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  
  // Novos campos aprimorados
  document?: string; // CPF ou CNPJ
  website?: string;
  address?: string;
  city?: string;
  state?: string;
  source?: string; // Origem (Google, Indicação, etc)
  
  status: LeadStatus;
  priority: ClientPriority;
  estimatedValue: number;
  lastContact: string;
  notes: string;
  isArchived?: boolean; // Novo campo para controle de arquivamento
  
  // Attachments
  attachments?: Attachment[];

  // Enhanced fields
  zipCode?: string;
  jobTitle?: string;
  sector?: string;
  linkedin?: string;
  nextContact?: string;
  
  // Timeline
  timeline?: InteractionLog[];
}

export interface DashboardStats {
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  activeClients: number;
  pipelineValue: number;
}

export interface AiChatMessage {
  role: 'user' | 'model';
  text?: string;
  timestamp: Date;
  isThinking?: boolean;
  groundingMetadata?: any;
}

// User Management Types
export enum UserRole {
  ADMIN = 'ADMIN',
  COLLABORATOR = 'COLLABORATOR'
}

export interface User {
  id: string;
  tenantId: string; // WHITE LABEL: Users belong to a tenant
  name: string;
  email: string;
  password: string; // Stored plainly for this demo architecture (localStorage)
  role: UserRole;
  avatar?: string;
  createdAt: string;
}

// WHITE LABEL / SAAS Types
export interface Tenant {
  id: string;
  name: string; // e.g., "Acme Corp"
  slug: string; // e.g., "acme" (for subdomains)
  primaryColor: string; // RGB string "37 99 235"
  logoUrl?: string; // Optional URL for logo image
  icon?: string; // Lucide icon name fallback
}

// App Settings & Theming
export type LayoutMode = 'SIDEBAR' | 'TOPBAR';

export interface CompanyProfile {
  name: string;
  document: string; // CNPJ
  email: string;
  phone: string;
  address: string;
  website: string;
}

export interface AppSettings {
  layoutMode: LayoutMode;
  // themeColor removed from here as it is now driven by Tenant
  themeName?: string; 
  companyProfile?: CompanyProfile; // New field for Invoice generation
  crmStatusIcons?: Record<string, string>; // Maps LeadStatus string to Icon Name string
}

// Navigation Views
export enum View {
  DASHBOARD = 'DASHBOARD',
  FINANCE = 'FINANCE',
  CRM = 'CRM',
  BANKING = 'BANKING',
  AI_ADVISOR = 'AI_ADVISOR',
  MARKETING = 'MARKETING', // New View for Video/Content
  USERS = 'USERS',
  SETTINGS = 'SETTINGS'
}

export const THEME_COLORS = [
  { name: 'Nexus (Padrão)', id: 'default', rgb: '15 23 42', hex: '#0f172a' }, // Slate 900
  { name: 'Ocean Blue', id: 'blue', rgb: '37 99 235', hex: '#2563eb' }, // Blue 600
  { name: 'Royal Purple', id: 'purple', rgb: '124 58 237', hex: '#7c3aed' }, // Violet 600
  { name: 'Forest Green', id: 'emerald', rgb: '5 150 105', hex: '#059669' }, // Emerald 600
  { name: 'Crimson Red', id: 'rose', rgb: '225 29 72', hex: '#e11d48' }, // Rose 600
  { name: 'Sunset Orange', id: 'orange', rgb: '234 88 12', hex: '#ea580c' }, // Orange 600
];

export const DEFAULT_CRM_ICONS: Record<string, string> = {
  [LeadStatus.NEW]: 'Sparkles',
  [LeadStatus.CONTACTED]: 'Phone',
  [LeadStatus.PROPOSAL]: 'FileText',
  [LeadStatus.NEGOTIATION]: 'Users',
  [LeadStatus.CLOSED_WON]: 'Trophy',
  [LeadStatus.CLOSED_LOST]: 'XCircle',
};