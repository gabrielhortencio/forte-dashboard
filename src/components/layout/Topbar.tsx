'use client';

import { useState } from 'react';
import { Search, Bell, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useJobsStore } from '@/lib/stores/jobsStore';
import { useTeamsStore } from '@/lib/stores/teamsStore';
import { useBoxesStore } from '@/lib/stores/boxesStore';
import { useInventoryStore } from '@/lib/stores/inventoryStore';

export function Topbar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [projectFilter, setProjectFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  const { jobs } = useJobsStore();
  const { teams } = useTeamsStore();
  const { boxes } = useBoxesStore();
  const { items } = useInventoryStore();

  // Busca global
  const searchResults = searchTerm.length >= 2 ? {
    jobs: jobs.filter(job => 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.team.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 3),
    teams: teams.filter(team => 
      team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      team.foreman.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 2),
    boxes: boxes.filter(box => 
      box.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      box.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      box.street.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 3),
    inventory: items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 2),
  } : { jobs: [], teams: [], boxes: [], inventory: [] };

  const hasResults = searchResults.jobs.length > 0 || 
                    searchResults.teams.length > 0 || 
                    searchResults.boxes.length > 0 || 
                    searchResults.inventory.length > 0;

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div className="flex items-center space-x-4">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Busca global..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowSearchResults(e.target.value.length >= 2);
            }}
            onFocus={() => setShowSearchResults(searchTerm.length >= 2)}
            onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
            className="pl-10"
          />
          
          {/* Resultados da Busca */}
          {showSearchResults && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
              {hasResults ? (
                <div className="p-2">
                  {/* Jobs */}
                  {searchResults.jobs.length > 0 && (
                    <div className="mb-3">
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-2 py-1">
                        Jobs ({searchResults.jobs.length})
                      </div>
                      {searchResults.jobs.map((job) => (
                        <a
                          key={job.id}
                          href={`/jobs/${job.id}`}
                          className="block px-2 py-2 hover:bg-gray-50 rounded"
                        >
                          <div className="font-medium text-sm">{job.title}</div>
                          <div className="text-xs text-gray-600">{job.project} • {job.team}</div>
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Teams */}
                  {searchResults.teams.length > 0 && (
                    <div className="mb-3">
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-2 py-1">
                        Teams ({searchResults.teams.length})
                      </div>
                      {searchResults.teams.map((team) => (
                        <a
                          key={team.id}
                          href="/teams"
                          className="block px-2 py-2 hover:bg-gray-50 rounded"
                        >
                          <div className="font-medium text-sm">{team.name}</div>
                          <div className="text-xs text-gray-600">Líder: {team.foreman}</div>
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Boxes */}
                  {searchResults.boxes.length > 0 && (
                    <div className="mb-3">
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-2 py-1">
                        Boxes ({searchResults.boxes.length})
                      </div>
                      {searchResults.boxes.map((box) => (
                        <a
                          key={box.id}
                          href="/boxes"
                          className="block px-2 py-2 hover:bg-gray-50 rounded"
                        >
                          <div className="font-medium text-sm">{box.name} · {box.number} · {box.street}</div>
                          <div className="text-xs text-gray-600">Status: {box.status}</div>
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Inventory */}
                  {searchResults.inventory.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide px-2 py-1">
                        Inventory ({searchResults.inventory.length})
                      </div>
                      {searchResults.inventory.map((item) => (
                        <a
                          key={item.id}
                          href="/inventory"
                          className="block px-2 py-2 hover:bg-gray-50 rounded"
                        >
                          <div className="font-medium text-sm">{item.name}</div>
                          <div className="text-xs text-gray-600">{item.category} • Estoque: {item.stock}</div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-4 text-center text-gray-500 text-sm">
                  Nenhum resultado encontrado para &quot;{searchTerm}&quot;
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <select 
            className="rounded border px-3 py-1 text-sm"
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
          >
            <option value="">Todos os Projetos</option>
            <option value="Projeto A">Projeto A</option>
            <option value="Projeto B">Projeto B</option>
          </select>
          
          <select 
            className="rounded border px-3 py-1 text-sm"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">Todos os Status</option>
            <option value="Em Andamento">Em Andamento</option>
            <option value="Concluído">Concluído</option>
            <option value="Pendente">Pendente</option>
          </select>
          
          <select 
            className="rounded border px-3 py-1 text-sm"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          >
            <option value="">Último Mês</option>
            <option value="week">Última Semana</option>
            <option value="today">Hoje</option>
          </select>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>
        
        <Button variant="ghost" size="icon">
          <User className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}

