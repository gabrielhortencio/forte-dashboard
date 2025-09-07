'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Check, X, Clock } from 'lucide-react';
import { useApprovalsStore } from '@/lib/stores/approvalsStore';

export default function ApprovalsPage() {
  const { approvals, updateApproval } = useApprovalsStore();
  const [notes, setNotes] = useState<Record<string, string>>({});

  // Mock data para demonstração
  const mockApprovals = [
    {
      id: '1',
      type: 'Bloqueio',
      description: 'Solicitação de desbloqueio para área residencial - Rua das Flores, 123',
      status: 'Pending' as const,
    },
    {
      id: '2',
      type: 'Escopo',
      description: 'Alteração de escopo - Adicionar 50m de cabo adicional no Job #456',
      status: 'Pending' as const,
    },
    {
      id: '3',
      type: 'Daily Report',
      description: 'Relatório diário da equipe Alpha - 06/09/2025',
      status: 'Pending' as const,
    },
  ];

  const handleApprove = (id: string) => {
    const approval = mockApprovals.find(a => a.id === id);
    if (approval) {
      updateApproval({
        ...approval,
        status: 'Approved',
        notes: notes[id] || '',
      });
    }
  };

  const handleReject = (id: string) => {
    const approval = mockApprovals.find(a => a.id === id);
    if (approval) {
      updateApproval({
        ...approval,
        status: 'Rejected',
        notes: notes[id] || '',
      });
    }
  };

  const pendingApprovals = mockApprovals.filter(a => a.status === 'Pending');
  const processedApprovals = approvals.filter(a => a.status !== 'Pending');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Aprovações</h1>
        <p className="text-gray-600">Gerencie aprovações pendentes e histórico</p>
      </div>

      {/* Aprovações Pendentes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Clock className="mr-2 h-5 w-5 text-yellow-600" />
            Aprovações Pendentes ({pendingApprovals.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pendingApprovals.map((approval) => (
              <div key={approval.id} className="border rounded-lg p-4">
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-900">{approval.type}</span>
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">
                        Pendente
                      </span>
                    </div>
                    <p className="text-gray-700">{approval.description}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Notas (opcional)
                    </label>
                    <Input
                      placeholder="Adicione suas observações..."
                      value={notes[approval.id] || ''}
                      onChange={(e) => setNotes(prev => ({
                        ...prev,
                        [approval.id]: e.target.value
                      }))}
                    />
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button 
                      onClick={() => handleApprove(approval.id)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Check className="mr-2 h-4 w-4" />
                      Aprovar
                    </Button>
                    <Button 
                      onClick={() => handleReject(approval.id)}
                      variant="destructive"
                    >
                      <X className="mr-2 h-4 w-4" />
                      Rejeitar
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            
            {pendingApprovals.length === 0 && (
              <div className="text-center text-gray-500 py-8">
                Nenhuma aprovação pendente no momento.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Histórico de Aprovações */}
      <Card>
        <CardHeader>
          <CardTitle>Histórico de Aprovações</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {processedApprovals.map((approval) => (
              <div key={approval.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">{approval.type}</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    approval.status === 'Approved' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {approval.status === 'Approved' ? 'Aprovado' : 'Rejeitado'}
                  </span>
                </div>
                <p className="text-gray-700 mb-2">{approval.description}</p>
                {approval.notes && (
                  <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                    <strong>Notas:</strong> {approval.notes}
                  </div>
                )}
              </div>
            ))}
            
            {processedApprovals.length === 0 && (
              <div className="text-center text-gray-500 py-8">
                Nenhuma aprovação processada ainda.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

