
import React, { useState } from 'react';
import type { CensorResult } from '../types';
import { useCensor } from '../hooks/useCensor';
import Header from '../components/Header';
import FileUpload from '../components/FileUpload';
import SettingsPanel from '../components/SettingsPanel';
import PreviewBox from '../components/PreviewBox';
import Button from '../components/ui/Button';
import { ProcessIcon } from '../constants/icons';

interface HomeViewProps {
  onProcessingComplete: (result: CensorResult) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onProcessingComplete }) => {
  const { settings, updateSettings, processFile, isLoading, error } = useCensor(onProcessingComplete);
  const [file, setFile] = useState<File | null>(null);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
  };

  const handleProcessClick = () => {
    if (file) {
      processFile(file);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Header title="CensorGuard Pro" subtitle="La herramienta definitiva para el análisis y censura de texto" />
      
      <main className="space-y-8">
        <FileUpload onFileSelect={handleFileSelect} disabled={isLoading} />
        
        <SettingsPanel settings={settings} onSettingsChange={updateSettings} />
        
        <PreviewBox settings={settings} />

        <div className="text-center">
          <Button 
            onClick={handleProcessClick} 
            disabled={!file || isLoading} 
            variant="primary"
            className="px-8 py-3 text-lg"
          >
            {isLoading ? 'Procesando...' : <><ProcessIcon /> Analizar y Censurar Archivo</>}
          </Button>
          {error && <p className="text-red-500 mt-4">{error}</p>}
        </div>
      </main>
    </div>
  );
};

export default HomeView;
