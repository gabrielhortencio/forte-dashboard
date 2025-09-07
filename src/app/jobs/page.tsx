'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Plus, Search, Edit, Copy, Trash2 } from 'lucide-react';
import { useJobsStore } from '@/lib/stores/jobsStore';

export default function JobsPage() {
  const { jobs, addJob, updateJob, deleteJob } = useJobsStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newJob, setNewJob] = useState({
    title: '',
    project: '',
    team: '',
    status: 'Em Andamento',
    priority: 'Média',
    boxesInstalled: 0,
    boxesTotal: 0,
    deadline: '',
  });

  const handleAddJob = () => {
    const job = {
      id: Date.now().toString(),
      ...newJob,
    };
    addJob(job);
    setShowAddModal(false);
    setNewJob({
      title: '',
      project: '',
      team: '',
      status: 'Em Andamento',
      priority: 'Média',
      boxesInstalled: 0,
      boxesTotal: 0,
      deadline: '',
    });
  };

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.team.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Jobs</h1>
          <p className="text-gray-600">Gerencie os trabalhos de fibra óptica</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Job
        </Button>
      </div>

      {/* Filtros e Busca */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Buscar jobs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select className="rounded border px-3 py-2">
              <option>Todos os Status</option>
              <option>Em Andamento</option>
              <option>Concluído</option>
              <option>Pendente</option>
            </select>
            <select className="rounded border px-3 py-2">
              <option>Todas as Prioridades</option>
              <option>Alta</option>
              <option>Média</option>
              <option>Baixa</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Tabela de Jobs */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Jobs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Título</th>
                  <th className="text-left py-2">Projeto</th>
                  <th className="text-left py-2">Equipe</th>
                  <th className="text-left py-2">Status</th>
                  <th className="text-left py-2">Prioridade</th>
                  <th className="text-left py-2">Boxes</th>
                  <th className="text-left py-2">Prazo</th>
                  <th className="text-left py-2">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.map((job) => (
                  <tr key={job.id} className="border-b">
                    <td className="py-2">{job.title}</td>
                    <td className="py-2">{job.project}</td>
                    <td className="py-2">{job.team}</td>
                    <td className="py-2">
                      <span className={`px-2 py-1 rounded text-xs ${
                        job.status === 'Concluído' ? 'bg-green-100 text-green-800' :
                        job.status === 'Em Andamento' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {job.status}
                      </span>
                    </td>
                    <td className="py-2">
                      <span className={`px-2 py-1 rounded text-xs ${
                        job.priority === 'Alta' ? 'bg-red-100 text-red-800' :
                        job.priority === 'Média' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {job.priority}
                      </span>
                    </td>
                    <td className="py-2">{job.boxesInstalled}/{job.boxesTotal}</td>
                    <td className="py-2">{job.deadline}</td>
                    <td className="py-2">
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => deleteJob(job.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Modal Add Job */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">Adicionar Novo Job</h2>
            <div className="space-y-4">
              <Input
                placeholder="Título do Job"
                value={newJob.title}
                onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
              />
              <Input
                placeholder="Projeto"
                value={newJob.project}
                onChange={(e) => setNewJob({ ...newJob, project: e.target.value })}
              />
              <Input
                placeholder="Equipe"
                value={newJob.team}
                onChange={(e) => setNewJob({ ...newJob, team: e.target.value })}
              />
              <Input
                type="date"
                placeholder="Prazo"
                value={newJob.deadline}
                onChange={(e) => setNewJob({ ...newJob, deadline: e.target.value })}
              />
              <Input
                type="number"
                placeholder="Total de Boxes"
                value={newJob.boxesTotal}
                onChange={(e) => setNewJob({ ...newJob, boxesTotal: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div className="flex justify-end space-x-2 mt-6">
              <Button variant="outline" onClick={() => setShowAddModal(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAddJob}>
                Adicionar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

