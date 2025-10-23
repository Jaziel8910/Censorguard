
import React, { useCallback, useState } from 'react';
import { UploadIcon } from '../constants/icons';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  disabled: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, disabled }) => {
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileName(file.name);
      onFileSelect(file);
    }
  };

  const onDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (disabled) return;
    if (event.dataTransfer.files && event.dataTransfer.files[0]) {
        const file = event.dataTransfer.files[0];
        setFileName(file.name);
        onFileSelect(file);
    }
  }, [onFileSelect, disabled]);

  const onDragOver = (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
  };

  return (
    <div className="w-full">
      <label htmlFor="file-upload" className="block text-sm font-medium text-gray-300 mb-2">
        Sube tu archivo de texto (.txt)
      </label>
      <div 
        onDrop={onDrop}
        onDragOver={onDragOver}
        className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md cursor-pointer hover:border-cyan-500 transition-colors"
      >
        <div className="space-y-1 text-center">
          <UploadIcon />
          <div className="flex text-sm text-gray-400">
            <label htmlFor="file-upload" className="relative cursor-pointer bg-gray-800 rounded-md font-medium text-cyan-400 hover:text-cyan-300 focus-within:outline-none">
              <span>Sube un archivo</span>
              <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".txt" disabled={disabled} />
            </label>
            <p className="pl-1">o arrástralo y suéltalo aquí</p>
          </div>
          <p className="text-xs text-gray-500">
            {fileName ? `Archivo seleccionado: ${fileName}` : 'Solo archivos .txt'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
