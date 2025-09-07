'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import WeatherWidget from '@/components/widgets/WeatherWidget';
import ProgressChart from '@/components/charts/ProgressChart';
import KPIChart from '@/components/charts/KPIChart';

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Visão geral das obras de fibra óptica</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Projetos Ativos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 desde ontem</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jobs Abertos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
            <p className="text-xs text-muted-foreground">+5 desde ontem</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Metros Executados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,450m</div>
            <p className="text-xs text-muted-foreground">de 3,200m planejados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SLA Médio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">+2% desde ontem</p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos e Widgets */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Previsto vs Executado</CardTitle>
          </CardHeader>
          <CardContent>
            <ProgressChart type="bar" />
          </CardContent>
        </Card>

        {/* Widget de Clima */}
        <WeatherWidget location="São Paulo, SP" />
      </div>

      {/* Gráficos de KPIs */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Status dos Jobs</CardTitle>
          </CardHeader>
          <CardContent>
            <KPIChart type="jobs-status" />
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm">Em Andamento (45)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm">Concluído (32)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm">Pendente (18)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm">Bloqueado (5)</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tendência SLA (7 dias)</CardTitle>
          </CardHeader>
          <CardContent>
            <KPIChart type="sla-trend" />
          </CardContent>
        </Card>
      </div>

      {/* Painel do Chefe */}
      <Card>
        <CardHeader>
          <CardTitle>Painel do Chefe</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-red-600">Top 5 Jobs Críticos</h4>
              <p className="text-sm text-gray-600">Jobs próximos do prazo ou com riscos</p>
            </div>
            <div>
              <h4 className="font-semibold text-yellow-600">Alertas de Clima 48h</h4>
              <p className="text-sm text-gray-600">Condições climáticas que podem afetar as obras</p>
            </div>
            <div>
              <h4 className="font-semibold text-blue-600">Aprovações Pendentes</h4>
              <p className="text-sm text-gray-600">Itens aguardando aprovação</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

