'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Check, AlertCircle } from 'lucide-react';
import { useJobsStore } from '@/lib/stores/jobsStore';
import { useBoxesStore } from '@/lib/stores/boxesStore';

export default function JobDetailPage() {
  const params = useParams();
  const jobId = params.id as string;
  
  const { jobs, updateJob } = useJobsStore();
  const { boxes, addBox, updateBox } = useBoxesStore();
  
  const [job, setJob] = useState(jobs.find(j => j.id === jobId));
  const [jobBoxes, setJobBoxes] = useState(boxes.filter(b => b.jobId === jobId));
  const [showAddBoxModal, setShowAddBoxModal] = useState(false);
  const [newBox, setNewBox] = useState({
    name: '',
    number: '',
    street: '',
    notes: '',
    status: 'Pendente' as 'Pendente' | 'Instalada',
  });

  const [checklist, setChecklist] = useState([
    { id: 1, name: 'Escavação', completed: false, notes: '' },
    { id: 2, name: 'Dutos', completed: false, notes: '' },
    { id: 3, name: 'Fusão', completed: false, notes: '' },
    { id: 4, name: 'OTDR', completed: false, notes: '' },
  ]);

  useEffect(() => {
    const currentJob = jobs.find(j => j.id === jobId);
    setJob(currentJob);
    setJobBoxes(boxes.filter(b => b.jobId === jobId));
  }, [jobs, boxes, jobId]);

  const handleAddBox = () => {
    const box = {
      id: Date.now().toString(),
      jobId,
      ...newBox,
    };
    addBox(box);
    setShowAddBoxModal(false);
    setNewBox({
      name: '',
      number: '',
      street: '',
      notes: '',
      status: 'Pendente',
    });
  };

  const handleBoxStatusChange = (boxId: string, installed: boolean) => {
    const box = boxes.find(b => b.id === boxId);
    if (box) {
      updateBox({ ...box, status: installed ? 'Instalada' : 'Pendente' });
    }
  };

  const installedBoxes = jobBoxes.filter(b => b.status === 'Instalada').length;
  const totalBoxes = jobBoxes.length;
  const allBoxesInstalled = totalBoxes > 0 && installedBoxes === totalBoxes;

  const handleCompleteJob = () => {
    if (job && allBoxesInstalled) {
      updateJob({ ...job, status: 'Concluído' });
    }
  };

  if (!job) {
    return <div>Job não encontrado</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
          <p className="text-gray-600">Projeto: {job.project} | Equipe: {job.team}</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-sm ${
            job.status === 'Concluído' ? 'bg-green-100 text-green-800' :
            job.status === 'Em Andamento' ? 'bg-blue-100 text-blue-800' :
            'bg-yellow-100 text-yellow-800'
          }`}>
            {job.status}
          </span>
          <span className={`px-3 py-1 rounded-full text-sm ${
            job.priority === 'Alta' ? 'bg-red-100 text-red-800' :
            job.priority === 'Média' ? 'bg-yellow-100 text-yellow-800' :
            'bg-green-100 text-green-800'
          }`}>
            {job.priority}
          </span>
        </div>
      </div>

      <Tabs defaultValue="geral" className="space-y-4">
        <TabsList>
          <TabsTrigger value="geral">Geral</TabsTrigger>
          <TabsTrigger value="boxes">Boxes</TabsTrigger>
          <TabsTrigger value="checklist">Checklist</TabsTrigger>
          <TabsTrigger value="weather">Weather</TabsTrigger>
          <TabsTrigger value="historico">Histórico</TabsTrigger>
        </TabsList>

        <TabsContent value="geral">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Informações do Job</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Título</label>
                  <p className="text-gray-900">{job.title}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Projeto</label>
                  <p className="text-gray-900">{job.project}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Equipe</label>
                  <p className="text-gray-900">{job.team}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Prazo</label>
                  <p className="text-gray-900">{job.deadline}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Progresso das Boxes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Boxes Instaladas</span>
                    <span className="font-bold">{installedBoxes}/{totalBoxes}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-[#F59E0B] h-2 rounded-full" 
                      style={{ width: `${totalBoxes > 0 ? (installedBoxes / totalBoxes) * 100 : 0}%` }}
                    ></div>
                  </div>
                  <div className="text-sm text-gray-600">
                    {totalBoxes > 0 ? Math.round((installedBoxes / totalBoxes) * 100) : 0}% concluído
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="boxes">
          <div className="space-y-6">
            {allBoxesInstalled && (
              <Card className="border-green-200 bg-green-50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Check className="h-5 w-5 text-green-600" />
                      <span className="text-green-800 font-semibold">
                        Todas as caixas foram instaladas
                      </span>
                    </div>
                    <Button onClick={handleCompleteJob} className="bg-green-600 hover:bg-green-700">
                      Marcar Job como Concluído
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Boxes do Job</h3>
              <Button onClick={() => setShowAddBoxModal(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Box
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {jobBoxes.map((box) => (
                <Card key={box.id}>
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="font-semibold">
                          {box.name} · {box.number} · {box.street}
                        </div>
                        <Checkbox
                          checked={box.status === 'Instalada'}
                          onCheckedChange={(checked) => 
                            handleBoxStatusChange(box.id, checked as boolean)
                          }
                        />
                      </div>
                      <div className="text-sm text-gray-600">
                        Status: <span className={`font-medium ${
                          box.status === 'Instalada' ? 'text-green-600' : 'text-yellow-600'
                        }`}>
                          {box.status}
                        </span>
                      </div>
                      {box.notes && (
                        <div className="text-sm text-gray-600">
                          Notas: {box.notes}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="checklist">
          <Card>
            <CardHeader>
              <CardTitle>Checklist de Etapas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {checklist.map((item) => (
                  <div key={item.id} className="flex items-start space-x-3 p-4 border rounded-lg">
                    <Checkbox
                      checked={item.completed}
                      onCheckedChange={(checked) => {
                        setChecklist(prev => prev.map(c => 
                          c.id === item.id ? { ...c, completed: checked as boolean } : c
                        ));
                      }}
                    />
                    <div className="flex-1 space-y-2">
                      <div className="font-medium">{item.name}</div>
                      <Input
                        placeholder="Adicionar notas..."
                        value={item.notes}
                        onChange={(e) => {
                          setChecklist(prev => prev.map(c => 
                            c.id === item.id ? { ...c, notes: e.target.value } : c
                          ));
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weather">
          <Card>
            <CardHeader>
              <CardTitle>Condições Climáticas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold">25°C</div>
                    <div className="text-sm text-gray-600">Ensolarado</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">15 km/h</div>
                    <div className="text-sm text-gray-600">Vento</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">0%</div>
                    <div className="text-sm text-gray-600">Precipitação</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold">Previsão 7 dias</h4>
                  <div className="grid grid-cols-7 gap-2">
                    {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((day, index) => (
                      <div key={day} className="text-center p-2 border rounded">
                        <div className="text-xs text-gray-600">{day}</div>
                        <div className="font-semibold">{25 - index}°</div>
                        <div className="text-xs">☀️</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="historico">
          <Card>
            <CardHeader>
              <CardTitle>Histórico de Mudanças</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <div className="font-semibold">Job criado</div>
                  <div className="text-sm text-gray-600">Hoje às 10:30</div>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <div className="font-semibold">Box UG300 marcada como instalada</div>
                  <div className="text-sm text-gray-600">Hoje às 14:15</div>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <div className="font-semibold">Status alterado para Em Andamento</div>
                  <div className="text-sm text-gray-600">Ontem às 16:45</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modal Add Box */}
      {showAddBoxModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">Adicionar Nova Box</h2>
            <div className="space-y-4">
              <Input
                placeholder="Name (ex: UG300)"
                value={newBox.name}
                onChange={(e) => setNewBox({ ...newBox, name: e.target.value })}
              />
              <Input
                placeholder="Number (ex: 165)"
                value={newBox.number}
                onChange={(e) => setNewBox({ ...newBox, number: e.target.value })}
              />
              <Input
                placeholder="Street (ex: Chapel Street)"
                value={newBox.street}
                onChange={(e) => setNewBox({ ...newBox, street: e.target.value })}
              />
              <Input
                placeholder="Notas (opcional)"
                value={newBox.notes}
                onChange={(e) => setNewBox({ ...newBox, notes: e.target.value })}
              />
            </div>
            <div className="flex justify-end space-x-2 mt-6">
              <Button variant="outline" onClick={() => setShowAddBoxModal(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAddBox}>
                Adicionar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

