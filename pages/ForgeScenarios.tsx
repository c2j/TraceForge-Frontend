import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { 
  Search, Plus, Play, Edit, MoreVertical, FileText, Filter, Tag, X, 
  ChevronLeft, Clock, Shield, Globe, CheckCircle2, AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const mockScenarios = [
  { id: '1', name: 'Purchase Flow - Guest', project: 'E-Commerce v2.1', tags: ['Smoke', 'P0'], lastRun: '10 mins ago', status: 'PASS', steps: 12 },
  { id: '2', name: 'Purchase Flow - Registered', project: 'E-Commerce v2.1', tags: ['Regression', 'P1'], lastRun: '2 hours ago', status: 'PASS', steps: 15 },
  { id: '3', name: 'Login - Invalid Credentials', project: 'E-Commerce v2.1', tags: ['Negative'], lastRun: '1 day ago', status: 'FAIL', steps: 4 },
  { id: '4', name: 'Admin Dashboard Access', project: 'E-Commerce v2.1', tags: ['Security'], lastRun: 'Never', status: 'IDLE', steps: 8 },
  { id: '5', name: 'Product Search', project: 'E-Commerce v2.0', tags: ['Search', 'Performance'], lastRun: '3 days ago', status: 'PASS', steps: 6 },
];

const ForgeScenarios: React.FC = () => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(null);

  // Compute unique tags from all scenarios
  const allTags = Array.from(new Set(mockScenarios.flatMap(s => s.tags)));

  const filteredScenarios = mockScenarios.filter(scenario => {
    const matchesSearch = scenario.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          scenario.project.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTags = selectedTags.length === 0 || 
                        selectedTags.every(tag => scenario.tags.includes(tag));
                        
    return matchesSearch && matchesTags;
  });

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const selectedScenario = mockScenarios.find(s => s.id === selectedScenarioId);

  // Detail View
  if (selectedScenario) {
    return (
      <div className="p-8 h-full flex flex-col animate-in fade-in slide-in-from-right-4 duration-300">
         {/* Detail Header */}
         <div className="flex items-center gap-4 mb-6">
            <button 
               onClick={() => setSelectedScenarioId(null)}
               className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors"
            >
               <ChevronLeft className="w-6 h-6" />
            </button>
            <div>
               <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                  {selectedScenario.name}
                  <span className={`px-2 py-0.5 rounded text-sm font-bold border ${
                      selectedScenario.status === 'PASS' ? 'border-green-500/30 bg-green-500/10 text-green-400' :
                      selectedScenario.status === 'FAIL' ? 'border-red-500/30 bg-red-500/10 text-red-400' :
                      'border-slate-500/30 bg-slate-500/10 text-slate-400'
                  }`}>
                    {selectedScenario.status}
                  </span>
               </h1>
               <div className="flex items-center gap-4 text-slate-400 text-sm mt-1">
                  <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {selectedScenario.project}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {selectedScenario.lastRun}</span>
               </div>
            </div>
            <div className="ml-auto flex gap-3">
               <Link 
                  to="/editor" 
                  className="flex items-center gap-2 px-4 py-2 bg-surface border border-slate-600 rounded text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
               >
                  <Edit className="w-4 h-4" /> Edit
               </Link>
               <Link 
                  to="/results" 
                  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-blue-600 text-white rounded shadow-lg shadow-blue-900/50 transition-all hover:scale-105 active:scale-95"
               >
                  <Play className="w-4 h-4" /> Run Scenario
               </Link>
            </div>
         </div>

         {/* Detail Content */}
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-hidden">
            {/* Main Column: Steps Preview */}
            <div className="lg:col-span-2 bg-surface border border-slate-700 rounded-lg p-6 flex flex-col">
               <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                 <FileText className="w-5 h-5 text-primary" /> Scenario Steps
               </h3>
               <div className="flex-1 overflow-y-auto pr-2 space-y-3">
                  {/* Mock Steps */}
                  {[...Array(selectedScenario.steps)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-slate-800/50 rounded border border-slate-700/50">
                       <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-xs font-mono text-slate-400">{i + 1}</div>
                       <div className="flex-1">
                          <div className="text-sm text-slate-200 font-medium">
                            {i === 0 ? 'Navigate to Application' : 
                             i === selectedScenario.steps - 1 ? 'Assert Final State' : 
                             `Interaction Step ${i}`}
                          </div>
                          <div className="text-xs text-slate-500 font-mono mt-0.5">
                             {i === 0 ? 'page.goto("/app")' : 'await page.click("button")'}
                          </div>
                       </div>
                       {selectedScenario.status === 'PASS' ? (
                          <CheckCircle2 className="w-4 h-4 text-green-500 opacity-50" />
                       ) : (
                          i === selectedScenario.steps - 2 ? <AlertCircle className="w-4 h-4 text-red-500" /> : <div className="w-4" />
                       )}
                    </div>
                  ))}
               </div>
            </div>

            {/* Sidebar Column: Metadata */}
            <div className="space-y-6">
               <div className="bg-surface border border-slate-700 rounded-lg p-6">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wide mb-4">Properties</h3>
                  <div className="space-y-4">
                     <div>
                        <div className="text-xs text-slate-500 mb-1">Tags</div>
                        <div className="flex flex-wrap gap-2">
                           {selectedScenario.tags.map(tag => (
                              <span key={tag} className="px-2 py-1 bg-blue-500/10 text-blue-400 rounded text-xs border border-blue-500/20">
                                 {tag}
                              </span>
                           ))}
                        </div>
                     </div>
                     <div>
                        <div className="text-xs text-slate-500 mb-1">Author</div>
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                           <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 text-xs">JD</div>
                           Jane Doe
                        </div>
                     </div>
                     <div>
                        <div className="text-xs text-slate-500 mb-1">Protection Level</div>
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                           <Shield className="w-4 h-4 text-slate-500" /> Standard
                        </div>
                     </div>
                  </div>
               </div>

               <div className="bg-surface border border-slate-700 rounded-lg p-6">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wide mb-4">Last Execution</h3>
                  <div className="flex items-center justify-between mb-2">
                     <span className="text-sm text-slate-300">Duration</span>
                     <span className="text-sm font-mono text-white">1m 24s</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                     <span className="text-sm text-slate-300">Environment</span>
                     <span className="text-sm text-white">Chrome 86</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-700">
                     <Link to="/results" className="text-sm text-primary hover:text-white flex items-center justify-center gap-1">
                        View Full Report <ChevronLeft className="w-3 h-3 rotate-180" />
                     </Link>
                  </div>
               </div>
            </div>
         </div>
      </div>
    );
  }

  // List View
  return (
    <div className="p-8 h-full flex flex-col animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
           <h1 className="text-2xl font-bold text-white mb-1">{t('scenarios.title')}</h1>
           <p className="text-slate-400 text-sm">Manage, edit and execute your test suites.</p>
        </div>
        <Link 
          to="/editor" 
          className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded text-sm shadow-lg shadow-blue-900/50 transition-all hover:scale-105 active:scale-95"
        >
          <Plus className="w-4 h-4" /> {t('scenarios.create')}
        </Link>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-4 mb-4">
        <div className="flex justify-between items-center bg-surface p-3 rounded-lg border border-slate-700">
           <div className="flex items-center gap-3 w-full max-w-md">
               <div className="relative flex-1">
                   <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                   <input 
                     type="text" 
                     placeholder={t('scenarios.search')} 
                     className="w-full bg-slate-800 border border-slate-600 rounded pl-9 pr-4 py-1.5 text-sm text-white focus:outline-none focus:border-primary"
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                   />
               </div>
               <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-3 py-1.5 border rounded text-sm transition-colors ${showFilters || selectedTags.length > 0 ? 'bg-primary/20 border-primary text-primary' : 'bg-slate-800 border-slate-600 text-slate-300 hover:text-white'}`}
               >
                  <Filter className="w-4 h-4" /> 
                  Filter
                  {selectedTags.length > 0 && <span className="bg-primary text-white text-[10px] px-1.5 rounded-full">{selectedTags.length}</span>}
               </button>
           </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-surface p-4 rounded-lg border border-slate-700 animate-in slide-in-from-top-2">
            <div className="flex items-start gap-4">
               <div className="flex items-center gap-2 text-sm text-slate-400 mt-1 min-w-[80px]">
                  <Tag className="w-4 h-4" /> Tags:
               </div>
               <div className="flex flex-wrap gap-2 flex-1">
                  {allTags.map(tag => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1 rounded text-xs border transition-all ${
                        selectedTags.includes(tag)
                          ? 'bg-blue-500/20 border-blue-500 text-blue-400'
                          : 'bg-slate-800 border-slate-600 text-slate-400 hover:border-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                  {allTags.length === 0 && <span className="text-slate-500 text-sm italic">No tags available.</span>}
               </div>
               {selectedTags.length > 0 && (
                 <button onClick={() => setSelectedTags([])} className="text-xs text-slate-500 hover:text-white flex items-center gap-1 mt-1">
                    <X className="w-3 h-3" /> Clear
                 </button>
               )}
            </div>
          </div>
        )}
      </div>

      {/* List */}
      <div className="bg-surface border border-slate-700 rounded-lg overflow-hidden flex-1 shadow-lg flex flex-col">
        <div className="overflow-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800 text-xs uppercase font-medium text-slate-500 border-b border-slate-700">
              <tr>
                <th className="px-6 py-4 font-semibold">{t('scenarios.columns.name')}</th>
                <th className="px-6 py-4 font-semibold">{t('scenarios.columns.project')}</th>
                <th className="px-6 py-4 font-semibold">{t('scenarios.columns.tags')}</th>
                <th className="px-6 py-4 font-semibold">{t('scenarios.columns.lastRun')}</th>
                <th className="px-6 py-4 font-semibold">{t('scenarios.columns.status')}</th>
                <th className="px-6 py-4 font-semibold text-right">{t('scenarios.columns.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filteredScenarios.length > 0 ? (
                filteredScenarios.map((scenario) => (
                  <tr key={scenario.id} className="hover:bg-slate-700/30 transition-colors group">
                    <td className="px-6 py-4">
                       <div 
                         onClick={() => setSelectedScenarioId(scenario.id)}
                         className="flex items-center gap-3 group-hover:translate-x-1 transition-transform cursor-pointer"
                       >
                          <div className="p-2 bg-blue-900/20 rounded text-blue-400">
                             <FileText className="w-4 h-4" />
                          </div>
                          <span className="font-medium text-slate-200 group-hover:text-primary transition-colors">{scenario.name}</span>
                       </div>
                    </td>
                    <td className="px-6 py-4 text-slate-400">{scenario.project}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1 flex-wrap">
                        {scenario.tags.map(tag => (
                          <span key={tag} className="px-2 py-0.5 rounded-full bg-slate-700 text-[10px] text-slate-300 border border-slate-600">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-400 text-xs font-mono">{scenario.lastRun}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold border inline-block min-w-[50px] text-center ${
                          scenario.status === 'PASS' ? 'border-green-500/30 bg-green-500/10 text-green-400' :
                          scenario.status === 'FAIL' ? 'border-red-500/30 bg-red-500/10 text-red-400' :
                          'border-slate-500/30 bg-slate-500/10 text-slate-400'
                      }`}>
                        {scenario.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <div className="flex items-center justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                          <Link to="/results" className="p-2 hover:bg-green-500/20 text-slate-400 hover:text-green-400 rounded transition-colors" title={t('scenarios.actions.run')}>
                             <Play className="w-4 h-4" />
                          </Link>
                          <Link to="/editor" className="p-2 hover:bg-blue-500/20 text-slate-400 hover:text-blue-400 rounded transition-colors" title={t('scenarios.actions.edit')}>
                             <Edit className="w-4 h-4" />
                          </Link>
                          <button 
                            className="p-2 hover:bg-slate-700 text-slate-400 hover:text-white rounded transition-colors"
                            onClick={() => alert('More options: Clone, Delete, Export')}
                          >
                             <MoreVertical className="w-4 h-4" />
                          </button>
                       </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                    No scenarios found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ForgeScenarios;