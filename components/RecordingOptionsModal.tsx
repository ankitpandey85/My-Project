import React from 'react';
import { DesktopIcon } from './icons/DesktopIcon';
import { TabletIcon } from './icons/TabletIcon';
import { MobileIcon } from './icons/MobileIcon';

interface RecordingOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDevice: (device: 'desktop' | 'tablet' | 'mobile') => void;
  title?: string;
}

const DeviceButton: React.FC<{
    icon: React.ReactNode;
    label: string;
    description: string;
    onClick: () => void;
}> = ({ icon, label, description, onClick }) => (
    <button
        onClick={onClick}
        className="w-full flex items-center p-4 rounded-lg bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-left"
    >
        <div className="p-3 bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400 rounded-lg mr-4">
            {icon}
        </div>
        <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100">{label}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
        </div>
    </button>
);

const RecordingOptionsModal: React.FC<RecordingOptionsModalProps> = ({ isOpen, onClose, onSelectDevice, title = "Select Recording Format" }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[101] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div
        className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 max-w-md w-[90%] border border-slate-200 dark:border-slate-700"
        onClick={e => e.stopPropagation()}
      >
        <header className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">{title}</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl" aria-label="Close">&times;</button>
        </header>
        <main className="space-y-4">
          <p className="text-slate-600 dark:text-slate-400 mb-2">Choose the target device for your video. This will set the aspect ratio and resolution.</p>
          <DeviceButton
            icon={<DesktopIcon className="w-6 h-6" />}
            label="Desktop"
            description="16:9 Landscape (1280x720)"
            onClick={() => onSelectDevice('desktop')}
          />
          <DeviceButton
            icon={<TabletIcon className="w-6 h-6" />}
            label="Tablet"
            description="3:4 Portrait (768x1024)"
            onClick={() => onSelectDevice('tablet')}
          />
          <DeviceButton
            icon={<MobileIcon className="w-6 h-6" />}
            label="Mobile"
            description="9:16 Portrait (405x720)"
            onClick={() => onSelectDevice('mobile')}
          />
        </main>
      </div>
    </div>
  );
};

export default RecordingOptionsModal;