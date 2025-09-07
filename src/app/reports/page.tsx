'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { FileText, Download, Calendar } from 'lucide-react';
import { useJobsStore } from '@/lib/stores/jobsStore';
import { useBoxesStore } from '@/lib/stores/boxesStore';
import { useTeamsStore } from '@/lib/stores/teamsStore';

export default function ReportsPage() {
  const { jobs } = useJobsStore();
  const { boxes } = useBoxesStore();
  const { teams } = useTeamsStore();
  const [reportPeriod, setReportPeriod] = useState('monthly');

  const generatePDFReport = () => {
    // Mock da geração de PDF
    const reportData = {
      period: reportPeriod,
      generatedAt: new Date().toISOString(),
      kpis: {
        activeProjects: 12,
        openJobs: jobs.length,
        plannedMeters: 3200,
        executedMeters: 2450,
        averageSLA: 85,
        weeklyIncidents: 3,
        boxesInstalled: boxes.filter(b => b.status === 'Instalada').length,
        boxesTotal: boxes.length,
      },
      jobs: jobs,
      teams: teams,
      boxes: boxes,
    };

    // Simular download do PDF
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `forte-report-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const reportTypes = [
    {
      id: 'executive',
      title: 'Relatório Executivo',
      description: 'Resumo executivo com KPIs principais e status geral dos projetos',
      icon: FileText,
    },
    {
      id: 'operational',
      title: 'Relatório Operacional',
      description: 'Detalhes operacionais, progresso de jobs e performance das equipes',
      icon: FileText,
    },
    {
      id: 'technical',
      title: 'Relatório Técnico',
      description: 'Informações técnicas detalhadas, checklist e especificações',
      icon: FileText,
    },
    {
      id: 'weather',
      title: 'Relatório Climático',
      description: 'Análise de impacto climático nas operações e previsões',
      icon: FileText,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Relatórios</h1>
        <p className="text-gray-600">Gere relatórios em PDF com dados atuais do sistema</p>
      </div>

      {/* Configurações do Relatório */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="mr-2 h-5 w-5" />
            Configurações do Relatório
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Período
              </label>
              <select 
                className="w-full rounded border px-3 py-2"
                value={reportPeriod}
                onChange={(e) => setReportPeriod(e.target.value)}
              >
                <option value="daily">Diário</option>
                <option value="weekly">Semanal</option>
                <option value="monthly">Mensal</option>
                <option value="quarterly">Trimestral</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Data Inicial
              </label>
              <Input type="date" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Data Final
              </label>
              <Input type="date" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tipos de Relatório */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {reportTypes.map((report) => {
          const Icon = report.icon;
          return (
            <Card key={report.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Icon className="mr-2 h-5 w-5 text-[#F59E0B]" />
                  {report.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{report.description}</p>
                <Button onClick={generatePDFReport} className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Gerar PDF
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Preview dos Dados */}
      <Card>
        <CardHeader>
          <CardTitle>Preview dos Dados Atuais</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h4 className="font-semibold mb-3">KPIs Principais</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Projetos Ativos:</span>
                  <span className="font-medium">12</span>
                </div>
                <div className="flex justify-between">
                  <span>Jobs Abertos:</span>
                  <span className="font-medium">{jobs.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Metros Executados:</span>
                  <span className="font-medium">2,450m / 3,200m</span>
                </div>
                <div className="flex justify-between">
                  <span>SLA Médio:</span>
                  <span className="font-medium">85%</span>
                </div>
                <div className="flex justify-between">
                  <span>Boxes Instaladas:</span>
                  <span className="font-medium">
                    {boxes.filter(b => b.status === 'Instalada').length} / {boxes.length}
                  </span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">Resumo por Categoria</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Total de Jobs:</span>
                  <span className="font-medium">{jobs.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total de Equipes:</span>
                  <span className="font-medium">{teams.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total de Boxes:</span>
                  <span className="font-medium">{boxes.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Incidentes Semanais:</span>
                  <span className="font-medium">3</span>
                </div>
                <div className="flex justify-between">
                  <span>% Conclusão Geral:</span>
                  <span className="font-medium">
                    {boxes.length > 0 ? Math.round((boxes.filter(b => b.status === 'Instalada').length / boxes.length) * 100) : 0}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Histórico de Relatórios */}
      <Card>
        <CardHeader>
          <CardTitle>Histórico de Relatórios</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { date: '2025-09-05', type: 'Executivo', period: 'Mensal' },
              { date: '2025-09-01', type: 'Operacional', period: 'Semanal' },
              { date: '2025-08-30', type: 'Técnico', period: 'Diário' },
            ].map((report, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded">
                <div>
                  <div className="font-medium">Relatório {report.type}</div>
                  <div className="text-sm text-gray-600">
                    {new Date(report.date).toLocaleDateString('pt-BR')} - {report.period}
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

