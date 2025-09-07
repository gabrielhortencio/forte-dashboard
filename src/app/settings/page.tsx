'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Settings, Users, Shield, Bell, Palette } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Configurações</h1>
        <p className="text-gray-600">Gerencie papéis, permissões e configurações do sistema</p>
      </div>

      {/* Papéis e Permissões */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="mr-2 h-5 w-5" />
            Papéis e Permissões
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Lista de Papéis */}
            <div>
              <h3 className="font-semibold mb-4">Papéis do Sistema</h3>
              <div className="space-y-3">
                {[
                  {
                    name: 'Administrador',
                    description: 'Acesso completo ao sistema',
                    users: 2,
                    permissions: ['Criar', 'Editar', 'Excluir', 'Aprovar', 'Relatórios'],
                  },
                  {
                    name: 'Gerente',
                    description: 'Gerenciamento de projetos e equipes',
                    users: 5,
                    permissions: ['Criar', 'Editar', 'Aprovar', 'Relatórios'],
                  },
                  {
                    name: 'Supervisor',
                    description: 'Supervisão de jobs e equipes',
                    users: 8,
                    permissions: ['Criar', 'Editar', 'Visualizar'],
                  },
                  {
                    name: 'Técnico',
                    description: 'Execução de jobs e atualização de status',
                    users: 15,
                    permissions: ['Editar Status', 'Visualizar'],
                  },
                ].map((role, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-semibold">{role.name}</h4>
                        <p className="text-sm text-gray-600">{role.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{role.users} usuários</div>
                        <Button variant="outline" size="sm" className="mt-1">
                          Editar
                        </Button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {role.permissions.map((permission, pIndex) => (
                        <span key={pIndex} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                          {permission}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Gerenciamento de Usuários */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="mr-2 h-5 w-5" />
            Gerenciamento de Usuários
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">Usuários Ativos</h3>
              <Button>Adicionar Usuário</Button>
            </div>
            
            <div className="space-y-3">
              {[
                { name: 'João Silva', email: 'joao@forte.com', role: 'Administrador', status: 'Ativo' },
                { name: 'Maria Santos', email: 'maria@forte.com', role: 'Gerente', status: 'Ativo' },
                { name: 'Pedro Costa', email: 'pedro@forte.com', role: 'Supervisor', status: 'Ativo' },
                { name: 'Ana Oliveira', email: 'ana@forte.com', role: 'Técnico', status: 'Inativo' },
              ].map((user, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <div className="font-medium">{user.name}</div>
                    <div className="text-sm text-gray-600">{user.email}</div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm">{user.role}</span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      user.status === 'Ativo' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {user.status}
                    </span>
                    <Button variant="outline" size="sm">
                      Editar
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configurações de Notificação */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Bell className="mr-2 h-5 w-5" />
            Configurações de Notificação
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { label: 'Alertas de SLA', description: 'Notificar quando jobs estão próximos do prazo', enabled: true },
              { label: 'Aprovações Pendentes', description: 'Notificar sobre novas solicitações de aprovação', enabled: true },
              { label: 'Alertas Climáticos', description: 'Notificar sobre condições climáticas adversas', enabled: true },
              { label: 'Relatórios Automáticos', description: 'Enviar relatórios por email automaticamente', enabled: false },
              { label: 'Atualizações do Sistema', description: 'Notificar sobre atualizações e manutenções', enabled: true },
            ].map((setting, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded">
                <div>
                  <div className="font-medium">{setting.label}</div>
                  <div className="text-sm text-gray-600">{setting.description}</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked={setting.enabled} />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#F59E0B]"></div>
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Configurações Gerais */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Settings className="mr-2 h-5 w-5" />
            Configurações Gerais
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome da Empresa
                </label>
                <Input defaultValue="FORTE - Fibra Óptica Underground" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fuso Horário
                </label>
                <select className="w-full rounded border px-3 py-2">
                  <option>America/Sao_Paulo (UTC-3)</option>
                  <option>America/New_York (UTC-5)</option>
                  <option>Europe/London (UTC+0)</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Idioma Padrão
                </label>
                <select className="w-full rounded border px-3 py-2">
                  <option>Português (Brasil)</option>
                  <option>English (US)</option>
                  <option>Español</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Formato de Data
                </label>
                <select className="w-full rounded border px-3 py-2">
                  <option>DD/MM/YYYY</option>
                  <option>MM/DD/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
            </div>
            
            <div className="flex justify-end space-x-2">
              <Button variant="outline">Cancelar</Button>
              <Button>Salvar Configurações</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tema e Aparência */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Palette className="mr-2 h-5 w-5" />
            Tema e Aparência
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tema
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input type="radio" name="theme" value="light" defaultChecked className="mr-2" />
                  Claro
                </label>
                <label className="flex items-center">
                  <input type="radio" name="theme" value="dark" className="mr-2" />
                  Escuro
                </label>
                <label className="flex items-center">
                  <input type="radio" name="theme" value="auto" className="mr-2" />
                  Automático
                </label>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cor Primária
              </label>
              <div className="flex space-x-2">
                <div className="w-8 h-8 bg-[#F59E0B] rounded border-2 border-gray-300 cursor-pointer"></div>
                <div className="w-8 h-8 bg-blue-500 rounded border cursor-pointer"></div>
                <div className="w-8 h-8 bg-green-500 rounded border cursor-pointer"></div>
                <div className="w-8 h-8 bg-purple-500 rounded border cursor-pointer"></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

