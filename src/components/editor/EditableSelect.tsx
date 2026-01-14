import { useState, useEffect } from 'react';
import { Edit3, Plus, Trash2, Check, X, ChevronDown } from 'lucide-react';
import { useSafeTemplateEditor, SelectOption } from '../../contexts/TemplateEditorContext';

interface EditableSelectProps {
  id: string;
  defaultOptions: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
}

// Función para generar valor único desde el texto
const generateValue = (label: string): string => {
  return label
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Eliminar acentos
    .replace(/[^a-z0-9]+/g, '-') // Reemplazar caracteres especiales con guión
    .replace(/^-+|-+$/g, ''); // Eliminar guiones al inicio/final
};

export function EditableSelect({
  id,
  defaultOptions,
  value,
  onChange,
  placeholder = 'Selecciona una opción',
  required = false,
  className = ''
}: EditableSelectProps) {
  const { editMode, getSelectOptions, updateSelectOptions } = useSafeTemplateEditor();
  const [isOpen, setIsOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Obtener opciones guardadas o usar las por defecto
  const currentOptions = getSelectOptions(id, defaultOptions);

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!document.getElementById(id)?.contains(event.target as Node)) {
        setIsOpen(false);
        setEditingIndex(null);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const handleAddOption = () => {
    const newLabel = `Nueva opción ${currentOptions.length + 1}`;
    const newOption: SelectOption = {
      value: generateValue(newLabel),
      label: newLabel
    };
    
    const updatedOptions = [...currentOptions, newOption];
    updateSelectOptions(id, updatedOptions);
    
    // Entrar en modo edición de la nueva opción
    setEditingIndex(currentOptions.length);
  };

  const handleDeleteOption = (index: number) => {
    if (currentOptions.length <= 1) {
      alert('Debe haber al menos una opción');
      return;
    }
    
    const updatedOptions = currentOptions.filter((_, i) => i !== index);
    updateSelectOptions(id, updatedOptions);
    
    // Si se elimina la opción seleccionada, resetear el valor
    if (currentOptions[index].value === value) {
      onChange('');
    }
  };

  const handleUpdateLabel = (index: number, newLabel: string) => {
    const updatedOptions = [...currentOptions];
    const oldValue = updatedOptions[index].value;
    const newValue = generateValue(newLabel);
    
    updatedOptions[index] = {
      value: newValue,
      label: newLabel
    };
    
    updateSelectOptions(id, updatedOptions);
    
    // Si esta opción estaba seleccionada, actualizar el valor
    if (value === oldValue) {
      onChange(newValue);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      setEditingIndex(null);
    } else if (e.key === 'Escape') {
      setEditingIndex(null);
    }
  };

  const selectedOption = currentOptions.find(opt => opt.value === value);
  const displayValue = selectedOption?.label || placeholder;

  // Modo normal (no edición)
  if (!editMode) {
    return (
      <select
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={className}
      >
        <option value="">{placeholder}</option>
        {currentOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  }

  // Modo edición con dropdown personalizado
  return (
    <div className="relative" id={id}>
      {/* Select Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`${className} flex items-center justify-between bg-white cursor-pointer border-2 ${
          isOpen ? 'border-blue-500 ring-2 ring-blue-200' : 'border-blue-400 border-dashed'
        }`}
      >
        <span className={value ? 'text-gray-900' : 'text-gray-400'}>
          {displayValue}
        </span>
        <ChevronDown 
          size={18} 
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border-2 border-blue-500 rounded-lg shadow-xl max-h-64 overflow-y-auto">
          {currentOptions.map((option, index) => (
            <div
              key={option.value}
              className={`group flex items-center justify-between px-3 py-2 hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0 ${
                value === option.value ? 'bg-blue-100' : ''
              }`}
            >
              {/* Editable Option Label */}
              {editingIndex === index ? (
                <input
                  type="text"
                  autoFocus
                  value={option.label}
                  onChange={(e) => handleUpdateLabel(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onBlur={() => setEditingIndex(null)}
                  className="flex-1 px-2 py-1 text-sm border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                <div 
                  className="flex-1 cursor-pointer text-sm"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  onDoubleClick={() => setEditingIndex(index)}
                  title="Doble click para editar"
                >
                  {option.label}
                </div>
              )}

              {/* Delete Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteOption(index);
                }}
                className="ml-2 p-1 text-red-500 hover:bg-red-100 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                title="Eliminar opción"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}

          {/* Add Option Button */}
          <button
            type="button"
            onClick={handleAddOption}
            className="w-full px-3 py-2 text-left text-sm text-blue-600 hover:bg-blue-50 border-t-2 border-blue-200 flex items-center gap-2 font-medium transition-colors"
          >
            <Plus size={14} />
            Agregar opción
          </button>
        </div>
      )}

      {/* Helper text in edit mode */}
      {!isOpen && (
        <p className="text-xs text-blue-600 mt-1">
          💡 Click para editar • Doble click en opción para editar texto
        </p>
      )}
    </div>
  );
}