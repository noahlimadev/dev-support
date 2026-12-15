export type Locale = 'pt' | 'en'

export const translations = {
  pt: {

    // geral
    switchToEn: 'EN',
    switchToPt: 'PT',

    // login
    loginTitle: 'Bem-vindo de volta',
    loginSubtitle: 'Acesse o painel para gerenciar seus chamados.',
    emailLabel: 'E-mail',
    emailPlaceholder: 'seu@email.com',
    passwordLabel: 'Senha',
    passwordPlaceholder: 'Sua senha',
    submitButton: 'Entrar',
    goToRegister: 'Não tem uma conta? Cadastre-se',

    // register
    registerTitle: 'Crie sua conta',
    registerSubtitle: 'Preencha os dados abaixo para começar',
    nomeLabel: 'Nome completo',
    nomePlaceholder: 'João Silva',
    confirmaSenha: 'Confirmar senha',
    submitCadastro: 'Cadastrar',
    goToLogin: 'Já tem uma conta? Faça login',

    // Home
    Loading: 'Carregando',
    LoggedAs: 'Logado como:',
    TitleTickets: 'Painel de tickets - usuário',
    NewCall: 'Abrir novo chamado',
    TitleProblemPlaceholder: 'Título do Problema',
    DescriptionProblemPlaceholder: 'Descreva o problema..',
    CreateCAll: 'Criar chamado',
    YourCalls: 'Seus chamados',
    LoadingCalls: 'Carregando chamados...',
    NoCallFound: 'Nenhum chamado encontrado',
    MapChamado: 'Chamado',
    ButtonOut: 'Sair da conta',
    waitCooldown: 'Aguarde',
    SendingTicket: 'Enviando',

    // Dashboard
    TitleAdmin: 'Painel de controle - admin',
    optionOpen: 'ABERTO',
    optionProgress: 'EM ANDAMENTO',
    optionClosed: 'FECHADO',
    optionLow:'BAIXO',
    optionMedium:'MÉDIO',
    optionHigh:'ALTO',
    optionUrgent:'URGENTE',
    openCall: 'Aberto por:',

    // Tickets
    statusOpen: 'Aberto',
    statusInProgress: 'Em andamento',
    statusClosed: 'Fechado',

    // Erros
    errorGeneric: 'Algo deu errado. Tente novamente.',
    errorTickets: 'Erro ao buscar chamados',
    errorLoadUser: 'Erro ao carregar usuário',
    errorCreateTicket: 'Erro ao criar chamado',
    errorSearchTickets: 'Erro ao buscar chamado',
    errorUpdateTickets: 'Erro ao atualizar tickets',

    // Captcha
    errorCaptchaRequired:'Por favor, complete a verificação de segurança',

    // Avisos,
    WarningTitle: 'Ambiente de Demonstração',
    WarningAccount: 'Contas criadas na plataforma são removidas automaticamente após 7 dias para manutenção do sistema.',
    WarningProject: 'Esse é um projeto de portfolio de codigo aberto feito por Noah Lima',
    WarningProjectLink:'Codigo aqui',

    WebWarning: 'Site em manuntenção'

  },
  en: {

    //geral
    switchToEn: 'EN',
    switchToPt: 'PT',

    // login
    loginTitle: 'Welcome back!',
    loginSubtitle: 'Access the panel to manage your tickets.',
    emailLabel: 'Email',
    emailPlaceholder: 'you@email.com',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Your password',
    submitButton: 'Sign in',
    goToRegister: 'Doesnt have an account? Sign up',

    // Register
    registerTitle: 'Create you account',
    registerSubtitle: 'Fill in the details below to get started',
    nomeLabel: 'Full name',
    nomePlaceholder: 'John Doe',
    confirmaSenha: 'Confirm your password',
    submitCadastro: 'Sign up',
    goToLogin: 'Already have an account? Login',

    // Home
    Loading: 'Loading',
    LoggedAs: 'Logged as:',
    TitleTickets: 'Tickets panel - User',
    NewCall: 'Open new ticket',
    TitleProblemPlaceholder: 'Problem title',
    DescriptionProblemPlaceholder: 'Write your problem..',
    CreateCAll: 'Create ticket',
    YourCalls: 'Your tickets',
    LoadingCalls: 'Loading tickets...',
    NoCallFound: 'No ticket found',
    MapChamado: 'Ticket',
    ButtonOut: 'Logout',
    waitCooldown: 'Please wait',
    SendingTicket: 'Sending',

    // Dashboard
    TitleAdmin: 'Control Panel - admin',
    optionOpen: 'OPEN',
    optionProgress: 'IN PROGRESS',
    optionClosed: 'CLOSED',
    optionLow:'LOW',
    optionMedium:'MEDIUM',
    optionHigh:'HIGH',
    optionUrgent:'URGENT',
    openCall: 'Open by:',

    // Tickets
    statusOpen: 'Open',
    statusInProgress: 'In progress',
    statusClosed: 'Closed',

    // Erros
    errorGeneric: 'Something went wrong. Try again',
    errorTickets: 'Error to load tickets',
    errorLoadUser: 'Error to load user',
    errorCreateTicket: 'Error to create ticket',
    errorSearchTickets: 'Error to search tickets',
    errorUpdateTickets: 'Error to update tickets',

    // Captcha
    errorCaptchaRequired:'Please, complete the security verification',

    // Avisos,
    WarningTitle: 'Demo Enviroment',
    WarningAccount: 'Accounts created on the platform are automatically removed after 7 days for system maintenance',
    WarningProject: 'This is an open-source portfolio project created by Noah Lima.',
    WarningProjectLink:'Code here',

    WebWarning: 'Website under maintenance'

  },
} as const

export type TranslationKeys = keyof typeof translations.pt
