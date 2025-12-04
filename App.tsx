
import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Receipt, Users, MessageSquareText, Menu, Rocket, Shield, LogOut, Settings as SettingsIcon, PanelLeft, PanelTop, Landmark, Zap, Box, Leaf, Video } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Finance from './components/Finance';
import CRM from './components/CRM';
import AIAdvisor from './components/AIAdvisor';
import Marketing from './components/Marketing';
import UserManagement from './components/UserManagement';
import Settings from './components/Settings';
import Login from './components/Login';
import Banking from './components/Banking';
import { TenantProvider, useTenant } from './contexts/TenantContext'; // IMPORT TENANT CONTEXT
import { Transaction, Client, LeadStatus, TransactionType, DEFAULT_INCOME_CATEGORIES, DEFAULT_EXPENSE_CATEGORIES, ClientPriority, User, UserRole, AppSettings, THEME_COLORS, BankAccount, DEFAULT_CRM_ICONS, View } from './types';

// Mock Data for Initial Load if LocalStorage is empty
const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', description: 'Consultoria Tech Ltd', amount: 5000, date: '2023-10-05', type: TransactionType.INCOME, category: 'Serviços', status: 'COMPLETED', isRecurring: false, hasReminder: false, clientId: '1', bankAccountId: '1', reconciliationStatus: 'RECONCILED' },
  { id: '2', description: 'Licença Software', amount: 250, date: '2023-10-06', type: TransactionType.EXPENSE, category: 'Operacional', status: 'COMPLETED', isRecurring: true, frequency: 'Mensal', recurrenceEndDate: '2024-10-06', hasReminder: true, bankAccountId: '1' },
  { id: '3', description: 'Campanha Google Ads', amount: 800, date: '2023-10-10', type: TransactionType.EXPENSE, category: 'Marketing', status: 'PENDING', isRecurring: false, hasReminder: false },
  { id: '4', description: 'Design Projeto Alpha', amount: 3500, date: '2023-10-12', type: TransactionType.INCOME, category: 'Serviços', status: 'PENDING', isRecurring: false, hasReminder: false, dueDate: '2023-10-25' },
  { id: '5', description: 'Aluguel Escritório', amount: 1200, date: '2023-10-01', type: TransactionType.EXPENSE, category: 'Operacional', status: 'COMPLETED', isRecurring: true, frequency: 'Mensal', hasReminder: false, bankAccountId: '1', reconciliationStatus: 'PENDING' },
];

const MOCK_CLIENTS: Client[] = [
  { 
    id: '1', 
    name: 'Roberto Silva', 
    company: 'Inova Retail', 
    email: 'roberto@inova.com', 
    phone: '1199999999', 
    document: '12.345.678/0001-90',
    city: 'São Paulo',
    state: 'SP',
    source: 'Indicação',
    website: 'www.inova.com.br',
    status: LeadStatus.NEGOTIATION, 
    priority: ClientPriority.HIGH, 
    estimatedValue: 12000, 
    lastContact: '2023-10-10', 
    notes: 'Interessado no pacote completo de consultoria.',
    isArchived: false
  },
  { 
    id: '2', 
    name: 'Ana Souza', 
    company: 'Marketing 360', 
    email: 'ana@m360.com', 
    phone: '1188888888', 
    city: 'Rio de Janeiro',
    state: 'RJ',
    source: 'LinkedIn',
    status: LeadStatus.NEW, 
    priority: ClientPriority.MEDIUM, 
    estimatedValue: 5000, 
    lastContact: '2023-10-12', 
    notes: '',
    isArchived: false
  },
  { 
    id: '3', 
    name: 'Carlos Mendez', 
    company: 'Logística Rapida', 
    email: 'carlos@log.com', 
    phone: '1177777777', 
    status: LeadStatus.CLOSED_WON, 
    priority: ClientPriority.LOW, 
    estimatedValue: 8500, 
    lastContact: '2023-09-20', 
    notes: 'Cliente antigo, renovação de contrato.',
    isArchived: false
  },
];

