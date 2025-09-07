'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Activity, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  User, 
  Briefcase,
  CloudRain,
  RefreshCw
} from 'lucide-react';

export default function LiveFeedPage() {
  const [isLive, setIsLive] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Mock data para demonstração do feed em tempo real
  const [feedItems, setFeedItems] = useState([
    {
      id: '1',
      timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 min atrás
      type: 'job_created',
      title: 'Novo Job Criado',
      description: 'Job "Instalação Fibra - Zona Norte" foi criado por João Silva',
      icon: Briefcase,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      id: '2',
      timestamp: new Date(Date.now() - 12 * 60 * 1000), // 12 min atrás
      type: 'box_installed',
      title: 'Box Instalada',
      description: 'Box UG450 · 234 · Rua das Acácias foi marcada como instalada',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      id: '3',
      timestamp: new Date(Date.now() - 18 * 60 * 1000), // 18 min atrás
      type: 'approval_pending',
      title: 'Aprovação Pendente',
      description: 'Nova solicitação de alteração de escopo aguardando aprovação',
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      id: '4',
      timestamp: new Date(Date.now() - 25 * 60 * 1000), // 25 min atrás
      type: 'weather_alert',
      title: 'Alerta Climático',
      description: 'Chuva forte prevista para região do Job "Manutenção Rede Sul"',
      icon: CloudRain,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      id: '5',
      timestamp: new Date(Date.now() - 32 * 60 * 1000), // 32 min atrás
      type: 'team_assigned',
      title: 'Equipe Designada',
      description: 'Equipe Alpha foi designada para Job "Expansão Fibra Centro"',
      icon: User,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      id: '6',
      timestamp: new Date(Date.now() - 45 * 60 * 1000), // 45 min atrás
      type: 'sla_warning',
      title: 'Aviso de SLA',
      description: 'Job "Instalação Residencial" próximo do prazo (2 dias restantes)',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
  ]);

  // Simular atualizações em tempo real
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const newItem = {
        id: Date.now().toString(),
        timestamp: new Date(),
        type: 'activity',
        title: 'Atividade do Sistema',
        description: `Atualização automática às ${new Date().toLocaleTimeString('pt-BR')}`,
        icon: Activity,
        color: 'text-gray-600',
        bgColor: 'bg-gray-50',
      };

      setFeedItems(prev => [newItem, ...prev.slice(0, 19)]); // Manter apenas 20 itens
      setLastUpdate(new Date());
    }, 30000); // Atualizar a cada 30 segundos

    return () => clearInterval(interval);
  }, [isLive]);

  const toggleLive = () => {
    setIsLive(!isLive);
  };

  const refreshFeed = () => {
    setLastUpdate(new Date());
    // Simular nova atividade
    const newItem = {
      id: Date.now().toString(),
      timestamp: new Date(),
      type: 'manual_refresh',
      title: 'Feed Atualizado',
      description: 'Feed atualizado manualmente pelo usuário',
      icon: RefreshCw,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
    };
    setFeedItems(prev => [newItem, ...prev]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Live Feed</h1>
          <p className="text-gray-600">Timeline de eventos em tempo real</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
            <span className="text-sm text-gray-600">
              {isLive ? 'Ao Vivo' : 'Pausado'}
            </span>
          </div>
          
          <Button variant="outline" onClick={refreshFeed}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Atualizar
          </Button>
          
          <Button onClick={toggleLive} variant={isLive ? 'destructive' : 'default'}>
            {isLive ? 'Pausar' : 'Iniciar'} Live
          </Button>
        </div>
      </div>

      {/* Status do Feed */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Activity className="h-5 w-5 text-[#F59E0B]" />
              <div>
                <div className="font-semibold">Status do Feed</div>
                <div className="text-sm text-gray-600">
                  Última atualização: {lastUpdate.toLocaleTimeString('pt-BR')}
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-2xl font-bold">{feedItems.length}</div>
              <div className="text-sm text-gray-600">Eventos hoje</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timeline de Eventos */}
      <Card>
        <CardHeader>
          <CardTitle>Timeline de Eventos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {feedItems.map((item, index) => {
              const Icon = item.icon;
              const isRecent = Date.now() - item.timestamp.getTime() < 5 * 60 * 1000; // Últimos 5 minutos
              
              return (
                <div key={item.id} className={`relative flex items-start space-x-4 p-4 rounded-lg transition-all ${
                  isRecent ? 'ring-2 ring-[#F59E0B] ring-opacity-50' : ''
                } ${item.bgColor}`}>
                  {/* Linha da timeline */}
                  {index < feedItems.length - 1 && (
                    <div className="absolute left-6 top-12 w-0.5 h-8 bg-gray-200"></div>
                  )}
                  
                  {/* Ícone */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-white border-2 ${
                    isRecent ? 'border-[#F59E0B]' : 'border-gray-200'
                  }`}>
                    <Icon className={`h-4 w-4 ${item.color}`} />
                  </div>
                  
                  {/* Conteúdo */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <div className="flex items-center space-x-2">
                        {isRecent && (
                          <span className="px-2 py-1 bg-[#F59E0B] text-white text-xs rounded-full">
                            Novo
                          </span>
                        )}
                        <span className="text-sm text-gray-500">
                          {item.timestamp.toLocaleTimeString('pt-BR', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-700 mt-1">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Estatísticas do Feed */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <CheckCircle className="mx-auto h-8 w-8 text-green-600 mb-2" />
              <div className="text-2xl font-bold">
                {feedItems.filter(item => item.type === 'box_installed').length}
              </div>
              <div className="text-sm text-gray-600">Boxes Instaladas</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Briefcase className="mx-auto h-8 w-8 text-blue-600 mb-2" />
              <div className="text-2xl font-bold">
                {feedItems.filter(item => item.type === 'job_created').length}
              </div>
              <div className="text-sm text-gray-600">Jobs Criados</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <Clock className="mx-auto h-8 w-8 text-yellow-600 mb-2" />
              <div className="text-2xl font-bold">
                {feedItems.filter(item => item.type === 'approval_pending').length}
              </div>
              <div className="text-sm text-gray-600">Aprovações Pendentes</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <AlertCircle className="mx-auto h-8 w-8 text-red-600 mb-2" />
              <div className="text-2xl font-bold">
                {feedItems.filter(item => item.type === 'sla_warning' || item.type === 'weather_alert').length}
              </div>
              <div className="text-sm text-gray-600">Alertas</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

