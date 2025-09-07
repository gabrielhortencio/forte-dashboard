'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, ExternalLink } from 'lucide-react';
import { useBoxesStore } from '@/lib/stores/boxesStore';
import { useJobsStore } from '@/lib/stores/jobsStore';

export default function BoxesPage() {
  const { boxes } = useBoxesStore();
  const { jobs } = useJobsStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBoxes = boxes.filter(box =>
    box.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    box.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    box.street.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getJobTitle = (jobId: string) => {
    const job = jobs.find(j => j.id === jobId);
    return job ? job.title : 'Job não encontrado';
  };

  // Agrupar boxes por job
  const boxesByJob = filteredBoxes.reduce((acc, box) => {
    const jobId = box.jobId;
    if (!acc[jobId]) {
      acc[jobId] = [];
    }
    acc[jobId].push(box);
    return acc;
  }, {} as Record<string, typeof boxes>);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Boxes</h1>
        <p className="text-gray-600">Visão geral de todas as boxes agrupadas por Job</p>
      </div>

      {/* Busca */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Buscar boxes por name, number ou street..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Boxes agrupadas por Job */}
      <div className="space-y-6">
        {Object.entries(boxesByJob).map(([jobId, jobBoxes]) => (
          <Card key={jobId}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{getJobTitle(jobId)}</span>
                <Link 
                  href={`/jobs/${jobId}`}
                  className="flex items-center text-sm text-blue-600 hover:text-blue-800"
                >
                  Ver Job <ExternalLink className="ml-1 h-4 w-4" />
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {jobBoxes.map((box) => (
                  <div key={box.id} className="border rounded-lg p-4">
                    <div className="space-y-2">
                      <div className="font-semibold text-gray-900">
                        Name: {box.name} · Number: {box.number} · Street: {box.street}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          box.status === 'Instalada' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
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
                  </div>
                ))}
              </div>
              
              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Total de Boxes: {jobBoxes.length}</span>
                  <span>
                    Instaladas: {jobBoxes.filter(b => b.status === 'Instalada').length} / {jobBoxes.length}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {Object.keys(boxesByJob).length === 0 && (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center text-gray-500">
                {searchTerm ? 'Nenhuma box encontrada com os critérios de busca.' : 'Nenhuma box cadastrada ainda.'}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