const MOCK_ACCOUNTS: BankAccount[] = [
  { id: '1', name: 'Conta Principal', bankName: 'Banco Inter', agency: '0001', accountNumber: '12345-6', initialBalance: 15000 },
];

// Inner App Component that uses the Context
const InnerApp: React.FC = () => {
  const { tenant, setTenantById, isLoading } = useTenant();
  
  // Auth State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  // View State
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Settings State (Layout & Theme)
  const [appSettings, setAppSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('nexus_settings');
    const parsed = saved ? JSON.parse(saved) : {};
    
    return {
      layoutMode: parsed.layoutMode || 'SIDEBAR',
      // themeColor is now managed by TenantContext
      companyProfile: parsed.companyProfile,
      crmStatusIcons: parsed.crmStatusIcons || DEFAULT_CRM_ICONS
    };
  });
  
  // Theme State (Dark/Light)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('nexus_theme');
    return saved === 'dark';
  });

  // Toggle Theme Function
  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  // Apply Dark Mode Effect
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('nexus_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('nexus_theme', 'light');
    }
  }, [isDarkMode]);

  // Data State
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('nexus_transactions');
    return saved ? JSON.parse(saved) : MOCK_TRANSACTIONS;
  });
  
  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem('nexus_clients');
    return saved ? JSON.parse(saved) : MOCK_CLIENTS;
  });

  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>(() => {
    const saved = localStorage.getItem('nexus_bank_accounts');
    return saved ? JSON.parse(saved) : MOCK_ACCOUNTS;
  });

  const [incomeCategories, setIncomeCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem('nexus_income_categories');
    return saved ? JSON.parse(saved) : DEFAULT_INCOME_CATEGORIES;
  });

  const [expenseCategories, setExpenseCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem('nexus_expense_categories');
    return saved ? JSON.parse(saved) : DEFAULT_EXPENSE_CATEGORIES;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('nexus_users');
    return saved ? JSON.parse(saved) : [];
  });

  // Initialization: Create Default Admin if no users
  useEffect(() => {
    if (users.length === 0) {
      const defaultAdmin: User = {
        id: '1',
        tenantId: 'nexus', // Default
        name: 'Master Admin',
        email: 'admin@nexus.com',
        password: '123456', // Default password
        role: UserRole.ADMIN,
        createdAt: new Date().toISOString()
      };
      setUsers([defaultAdmin]);
    }
  }, [users]);

  // Persistence
  useEffect(() => {
    localStorage.setItem('nexus_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('nexus_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('nexus_bank_accounts', JSON.stringify(bankAccounts));
  }, [bankAccounts]);

  useEffect(() => {
    localStorage.setItem('nexus_income_categories', JSON.stringify(incomeCategories));
  }, [incomeCategories]);

  useEffect(() => {
    localStorage.setItem('nexus_expense_categories', JSON.stringify(expenseCategories));
  }, [expenseCategories]);

  useEffect(() => {
    localStorage.setItem('nexus_users', JSON.stringify(users));
  }, [users]);

  // Auth Handlers
  const handleLogin = (email: string, pass: string): boolean => {
    const user = users.find(u => u.email === email && u.password === pass);
    // In a real multi-tenant app, we would also check user.tenantId === tenant.id
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView(View.DASHBOARD);
  };

  // Data Handlers
  const handleAddTransaction = (t: Transaction) => {
    setTransactions(prev => [t, ...prev]);
  };

  const handleUpdateTransaction = (updatedTransaction: Transaction) => {
    setTransactions(prev => prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const handleAddClient = (c: Client) => {
    setClients(prev => [c, ...prev]);
  };

  const handleUpdateClientStatus = (id: string, status: LeadStatus) => {
    setClients(prev => prev.map(c => c.id === id ? { ...c, status } : c));
  };

  const handleUpdateClient = (updatedClient: Client) => {
    setClients(prev => prev.map(c => c.id === updatedClient.id ? updatedClient : c));
  };

  const handleDeleteClient = (id: string) => {
    setClients(prev => prev.filter(c => c.id !== id));
  };

  const handleAddAccount = (a: BankAccount) => {
    setBankAccounts(prev => [...prev, a]);
  };

  const handleUpdateAccount = (updatedAccount: BankAccount) => {
    setBankAccounts(prev => prev.map(a => a.id === updatedAccount.id ? updatedAccount : a));
  };

  const handleDeleteAccount = (id: string) => {
    setBankAccounts(prev => prev.filter(a => a.id !== id));
  };

  // Category Handlers
  const handleAddCategory = (type: TransactionType, category: string) => {
    if (type === TransactionType.INCOME) {
      if (!incomeCategories.includes(category)) {
        setIncomeCategories(prev => [...prev, category]);
      }
    } else {
      if (!expenseCategories.includes(category)) {
        setExpenseCategories(prev => [...prev, category]);
      }
    }
  };

  const handleDeleteCategory = (type: TransactionType, category: string) => {
    if (type === TransactionType.INCOME) {
      setIncomeCategories(prev => prev.filter(c => c !== category));
    } else {
      setExpenseCategories(prev => prev.filter(c => c !== category));
    }
  };

  // User Handlers
  const handleAddUser = (user: User) => {
    setUsers(prev => [...prev, user]);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    if (currentUser?.id === updatedUser.id) {
      setCurrentUser(updatedUser);
    }
  };

  const handleDeleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  // Dynamic Icon
  const TenantIcon = ({ className }: { className?: string }) => {
    const iconName = tenant?.icon;
    if (iconName === 'Zap') return <Zap className={className} />;
    if (iconName === 'Box') return <Box className={className} />;
    if (iconName === 'Leaf') return <Leaf className={className} />;
    return <Rocket className={className} />;
  };

  // Navigation Items
  const renderNavItems = (isMobileOrSidebar: boolean) => {
    const baseClass = isMobileOrSidebar 
      ? "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all" 
      : "flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap text-sm";
    
    const activeClass = isMobileOrSidebar
      ? "bg-slate-800/50 text-white shadow-sm ring-1 ring-white/10" 
      : "bg-white/20 text-white font-medium";
    
    const inactiveClass = isMobileOrSidebar
      ? "text-blue-100 hover:bg-slate-800/30 hover:text-white"
      : "text-blue-100 hover:bg-white/10 hover:text-white";

    const getBtnClass = (view: View) => `${baseClass} ${currentView === view ? activeClass : inactiveClass}`;

    return (
      <>
        <button onClick={() => { setCurrentView(View.DASHBOARD); setIsSidebarOpen(false); }} className={getBtnClass(View.DASHBOARD)}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </button>
        <button onClick={() => { setCurrentView(View.FINANCE); setIsSidebarOpen(false); }} className={getBtnClass(View.FINANCE)}>
          <Receipt size={20} />
          <span>Financeiro</span>
        </button>
        <button onClick={() => { setCurrentView(View.BANKING); setIsSidebarOpen(false); }} className={getBtnClass(View.BANKING)}>
          <Landmark size={20} />
          <span>Bancos</span>
        </button>
        <button onClick={() => { setCurrentView(View.CRM); setIsSidebarOpen(false); }} className={getBtnClass(View.CRM)}>
          <Users size={20} />
          <span>CRM</span>
        </button>
        <button onClick={() => { setCurrentView(View.AI_ADVISOR); setIsSidebarOpen(false); }} className={getBtnClass(View.AI_ADVISOR)}>
          <MessageSquareText size={20} />
          <span>AI Advisor</span>
        </button>
        <button onClick={() => { setCurrentView(View.MARKETING); setIsSidebarOpen(false); }} className={getBtnClass(View.MARKETING)}>
          <Video size={20} />
          <span>Marketing</span>
        </button>

        {currentUser.role === UserRole.ADMIN && (
          <button onClick={() => { setCurrentView(View.USERS); setIsSidebarOpen(false); }} className={getBtnClass(View.USERS)}>
            <Shield size={20} />
            <span>Usuários</span>
          </button>
        )}

        <button onClick={() => { setCurrentView(View.SETTINGS); setIsSidebarOpen(false); }} className={getBtnClass(View.SETTINGS)}>
           <SettingsIcon size={20} />
           <span>Configurações</span>
        </button>
      </>
    );
  };

  // RENDER LOGIN IF NOT AUTHENTICATED
  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  // If we are logged in but tenant is missing (edge case), return to login/selector
  if (!tenant) {
    setCurrentUser(null);
    return <Login onLogin={handleLogin} />;
  }

  const isSidebarLayout = appSettings.layoutMode === 'SIDEBAR';

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300 overflow-hidden text-slate-800 dark:text-slate-100 font-sans">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Layout Container */}
      <div className="flex flex-col flex-1 h-full overflow-hidden">
        
        {/* Topbar Layout Header (Only visible if TOPBAR mode) */}
        {!isSidebarLayout && (
          <header className="bg-primary text-white shadow-md z-30 flex-none transition-colors duration-500">
             <div className="flex items-center justify-between px-6 py-3">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <TenantIcon className="text-white" />
                  </div>
                  <div>
                    <h1 className="text-lg font-bold tracking-tight leading-none">{tenant.name}</h1>
                    <span className="text-[10px] text-blue-200 uppercase tracking-widest opacity-80">Enterprise</span>
                  </div>
                </div>

                {/* Desktop Topbar Navigation */}
                <nav className="hidden lg:flex items-center gap-1 overflow-x-auto">
                  {renderNavItems(false)}
                </nav>

                <div className="flex items-center gap-4">
                  <div className="hidden md:flex items-center gap-3">
                     <div className="text-right leading-tight">
                        <p className="text-sm font-semibold">{currentUser.name}</p>
                        <p className="text-xs text-blue-200">{currentUser.role === UserRole.ADMIN ? 'Administrador' : 'Colaborador'}</p>
                     </div>
                     <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
                       {currentUser.name.substring(0, 2).toUpperCase()}
                     </div>
                  </div>
                  <button onClick={handleLogout} className="p-2 hover:bg-white/10 rounded-full transition-colors" title="Sair">
                    <LogOut size={18} />
                  </button>
                  {/* Mobile Menu Toggle for Topbar Mode */}
                  <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 hover:bg-white/10 rounded-full">
                    <Menu size={24} />
                  </button>
                </div>
             </div>
          </header>
        )}

        <div className="flex flex-1 overflow-hidden">
          
          {/* Sidebar Layout Navigation (Only visible if SIDEBAR mode or Mobile Drawer) */}
          <aside 
            className={`
              fixed inset-y-0 left-0 z-50 w-64 bg-primary text-white transition-transform duration-300 ease-in-out flex flex-col shadow-2xl
              ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
              ${isSidebarLayout ? 'lg:relative lg:translate-x-0 lg:shadow-none' : ''}
            `}
          >
            <div className="p-6 flex items-center gap-3 border-b border-white/10 bg-black/10">
              <div className="bg-white/20 p-2 rounded-lg">
                <TenantIcon className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight leading-tight">{tenant.name}</h1>
                <p className="text-xs text-blue-200 opacity-80">Enterprise</p>
              </div>
            </div>

            <nav className="p-4 space-y-2 flex-1 overflow-y-auto custom-scrollbar">
              {renderNavItems(true)}
            </nav>

            <div className="p-4 border-t border-white/10 bg-black/20">
              <div className="flex items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-white/20 to-white/5 flex items-center justify-center text-white font-bold shrink-0 ring-2 ring-white/10">
                    {currentUser.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="truncate">
                    <p className="text-sm font-medium text-white truncate">{currentUser.name}</p>
                    <p className="text-xs text-blue-200 flex items-center gap-1 opacity-80">
                      {currentUser.role === UserRole.ADMIN ? <Shield size={10} /> : <Users size={10} />}
                      {currentUser.role === UserRole.ADMIN ? 'Administrador' : 'Colaborador'}
                    </p>
                  </div>
                </div>
              </div>
              <button 
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 mt-2 py-2 px-4 rounded-lg bg-white/10 hover:bg-red-500/20 text-xs text-blue-100 hover:text-white transition-all"
              >
                <LogOut size={14} /> Sair do Sistema
              </button>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-900 transition-colors duration-300 relative">
            
            {/* Header for Sidebar Mode (Mobile & Desktop) */}
            {isSidebarLayout && (
              <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-4 flex items-center justify-between sticky top-0 z-20 lg:hidden">
                <div className="flex items-center gap-3">
                  <div className="bg-primary p-1.5 rounded-lg">
                      <TenantIcon className="text-white" />
                  </div>
                  <span className="font-bold text-slate-800 dark:text-white">{tenant.name}</span>
                </div>
                <button onClick={() => setIsSidebarOpen(true)} className="text-slate-600 dark:text-slate-300">
                  <Menu size={24} />
                </button>
              </header>
            )}

            {currentView === View.DASHBOARD && (
              <Dashboard 
                transactions={transactions} 
                clients={clients} 
                isDarkMode={isDarkMode}
                toggleTheme={toggleTheme}
                onNavigate={setCurrentView}
              />
            )}
            {currentView === View.FINANCE && (
              <Finance 
                transactions={transactions} 
                onAddTransaction={handleAddTransaction}
                onUpdateTransaction={handleUpdateTransaction}
                onDeleteTransaction={handleDeleteTransaction}
                incomeCategories={incomeCategories}
                expenseCategories={expenseCategories}
                onAddCategory={handleAddCategory}
                onDeleteCategory={handleDeleteCategory}
                clients={clients}
                bankAccounts={bankAccounts}
              />
            )}
            {currentView === View.BANKING && (
              <Banking 
                transactions={transactions}
                bankAccounts={bankAccounts}
                onAddAccount={handleAddAccount}
                onUpdateAccount={handleUpdateAccount}
                onDeleteAccount={handleDeleteAccount}
                onUpdateTransaction={handleUpdateTransaction}
                onAddTransaction={handleAddTransaction}
              />
            )}
            {currentView === View.CRM && (
              <CRM 
                clients={clients}
                transactions={transactions}
                appSettings={appSettings}
                onAddClient={handleAddClient}
                onUpdateClientStatus={handleUpdateClientStatus}
                onUpdateClient={handleUpdateClient}
                onDeleteClient={handleDeleteClient}
              />
            )}
            {currentView === View.AI_ADVISOR && (
              <AIAdvisor transactions={transactions} clients={clients} />
            )}
            {currentView === View.MARKETING && (
              <Marketing />
            )}
            {currentView === View.USERS && currentUser.role === UserRole.ADMIN && (
              <UserManagement 
                users={users} 
                currentUser={currentUser}
                onAddUser={handleAddUser}
                onUpdateUser={handleUpdateUser}
                onDeleteUser={handleDeleteUser}
              />
            )}
            {currentView === View.SETTINGS && (
              <Settings 
                settings={appSettings}
                onUpdateSettings={setAppSettings}
                isDarkMode={isDarkMode}
                toggleTheme={toggleTheme}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

// Main Entry Point wrapping the context
const App: React.FC = () => {
  return (
    <TenantProvider>
      <InnerApp />
    </TenantProvider>
  );
}

export default App;
