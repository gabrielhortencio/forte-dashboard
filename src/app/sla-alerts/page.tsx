'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Clock, CloudRain } from 'lucide-react';
import { useJobsStore } from '@/lib/stores/jobsStore';

export default function SLAAlertsPage() {
  const { jobs } = useJobsStore();

  // Mock data para demonstração
  const mockAlerts = {
    nearDeadline: [
      {
        id: '1',
        title: 'Instalação Fibra - Centro',
        project: 'Projeto Alpha',
        deadline: '2025-09-08',
        daysLeft: 2,
        priority: 'Alta',
      },
      {
        id: '2',
        title: 'Manutenção Rede - Zona Sul',
        project: 'Projeto Beta',
        deadline: '2025-09-10',
        daysLeft: 4,
        priority: 'Média',
      },
    ],
    blocked: [
      {
        id: '3',
        title: 'Expansão Rede - Norte',
        project: 'Projeto Gamma',
        reason: 'Aguardando liberação da prefeitura',
        blockedSince: '2025-09-01',
      },
    ],
    weatherRisk: [
      {
        id: '4',
        title: 'Instalação Cabo - Residencial',
        project: 'Projeto Delta',
        location: 'Rua das Palmeiras',
        risk: 'Chuva forte prevista para amanhã (80%)',
        severity: 'Alto',
      },
      {
        id: '5',
        title: 'Fusão Fibra - Comercial',
        project: 'Projeto Epsilon',
        location: 'Av. Principal',
        risk: 'Ventos fortes (45 km/h)',
        severity: 'Médio',
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">SLA Alerts</h1>
        <p className="text-gray-600">Monitoramento de prazos, bloqueios e riscos climáticos</p>
      </div>

      {/* Jobs Próximos do Prazo */}
      <Card className="border-yellow-200 bg-yellow-50">
        <CardHeader>
          <CardTitle className="flex items-center text-yellow-800">
            <Clock className="mr-2 h-5 w-5" />
            Jobs Próximos do Prazo ({mockAlerts.nearDeadline.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockAlerts.nearDeadline.map((job) => (
              <div key={job.id} className="bg-white border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{job.title}</h3>
                    <p className="text-sm text-gray-600">{job.project}</p>
                  </div>
                  <div className="text-right">
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      job.priority === 'Alta' ? 'bg-red-100 text-red-800' :
                      job.priority === 'Média' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {job.priority}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    Prazo: {new Date(job.deadline).toLocaleDateString('pt-BR')}
                  </span>
                  <span className={`font-semibold ${
                    job.daysLeft <= 2 ? 'text-red-600' : 'text-yellow-600'
                  }`}>
                    {job.daysLeft} dias restantes
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Jobs Bloqueados */}
      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="flex items-center text-red-800">
            <AlertTriangle className="mr-2 h-5 w-5" />
            Jobs Bloqueados ({mockAlerts.blocked.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockAlerts.blocked.map((job) => (
              <div key={job.id} className="bg-white border rounded-lg p-4">
                <div className="mb-2">
                  <h3 className="font-semibold text-gray-900">{job.title}</h3>
                  <p className="text-sm text-gray-600">{job.project}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-700">
                    <strong>Motivo:</strong> {job.reason}
                  </p>
                  <p className="text-sm text-gray-600">
                    Bloqueado desde: {new Date(job.blockedSince).toLocaleDateString('pt-BR')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Riscos Climáticos */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center text-blue-800">
            <CloudRain className="mr-2 h-5 w-5" />
            Riscos Climáticos ({mockAlerts.weatherRisk.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockAlerts.weatherRisk.map((job) => (
              <div key={job.id} className="bg-white border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{job.title}</h3>
                    <p className="text-sm text-gray-600">{job.project}</p>
                  </div>
                  <div className={`px-2 py-1 rounded text-xs font-medium ${
                    job.severity === 'Alto' ? 'bg-red-100 text-red-800' :
                    job.severity === 'Médio' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    Risco {job.severity}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-700">
                    <strong>Local:</strong> {job.location}
                  </p>
                  <p className="text-sm text-gray-700">
                    <strong>Risco:</strong> {job.risk}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Resumo Geral */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {mockAlerts.nearDeadline.length}
              </div>
              <div className="text-sm text-gray-600">Jobs próximos do prazo</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {mockAlerts.blocked.length}
              </div>
              <div className="text-sm text-gray-600">Jobs bloqueados</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {mockAlerts.weatherRisk.length}
              </div>
              <div className="text-sm text-gray-600">Alertas climáticos</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

