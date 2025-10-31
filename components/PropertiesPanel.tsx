import React, { useState } from 'react';
import { CanvasObject } from './scenes/Scene_Canvas';
import { iconMap } from '../data/cardData';
import MediaLibraryModal from './MediaLibraryModal';
import { FolderIcon } from './icons/FolderIcon';

interface PropertiesPanelProps {
  selectedObject: CanvasObject;
  onUpdate: (id: string, updates: Partial<CanvasObject>) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

const PropertySection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="border-b border-slate-200 dark:border-slate-700 px-4 py-3">
        <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-3">{title}</h4>
        <div className="space-y-3">
            {children}
        </div>
    </div>
);

const PropertyInput: React.FC<{ label: string; id?: string; name: string; value: any; onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void; type?: string; rows?: number; step?: number, children?: React.ReactNode }> = 
({ label, id, name, value, onChange, type = 'text', rows, step, children }) => (
    <div>
        <label htmlFor={id || name} className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">{label}</label>
        {type === 'textarea' ? (
            <textarea id={id || name} name={name} value={value} onChange={onChange} rows={rows} className="w-full text-sm bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-violet-500 font-mono" />
        ) : type === 'select' ? (
            <select id={id || name} name={name} value={value} onChange={onChange} className="w-full text-sm bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md p-2 focus:outline-none focus:ring-1 focus:ring-violet-500 appearance-none">
                {children}
            </select>
        ) : type === 'color' ? (
            <div className="relative h-9 w-full border border-slate-300 dark:border-slate-600 rounded-md overflow-hidden">
                <input id={id || name} type="color" name={name} value={value} onChange={onChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                <div className="w-full h-full" style={{ backgroundColor: value }} />
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-mono pointer-events-none mix-blend-difference text-white">{value}</span>
            </div>
        ) : (
            <input id={id || name} type={type} name={name} value={value} onChange={onChange} step={step} className="w-full text-sm bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-violet-500" />
        )}
    </div>
);

const PropertiesPanel: React.FC<PropertiesPanelProps> = ({ selectedObject, onUpdate, onDelete, onClose }) => {
  const [isMediaLibraryOpen, setIsMediaLibraryOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onUpdate(selectedObject.id, { [name]: value });
  };
  
  const handleNumericChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numValue = parseFloat(value);
    if (!isNaN(numValue)) {
        onUpdate(selectedObject.id, { [name]: numValue });
    }
  };

  const isText = selectedObject.type === 'text';
  const isMedia = selectedObject.type === 'image' || selectedObject.type === 'video';
  const isIcon = selectedObject.type === 'icon';

  return (
    <>
        <div className="h-full flex flex-col">
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                <h3 className="font-bold text-lg capitalize">{selectedObject.type} Properties</h3>
                <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl" aria-label="Close properties panel">&times;</button>
            </div>
            <div className="flex-grow overflow-y-auto">
                {(isText || isMedia) && (
                    <PropertySection title="Content">
                        {isText && <PropertyInput id="object-content-input" label="Text (HTML enabled)" name="content" value={selectedObject.content || ''} onChange={handleChange} type="textarea" rows={6} />}
                        {isMedia && (
                            <div>
                                <label htmlFor="src" className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">Source URL</label>
                                <div className="flex gap-2">
                                    <input id="src" type="text" name="src" value={selectedObject.src || ''} onChange={handleChange} className="w-full text-sm bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-violet-500" />
                                    <button onClick={() => setIsMediaLibraryOpen(true)} className="p-2 bg-slate-200 dark:bg-slate-600 rounded-md hover:bg-slate-300 dark:hover:bg-slate-500 transition-colors" title="Browse Media Library">
                                        <FolderIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        )}
                    </PropertySection>
                )}

                <PropertySection title="Appearance">
                    {isText && (
                        <>
                            <PropertyInput label="Font Size (vmin)" name="fontSize" value={selectedObject.fontSize || 1} onChange={handleNumericChange} type="number" step={0.1} />
                            <PropertyInput label="Font Weight" name="fontWeight" value={selectedObject.fontWeight || '400'} onChange={handleChange} type="select">
                                <option value="100">Thin</option>
                                <option value="300">Light</option>
                                <option value="400">Normal</option>
                                <option value="700">Bold</option>
                                <option value="900">Black</option>
                            </PropertyInput>
                            <PropertyInput label="Text Align" name="textAlign" value={selectedObject.textAlign || 'left'} onChange={handleChange} type="select">
                                <option value="left">Left</option>
                                <option value="center">Center</option>
                                <option value="right">Right</option>
                            </PropertyInput>
                            <PropertyInput label="Color" name="color" value={selectedObject.color || '#000000'} onChange={handleChange} type="color" />
                            <PropertyInput label="Background Color" name="backgroundColor" value={selectedObject.backgroundColor || 'transparent'} onChange={handleChange} type="color" />
                        </>
                    )}
                    {selectedObject.type === 'shape' && <PropertyInput label="Background Color" name="backgroundColor" value={selectedObject.backgroundColor || '#cccccc'} onChange={handleChange} type="color" />}
                    {isIcon && (
                        <>
                            <PropertyInput label="Icon" name="iconName" value={selectedObject.iconName || 'StarIcon'} onChange={handleChange} type="select">
                            {Object.keys(iconMap).map(iconName => (
                                <option key={iconName} value={iconName}>{iconName}</option>
                            ))}
                            </PropertyInput>
                            <PropertyInput label="Color" name="color" value={selectedObject.color || '#000000'} onChange={handleChange} type="color" />
                        </>
                    )}
                </PropertySection>

                <PropertySection title="Transform">
                    <div className="grid grid-cols-2 gap-3">
                        <PropertyInput label="X (%)" name="x" value={selectedObject.x.toFixed(2)} onChange={handleNumericChange} type="number" />
                        <PropertyInput label="Y (%)" name="y" value={selectedObject.y.toFixed(2)} onChange={handleNumericChange} type="number" />
                        <PropertyInput label="Width (%)" name="width" value={selectedObject.width.toFixed(2)} onChange={handleNumericChange} type="number" />
                        <PropertyInput label="Height (%)" name="height" value={selectedObject.height.toFixed(2)} onChange={handleNumericChange} type="number" />
                    </div>
                    <PropertyInput label="Layer (Z-Index)" name="zIndex" value={selectedObject.zIndex} onChange={handleNumericChange} type="number" />
                </PropertySection>
            </div>

            <div className="mt-auto p-4 border-t border-slate-200 dark:border-slate-700">
                <button onClick={() => onDelete(selectedObject.id)} className="w-full px-4 py-2 rounded-lg bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-300 font-semibold hover:bg-red-200 dark:hover:bg-red-900 transition-colors">
                    Delete Object
                </button>
            </div>
        </div>
        <MediaLibraryModal 
            isOpen={isMediaLibraryOpen}
            onClose={() => setIsMediaLibraryOpen(false)}
            onSelect={(url) => {
                onUpdate(selectedObject.id, { src: url });
                setIsMediaLibraryOpen(false);
            }}
        />
    </>
  );
};

export default PropertiesPanel;