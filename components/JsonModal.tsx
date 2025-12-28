import React, { useState } from 'react';
import Modal from './Modal';
import { CardData, HoloSettings } from '../types';
import { Copy, Check, AlertCircle } from 'lucide-react';

interface JsonModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: CardData;
  settings: HoloSettings;
}

const JsonModal: React.FC<JsonModalProps> = ({ isOpen, onClose, data, settings }) => {
  const [copied, setCopied] = useState(false);

  // Combine data and settings into one object for export
  const exportObject = {
    data,
    settings,
    timestamp: new Date().toISOString(),
    version: "1.0.0"
  };

  const jsonString = JSON.stringify(exportObject, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Card Data JSON">
      <div className="flex flex-col h-full bg-black">
        {/* Info Banner */}
        <div className="bg-indigo-900/20 border-b border-indigo-500/20 p-3 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-indigo-200 leading-relaxed">
                This JSON contains the full configuration of your card, including base64 image data. 
                You can save this text to a file to backup your card.
            </p>
        </div>

        {/* Text Area */}
        <div className="relative flex-1 bg-black p-0 overflow-hidden group">
          <textarea 
            readOnly
            value={jsonString}
            className="w-full h-full min-h-[400px] p-4 bg-transparent text-xs font-mono text-emerald-500 selection:bg-emerald-900/50 focus:outline-none resize-none"
            spellCheck={false}
          />
          {/* Inner shadow overlay */}
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]" />
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-800 bg-neutral-900 flex justify-end gap-3 items-center">
          <span className="text-[10px] text-gray-600 mr-auto font-mono">
            {jsonString.length.toLocaleString()} characters
          </span>
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            Close
          </button>
          <button 
            onClick={handleCopy}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
              copied 
              ? 'bg-emerald-600 text-white shadow-[0_0_20px_rgba(5,150,105,0.4)] transform scale-105' 
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_15px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)]'
            }`}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied to Clipboard' : 'Copy JSON'}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default JsonModal;