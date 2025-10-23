
import React from 'react';
import type { CensorSettings } from '../types';
import { CensorshipLevel, CensorshipStyle } from '../types';
import Card from './ui/Card';
import Select from './ui/Select';
import Tooltip from './ui/Tooltip';

interface SettingsPanelProps {
  settings: CensorSettings;
  onSettingsChange: (newSettings: Partial<CensorSettings>) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onSettingsChange }) => {
  
  const handleListChange = (e: React.ChangeEvent<HTMLTextAreaElement>, key: 'blacklist' | 'customWords') => {
      const list = e.target.value.split(',').map(item => item.trim()).filter(Boolean);
      onSettingsChange({ [key]: list });
  };
    
  return (
    <Card title="Panel de Configuración">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Nivel de Censura */}
        <div className="flex flex-col">
          <div className="flex items-center mb-1">
            <label htmlFor="level" className="block text-sm font-medium text-gray-300 mr-2">Nivel de Censura</label>
            <Tooltip text="Define la agresividad del algoritmo. 'Contextual' es el más inteligente." />
          </div>
          <Select id="level" value={settings.level} onChange={e => onSettingsChange({ level: e.target.value as CensorshipLevel })}>
            <option value={CensorshipLevel.Contextual}>Inteligente (Contextual)</option>
            <option value={CensorshipLevel.All}>Agresivo (Censurar todo)</option>
            <option value={CensorshipLevel.NonContextual}>Moderado (Sin contexto)</option>
            <option value={CensorshipLevel.Strongest}>Leve (Solo las más fuertes)</option>
          </Select>
        </div>

        {/* Estilo de Censura */}
        <div className="flex flex-col">
           <div className="flex items-center mb-1">
                <label htmlFor="style" className="block text-sm font-medium text-gray-300 mr-2">Estilo de Censura</label>
                <Tooltip text="Elige cómo se verán las palabras censuradas." />
            </div>
          <Select id="style" value={settings.style} onChange={e => onSettingsChange({ style: e.target.value as CensorshipStyle })}>
            <option value={CensorshipStyle.Asterisk}>Asteriscos (p***)</option>
            <option value={CensorshipStyle.Grawlix}>Grawlix (%#@*!)</option>
            <option value={CensorshipStyle.Emoji}>Emojis (😜🤬)</option>
            <option value={CensorshipStyle.Positive}>Positivo (agradable)</option>
            <option value={CensorshipStyle.CensorGuard}>Etiqueta CensorGuard</option>
            <option value={CensorshipStyle.CensorGuardHint}>Etiqueta con Pista</option>
          </Select>
        </div>

        {/* Lista Negra */}
        <div className="md:col-span-2">
            <div className="flex items-center mb-1">
                <label htmlFor="blacklist" className="block text-sm font-medium text-gray-300 mr-2">Lista Negra (Whitelist)</label>
                <Tooltip text="Palabras que el algoritmo NUNCA debe censurar, separadas por comas." />
            </div>
          <textarea
            id="blacklist"
            rows={2}
            className="block w-full text-base bg-gray-700 border-gray-600 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm rounded-md text-white p-2"
            placeholder="Ej: pico, coger, gato"
            value={settings.blacklist.join(', ')}
            onChange={(e) => handleListChange(e, 'blacklist')}
          />
        </div>

        {/* Palabras Personalizadas */}
        <div className="md:col-span-2">
            <div className="flex items-center mb-1">
                <label htmlFor="customWords" className="block text-sm font-medium text-gray-300 mr-2">Añadir Palabras a Censurar</label>
                 <Tooltip text="Añade tus propias palabras para censurar, separadas por comas." />
            </div>
          <textarea
            id="customWords"
            rows={2}
            className="block w-full text-base bg-gray-700 border-gray-600 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm rounded-md text-white p-2"
            placeholder="Ej: palabra1, palabra2"
            value={settings.customWords.join(', ')}
            onChange={(e) => handleListChange(e, 'customWords')}
          />
        </div>
      </div>
    </Card>
  );
};

export default SettingsPanel;
