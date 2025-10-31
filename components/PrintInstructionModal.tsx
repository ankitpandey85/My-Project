import React from 'react';

interface PrintInstructionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const PrintInstructionModal: React.FC<PrintInstructionModalProps> = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[101] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm animate-fade-in no-print" onClick={onClose}>
      <div
        className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 max-w-lg w-[90%] border border-slate-200 dark:border-slate-700 flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">Download as PDF</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl" aria-label="Close dialog">&times;</button>
        </header>
        <main className="space-y-4">
          <p className="text-slate-600 dark:text-slate-400">To save the brochure as a high-quality PDF, please follow these steps:</p>
          <ol className="list-decimal list-inside space-y-2 text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg">
            <li>Click the "Proceed to Print" button below.</li>
            <li>In the print dialog that opens, find the <strong>Destination</strong> or <strong>Printer</strong> setting.</li>
            <li>Select <strong>"Save as PDF"</strong> from the list.</li>
            <li>Ensure the <strong>"Background graphics"</strong> option is checked for the best visual quality.</li>
            <li>Click <strong>Save</strong>.</li>
          </ol>
        </main>
        <footer className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
            Cancel
          </button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors">
            Proceed to Print
          </button>
        </footer>
      </div>
    </div>
  );
};

export default PrintInstructionModal;
