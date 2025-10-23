import React, { useState, useMemo } from 'react';
import type { CensorResult, Change } from '../types';
import { DownloadIcon, HomeIcon } from '../constants/icons';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Header from '../components/Header';

interface ResultsViewProps {
  result: CensorResult;
  onGoHome: () => void;
}

const DiffViewer: React.FC<{ original: string, censored: string }> = ({ original, censored }) => {
    const originalLines = original.split('\n');
    const censoredLines = censored.split('\n');
    const maxLines = Math.max(originalLines.length, censoredLines.length);

    const lines = Array.from({ length: maxLines }).map((_, i) => {
        const oLine = originalLines[i] || '';
        const cLine = censoredLines[i] || '';
        const isDifferent = oLine !== cLine;
        return {
            original: oLine,
            censored: cLine,
            isDifferent,
        };
    });

    return (
        <div className="font-mono text-sm bg-gray-900 p-4 rounded-md border border-gray-700 overflow-x-auto">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <h4 className="font-bold text-gray-400 border-b border-gray-700 pb-2 mb-2">Original</h4>
                    {lines.map((line, i) => (
                        <div key={i} className={`whitespace-pre-wrap ${line.isDifferent ? 'bg-red-900 bg-opacity-30' : ''}`}>
                            <span className="text-gray-500 select-none mr-4">{i + 1}</span>
                            <span>{line.original}</span>
                        </div>
                    ))}
                </div>
                <div>
                    <h4 className="font-bold text-gray-400 border-b border-gray-700 pb-2 mb-2">Censurado</h4>
                    {lines.map((line, i) => (
                        <div key={i} className={`whitespace-pre-wrap ${line.isDifferent ? 'bg-green-900 bg-opacity-30' : ''}`}>
                             <span className="text-gray-500 select-none mr-4">{i + 1}</span>
                            <span>{line.censored}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const ResultsView: React.FC<ResultsViewProps> = ({ result, onGoHome }) => {
  const [activeTab, setActiveTab] = useState('stats');
  const [editableText, setEditableText] = useState(result.censoredText);

  const downloadFile = () => {
    const blob = new Blob([editableText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `censored_${result.fileName}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: 'stats', label: 'Estadísticas' },
    { id: 'comparator', label: 'Comparador' },
    { id: 'changelog', label: 'Registro de Cambios' },
    { id: 'editor', label: 'Editor Interactivo' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <Header title="Resultados del Análisis" subtitle={`Archivo: ${result.fileName}`} />
      
      <div className="flex justify-center space-x-4 mb-8">
        <Button onClick={onGoHome} variant="secondary"><HomeIcon /> Volver al Inicio</Button>
        <Button onClick={downloadFile} variant="primary"><DownloadIcon /> Descargar Resultado</Button>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-2">
        <div className="border-b border-gray-700">
          <nav className="-mb-px flex space-x-4" aria-label="Tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${
                  activeTab === tab.id
                    ? 'border-cyan-500 text-cyan-400'
                    : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'stats' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <Card title="Puntuaciones" className="md:col-span-1">
                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-gray-400">Nivel de "peligro" original</p>
                            <p className="text-3xl font-bold text-red-500">{result.stats.profanityScore} / 100</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Legibilidad post-censura</p>
                            <p className="text-3xl font-bold text-green-500">{result.stats.readabilityScore} / 100</p>
                        </div>
                    </div>
                </Card>
                 <Card title="Resumen" className="md:col-span-2">
                     <div className="grid grid-cols-2 gap-4">
                        <p><strong>Total de Palabras:</strong> {result.stats.totalWords}</p>
                        <p><strong>Palabras Censuradas:</strong> <span className="text-yellow-400 font-bold">{result.stats.censoredWords}</span></p>
                        <p><strong>Nivel de Censura:</strong> <span className="capitalize">{result.settings.level.replace('_', ' ')}</span></p>
                        <p><strong>Estilo de Censura:</strong> <span className="capitalize">{result.settings.style.replace('_', ' ')}</span></p>
                     </div>
                </Card>
                <Card title="Censura por Categoría" className="md:col-span-3">
                     <div className="flex justify-around items-end pt-4 h-32">
                        {/* Fix: Explicitly type `count` as a number to resolve type inference issue with Object.entries */}
                        {Object.entries(result.stats.categoryCounts).map(([category, count]: [string, number]) => (
                           count > 0 && <div key={category} className="text-center">
                                <div className="bg-cyan-600 hover:bg-cyan-500 transition-all mx-auto" style={{ height: `${(count / result.stats.censoredWords) * 100}%`, width: '40px' }}></div>
                                <p className="text-xs mt-1">{category}: {count}</p>
                           </div>
                        ))}
                    </div>
                </Card>
            </div>
          )}
          {activeTab === 'comparator' && <DiffViewer original={result.originalText} censored={result.censoredText} />}
          {activeTab === 'changelog' && (
             <div className="max-h-96 overflow-y-auto">
                 <table className="min-w-full divide-y divide-gray-700">
                    <thead className="bg-gray-800 sticky top-0">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Línea</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Original</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Censurado</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Nivel</th>
                        </tr>
                    </thead>
                    <tbody className="bg-gray-800 divide-y divide-gray-700">
                        {result.changes.map((change: Change) => (
                            <tr key={change.id} className="hover:bg-gray-700">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{change.lineNumber}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-red-400 font-mono">{change.original}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-400 font-mono">{change.censored}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{change.wordData.level}</td>
                            </tr>
                        ))}
                    </tbody>
                 </table>
             </div>
          )}
          {activeTab === 'editor' && (
            <div>
                 <p className="text-sm text-gray-400 mb-2">Edita el texto censurado directamente. Los cambios se guardarán para la descarga.</p>
                <textarea
                    value={editableText}
                    onChange={(e) => setEditableText(e.target.value)}
                    className="w-full h-96 bg-gray-900 p-4 rounded-md border border-gray-700 font-mono text-sm focus:ring-cyan-500 focus:border-cyan-500"
                />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultsView;
