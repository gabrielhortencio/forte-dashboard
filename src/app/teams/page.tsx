'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { useTeamsStore } from '@/lib/stores/teamsStore';

export default function TeamsPage() {
  const { teams, addTeam, deleteTeam } = useTeamsStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTeam, setNewTeam] = useState({
    name: '',
    foreman: '',
    phone: '',
    jobsWeekly: 0,
    boxesWeekly: 0,
  });

  const handleAddTeam = () => {
    const team = {
      id: Date.now().toString(),
      ...newTeam,
    };
    addTeam(team);
    setShowAddModal(false);
    setNewTeam({
      name: '',
      foreman: '',
      phone: '',
      jobsWeekly: 0,
      boxesWeekly: 0,
    });
  };

  const filteredTeams = teams.filter(team =>
    team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    team.foreman.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Equipes</h1>
          <p className="text-gray-600">Gerencie as equipes de trabalho</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Team
        </Button>
      </div>

      {/* Busca */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Buscar equipes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Lista de Equipes */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredTeams.map((team) => (
          <Card key={team.id}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {team.name}
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => deleteTeam(team.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p><strong>Encarregado:</strong> {team.foreman}</p>
                <p><strong>Telefone:</strong> {team.phone}</p>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{team.jobsWeekly}</div>
                    <div className="text-xs text-gray-500">Jobs/Semana</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{team.boxesWeekly}</div>
                    <div className="text-xs text-gray-500">Boxes/Semana</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modal Add Team */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">Adicionar Nova Equipe</h2>
            <div className="space-y-4">
              <Input
                placeholder="Nome da Equipe"
                value={newTeam.name}
                onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
              />
              <Input
                placeholder="Encarregado"
                value={newTeam.foreman}
                onChange={(e) => setNewTeam({ ...newTeam, foreman: e.target.value })}
              />
              <Input
                placeholder="Telefone"
                value={newTeam.phone}
                onChange={(e) => setNewTeam({ ...newTeam, phone: e.target.value })}
              />
              <Input
                type="number"
                placeholder="Jobs por Semana"
                value={newTeam.jobsWeekly}
                onChange={(e) => setNewTeam({ ...newTeam, jobsWeekly: parseInt(e.target.value) || 0 })}
              />
              <Input
                type="number"
                placeholder="Boxes por Semana"
                value={newTeam.boxesWeekly}
                onChange={(e) => setNewTeam({ ...newTeam, boxesWeekly: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div className="flex justify-end space-x-2 mt-6">
              <Button variant="outline" onClick={() => setShowAddModal(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAddTeam}>
                Adicionar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

