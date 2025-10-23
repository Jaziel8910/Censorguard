
import React, { useMemo } from 'react';
import type { CensorSettings } from '../types';
import { censorText } from '../services/censorService';
import Card from './ui/Card';

interface PreviewBoxProps {
  settings: CensorSettings;
}

const EXAMPLE_TEXT = `¡Joder, qué día de mierda! El cabrón de mi jefe me echó la bronca.
Luego, para coger el bus, un gilipollas se coló.
Me siento como un pendejo. Al menos el gato está bien.
Necesito un café con leche, hostia ya.`;

const PreviewBox: React.FC<PreviewBoxProps> = ({ settings }) => {
  const censoredPreview = useMemo(() => {
    return censorText(EXAMPLE_TEXT, settings, 'preview.txt').censoredText;
  }, [settings]);

  return (
    <Card title="Vista Previa en Vivo">
      <p className="text-sm text-gray-400 mb-4">Así se verá un texto de ejemplo con tu configuración actual.</p>
      <div className="bg-gray-900 p-4 rounded-md border border-gray-700 max-h-48 overflow-y-auto">
        <pre className="text-sm whitespace-pre-wrap font-mono">{censoredPreview}</pre>
      </div>
    </Card>
  );
};

export default PreviewBox;
