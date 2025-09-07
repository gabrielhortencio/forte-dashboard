# FORTE - Fibra Óptica Underground

## Descrição do Projeto

FORTE é uma aplicação web completa para acompanhamento de obras de fibra óptica underground, desenvolvida com Next.js, TypeScript, TailwindCSS, shadcn/ui e Zustand. O sistema oferece um dashboard abrangente para gerenciar projetos, equipes, inventário, aprovações e muito mais.

## 🚀 Tecnologias Utilizadas

- **Next.js 14** - Framework React para produção
- **TypeScript** - Tipagem estática para JavaScript
- **TailwindCSS** - Framework CSS utilitário
- **shadcn/ui** - Componentes UI modernos e acessíveis
- **Zustand** - Gerenciamento de estado leve e eficiente
- **Recharts** - Biblioteca de gráficos para React
- **Lucide React** - Ícones modernos e consistentes

## 📋 Funcionalidades Implementadas

### 🏠 Dashboard Principal
- **KPIs em tempo real**: Projetos Ativos, Jobs Abertos, Metros Executados, SLA Médio
- **Gráficos interativos**: Previsto vs Executado, Status dos Jobs, Tendência SLA
- **Widget de Clima**: Condições meteorológicas com previsão de 7 dias
- **Painel do Chefe**: Visão executiva com alertas e aprovações pendentes

### 🔍 Busca Global
- **Busca inteligente** em tempo real
- **Resultados categorizados** por Jobs, Teams, Boxes e Inventory
- **Navegação rápida** para itens encontrados
- **Filtros avançados** por projeto, status e período

### 📊 Gestão de Jobs
- **CRUD completo** para jobs de fibra óptica
- **Página de detalhes** com tabs organizadas:
  - Informações gerais do job
  - Gestão de boxes (adicionar, editar, remover)
  - Checklist de tarefas
  - Informações meteorológicas
  - Histórico de atividades
- **Status automático** baseado na conclusão das boxes
- **Filtros e busca** específicos

### 👥 Gestão de Equipes
- **Cadastro de equipes** com informações completas
- **Gestão de encarregados** e contatos
- **Métricas de produtividade** (jobs/semana, boxes/semana)
- **Interface intuitiva** para adicionar/editar equipes

### 📦 Gestão de Inventário
- **Controle de estoque** de materiais
- **Alertas de estoque baixo** automáticos
- **Categorização** de itens
- **Histórico de movimentações**

### ✅ Sistema de Aprovações
- **Fluxo de aprovações** estruturado
- **Aprovação/rejeição** com notas opcionais
- **Histórico completo** de decisões
- **Interface clara** para tomada de decisões

### 🚨 Alertas SLA
- **Monitoramento de prazos** em tempo real
- **Alertas de bloqueios** e riscos
- **Notificações climáticas** que afetam obras
- **Dashboard de riscos** consolidado

### 📈 Relatórios
- **Geração de relatórios** em PDF
- **Dados consolidados** de projetos e equipes
- **Métricas de performance** detalhadas
- **Exportação** de dados

### 📝 Audit Log
- **Registro completo** de todas as ações
- **Rastreabilidade** de mudanças
- **Filtros por usuário** e período
- **Detalhes de modificações**

### 📡 Live Feed
- **Timeline em tempo real** de atividades
- **Atualizações automáticas** do sistema
- **Notificações** de eventos importantes
- **Histórico de ações** recentes

### ⚙️ Configurações
- **Gestão de usuários** e permissões
- **Configurações do sistema**
- **Personalização** de preferências
- **Controle de acesso** por função

## 🎨 Design e UX

### Interface Moderna
- **Design responsivo** para desktop e mobile
- **Tema consistente** com cores corporativas
- **Navegação intuitiva** com sidebar e topbar
- **Componentes acessíveis** seguindo padrões modernos

### Experiência do Usuário
- **Busca global** com sugestões em tempo real
- **Filtros persistentes** para facilitar o trabalho
- **Feedback visual** para todas as ações
- **Loading states** e tratamento de erros

## 🏗️ Arquitetura do Projeto

```
forte-app/
├── src/
│   ├── app/                    # Páginas do Next.js 14 (App Router)
│   │   ├── page.tsx           # Dashboard principal
│   │   ├── jobs/              # Gestão de jobs
│   │   ├── teams/             # Gestão de equipes
│   │   ├── inventory/         # Gestão de inventário
│   │   ├── approvals/         # Sistema de aprovações
│   │   ├── sla-alerts/        # Alertas SLA
│   │   ├── reports/           # Relatórios
│   │   ├── audit-log/         # Log de auditoria
│   │   ├── live-feed/         # Feed em tempo real
│   │   └── settings/          # Configurações
│   ├── components/            # Componentes reutilizáveis
│   │   ├── ui/               # Componentes base (shadcn/ui)
│   │   ├── layout/           # Componentes de layout
│   │   ├── widgets/          # Widgets especializados
│   │   └── charts/           # Componentes de gráficos
│   ├── lib/                  # Utilitários e configurações
│   │   └── stores/           # Stores do Zustand
│   └── services/             # Serviços e APIs
```

## 🔧 Instalação e Execução

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Passos para Instalação

1. **Clone o repositório**
```bash
git clone <repository-url>
cd forte-app
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o projeto em desenvolvimento**
```bash
npm run dev
```

4. **Acesse a aplicação**
```
http://localhost:3000
```

### Scripts Disponíveis

```bash
npm run dev      # Executa em modo desenvolvimento
npm run build    # Gera build de produção
npm run start    # Executa build de produção
npm run lint     # Executa linting do código
```

## 🗄️ Gerenciamento de Estado

O projeto utiliza **Zustand** para gerenciamento de estado, com stores organizados por domínio:

- `jobsStore` - Gestão de jobs e projetos
- `teamsStore` - Gestão de equipes
- `inventoryStore` - Controle de inventário
- `boxesStore` - Gestão de boxes
- `approvalsStore` - Sistema de aprovações
- `weatherStore` - Dados meteorológicos
- `reportsStore` - Geração de relatórios
- `logsStore` - Logs de auditoria

## 📊 Dados e Simulação

O sistema funciona com **dados simulados** para demonstração, incluindo:

- **Jobs de exemplo** com diferentes status e prioridades
- **Equipes fictícias** com métricas de produtividade
- **Inventário simulado** com alertas de estoque
- **Dados meteorológicos** com previsões
- **Histórico de ações** e aprovações

## 🚀 Próximos Passos

### Integração com Backend
- Conectar com **Supabase** ou API personalizada
- Implementar **autenticação** de usuários
- **Sincronização** de dados em tempo real
- **Backup** e recuperação de dados

### Funcionalidades Avançadas
- **Notificações push** para alertas críticos
- **Mapas interativos** para localização de obras
- **Relatórios avançados** com mais métricas
- **Integração** com sistemas externos

### Melhorias de Performance
- **Otimização** de componentes
- **Lazy loading** de páginas
- **Cache** de dados frequentes
- **PWA** para uso offline

## 🤝 Contribuição

Para contribuir com o projeto:

1. Faça um fork do repositório
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para suporte e dúvidas:
- Abra uma issue no repositório
- Entre em contato com a equipe de desenvolvimento

---

**FORTE** - Transformando o gerenciamento de obras de fibra óptica com tecnologia moderna e interface intuitiva.

