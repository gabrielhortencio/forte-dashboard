'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, User, Calendar, Activity } from 'lucide-react';

export default function AuditLogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterUser, setFilterUser] = useState('');
  const [filterAction, setFilterAction] = useState('');

  // Mock data para demonstração
  const mockLogs = [
    {
      id: '1',
      timestamp: '2025-09-06T14:30:00Z',
      who: 'João Silva',
      what: 'Criou novo job "Instalação Fibra - Centro"',
      meta: { jobId: 'job-123', action: 'create', entity: 'job' },
    },
    {
      id: '2',
      timestamp: '2025-09-06T14:15:00Z',
      who: 'Maria Santos',
      what: 'Marcou box UG300 como instalada',
      meta: { boxId: 'box-456', jobId: 'job-123', action: 'update', entity: 'box' },
    },
    {
      id: '3',
      timestamp: '2025-09-06T13:45:00Z',
      who: 'Pedro Costa',
      what: 'Aprovou solicitação de desbloqueio #789',
      meta: { approvalId: 'approval-789', action: 'approve', entity: 'approval' },
    },
    {
      id: '4',
      timestamp: '2025-09-06T13:30:00Z',
      who: 'Ana Oliveira',
      what: 'Adicionou nova equipe "Equipe Delta"',
      meta: { teamId: 'team-101', action: 'create', entity: 'team' },
    },
    {
      id: '5',
      timestamp: '2025-09-06T12:20:00Z',
      who: 'Carlos Ferreira',
      what: 'Atualizou estoque de cabos de fibra',
      meta: { itemId: 'item-202', action: 'update', entity: 'inventory' },
    },
    {
      id: '6',
      timestamp: '2025-09-06T11:15:00Z',
      who: 'Lucia Mendes',
      what: 'Gerou relatório executivo mensal',
      meta: { reportId: 'report-303', action: 'generate', entity: 'report' },
    },
    {
      id: '7',
      timestamp: '2025-09-06T10:45:00Z',
      who: 'Roberto Lima',
      what: 'Rejeitou alteração de escopo #404',
      meta: { approvalId: 'approval-404', action: 'reject', entity: 'approval' },
    },
    {
      id: '8',
      timestamp: '2025-09-06T10:00:00Z',
      who: 'Sistema',
      what: 'Alerta automático: Job próximo do prazo',
      meta: { jobId: 'job-505', action: 'alert', entity: 'system' },
    },
  ];

  const filteredLogs = mockLogs.filter(log => {
    const matchesSearch = log.what.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.who.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesUser = filterUser === '' || log.who.toLowerCase().includes(filterUser.toLowerCase());
    const matchesAction = filterAction === '' || log.meta.action === filterAction;
    
    return matchesSearch && matchesUser && matchesAction;
  });

  const getActionColor = (action: string) => {
    switch (action) {
      case 'create': return 'bg-green-100 text-green-800';
      case 'update': return 'bg-blue-100 text-blue-800';
      case 'delete': return 'bg-red-100 text-red-800';
      case 'approve': return 'bg-green-100 text-green-800';
      case 'reject': return 'bg-red-100 text-red-800';
      case 'alert': return 'bg-yellow-100 text-yellow-800';
      case 'generate': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getActionLabel = (action: string) => {
    switch (action) {
      case 'create': return 'Criação';
      case 'update': return 'Atualização';
      case 'delete': return 'Exclusão';
      case 'approve': return 'Aprovação';
      case 'reject': return 'Rejeição';
      case 'alert': return 'Alerta';
      case 'generate': return 'Geração';
      default: return action;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Audit Log</h1>
        <p className="text-gray-600">Histórico completo de ações no sistema</p>
      </div>

      {/* Filtros */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Buscar ações ou usuários..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Input
              placeholder="Filtrar por usuário..."
              value={filterUser}
              onChange={(e) => setFilterUser(e.target.value)}
            />
            
            <select 
              className="rounded border px-3 py-2"
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value)}
            >
              <option value="">Todas as Ações</option>
              <option value="create">Criação</option>
              <option value="update">Atualização</option>
              <option value="delete">Exclusão</option>
              <option value="approve">Aprovação</option>
              <option value="reject">Rejeição</option>
              <option value="alert">Alerta</option>
              <option value="generate">Geração</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Activity className="mx-auto h-8 w-8 text-blue-600 mb-2" />
              <div className="text-2xl font-bold">{mockLogs.length}</div>
              <div className="text-sm text-gray-600">Total de Ações</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <User className="mx-auto h-8 w-8 text-green-600 mb-2" />
              <div className="text-2xl font-bold">
                {new Set(mockLogs.map(log => log.who)).size}
              </div>
              <div className="text-sm text-gray-600">Usuários Ativos</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Calendar className="mx-auto h-8 w-8 text-purple-600 mb-2" />
              <div className="text-2xl font-bold">Hoje</div>
              <div className="text-sm text-gray-600">Período</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Activity className="mx-auto h-8 w-8 text-orange-600 mb-2" />
              <div className="text-2xl font-bold">
                {mockLogs.filter(log => log.meta.action === 'create').length}
              </div>
              <div className="text-sm text-gray-600">Criações</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Log de Auditoria */}
      <Card>
        <CardHeader>
          <CardTitle>Histórico de Ações</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredLogs.map((log) => (
              <div key={log.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="font-semibold text-gray-900">{log.who}</span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getActionColor(log.meta.action)}`}>
                        {getActionLabel(log.meta.action)}
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(log.timestamp).toLocaleString('pt-BR')}
                      </span>
                    </div>
                    <p className="text-gray-700">{log.what}</p>
                    
                    {/* Metadata */}
                    <div className="mt-2 text-xs text-gray-500 bg-gray-50 p-2 rounded">
                      <strong>Metadata:</strong> {JSON.stringify(log.meta)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredLogs.length === 0 && (
              <div className="text-center text-gray-500 py-8">
                Nenhuma ação encontrada com os filtros aplicados.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

