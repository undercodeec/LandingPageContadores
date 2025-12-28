import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { Edit3, Eye, Save, RotateCcw, CheckCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

export function EditorToolbar() {
  const navigate = useNavigate();
  const { 
    editMode, 
    toggleEditMode, 
    saveChanges, 
    saveToDatabase,
    resetChanges, 
    changes, 
    templateType, 
    templateName,
    isSaving 
  } = useTemplateEditor();
  const [pulseKey, setPulseKey] = useState(0);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');

  // Detectar cuando cambia el timestamp para animar el contador
  useEffect(() => {
    if (changes.changeTimestamp > 0) {
      setPulseKey(prev => prev + 1);
    }
  }, [changes.changeTimestamp]);

  // Calcular todos los contadores individuales
  const textChanges = Object.keys(changes.texts).length;
  const imageChanges = Object.keys(changes.images).length;
  const imageSizeChanges = Object.keys(changes.imageSizes).length;
  const colorChanges = Object.keys(changes.colors).length;
  const textStyleChanges = Object.keys(changes.textStyles).length;
  const buttonActionChanges = Object.keys(changes.buttonActions).length;
  const widgetChanges = changes.widgets.length;
  const sectionChanges = changes.sections.length;
  const customServiceChanges = changes.customServices.length;
  const serviceImageChanges = Object.keys(changes.serviceImages).length;
  const serviceImageSizeChanges = Object.keys(changes.serviceImageSizes).length;
  const deletedSectionChanges = changes.deletedSections.length;
  const deletedElementChanges = changes.deletedElements.length;
  const sectionOrderChanges = changes.sectionReorderCount; // Nuevo: usar contador de reordenamientos
  // Contar las secciones con layout swap activo (solo existen keys si es true)
  const layoutSwapChanges = Object.keys(changes.layoutSwaps).length; 
  const servicesOrderChanges = changes.servicesReorderCount; // Nuevo: usar contador de reordenamientos

  // Calcular total de cambios
  const totalChanges = 
    textChanges +
    imageChanges +
    imageSizeChanges +
    colorChanges +
    textStyleChanges +
    buttonActionChanges +
    widgetChanges +
    sectionChanges +
    customServiceChanges +
    serviceImageChanges +
    serviceImageSizeChanges +
    deletedSectionChanges +
    deletedElementChanges +
    sectionOrderChanges + // Incluir reordenamiento en total
    layoutSwapChanges + // Incluir intercambios de layout en total
    servicesOrderChanges; // Incluir reordenamientos de servicios en total

  const hasChanges = totalChanges > 0;

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg z-50"
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left Side - Mode Toggle */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Edit3 size={20} />
            <h2 className="font-bold text-lg">Editor de Plantilla</h2>
          </div>
          
          <button
            onClick={toggleEditMode}
            className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
              editMode 
                ? 'bg-white text-purple-600 hover:bg-purple-50' 
                : 'bg-purple-700 hover:bg-purple-800'
            }`}
          >
            {editMode ? (
              <>
                <Eye size={16} />
                Vista Previa
              </>
            ) : (
              <>
                <Edit3 size={16} />
                Modo Edición
              </>
            )}
          </button>
        </div>

        {/* Center - Change Counter */}
        <AnimatePresence>
          {hasChanges && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 text-sm">
                {/* Total de cambios - Siempre visible con animación de pulso */}
                <motion.div 
                  key={pulseKey}
                  initial={{ scale: 1 }}
                  animate={{ 
                    scale: [1, 1.15, 1],
                    backgroundColor: ['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.4)', 'rgba(255,255,255,0.2)']
                  }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-2 px-3 py-1 bg-white/20 rounded-lg"
                >
                  <span className="font-bold text-lg">{totalChanges}</span>
                  <span className="text-purple-100">cambios totales</span>
                </motion.div>
                
                {/* Desglose - Solo mostrar los que tienen valores */}
                <div className="flex items-center gap-2 flex-wrap">
                  {textChanges > 0 && (
                    <>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">{textChanges}</span>
                        <span className="text-purple-100">textos</span>
                      </div>
                    </>
                  )}
                  {imageChanges > 0 && (
                    <>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">{imageChanges}</span>
                        <span className="text-purple-100">imágenes</span>
                      </div>
                    </>
                  )}
                  {imageSizeChanges > 0 && (
                    <>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">{imageSizeChanges}</span>
                        <span className="text-purple-100">redimensionadas</span>
                      </div>
                    </>
                  )}
                  {colorChanges > 0 && (
                    <>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">{colorChanges}</span>
                        <span className="text-purple-100">colores</span>
                      </div>
                    </>
                  )}
                  {textStyleChanges > 0 && (
                    <>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">{textStyleChanges}</span>
                        <span className="text-purple-100">estilos</span>
                      </div>
                    </>
                  )}
                  {buttonActionChanges > 0 && (
                    <>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">{buttonActionChanges}</span>
                        <span className="text-purple-100">botones</span>
                      </div>
                    </>
                  )}
                  {widgetChanges > 0 && (
                    <>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">{widgetChanges}</span>
                        <span className="text-purple-100">widgets</span>
                      </div>
                    </>
                  )}
                  {sectionChanges > 0 && (
                    <>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">{sectionChanges}</span>
                        <span className="text-purple-100">secciones</span>
                      </div>
                    </>
                  )}
                  {customServiceChanges > 0 && (
                    <>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">{customServiceChanges}</span>
                        <span className="text-purple-100">servicios</span>
                      </div>
                    </>
                  )}
                  {(deletedSectionChanges + deletedElementChanges) > 0 && (
                    <>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">{deletedSectionChanges + deletedElementChanges}</span>
                        <span className="text-purple-100">eliminados</span>
                      </div>
                    </>
                  )}
                  {sectionOrderChanges > 0 && (
                    <>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">{sectionOrderChanges}</span>
                        <span className="text-purple-100">reordenadas</span>
                      </div>
                    </>
                  )}
                  {layoutSwapChanges > 0 && (
                    <>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">{layoutSwapChanges}</span>
                        <span className="text-purple-100">intercambios de layout</span>
                      </div>
                    </>
                  )}
                  {servicesOrderChanges > 0 && (
                    <>
                      <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">{servicesOrderChanges}</span>
                        <span className="text-purple-100">reordenamientos de servicios</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right Side - Action Buttons */}
        <div className="flex items-center gap-3">
          {hasChanges && (
            <>
              <button
                onClick={() => {
                  // Confirmación antes de resetear
                  const confirmed = window.confirm(
                    '⚠️ ¿Estás seguro de que quieres resetear TODOS los cambios?\n\n' +
                    'Esto eliminará:\n' +
                    '• Todos los textos editados\n' +
                    '• Todas las imágenes cambiadas\n' +
                    '• Todos los colores personalizados\n' +
                    '• Todos los reordenamientos\n' +
                    '• Todas las secciones y servicios agregados\n\n' +
                    'Esta acción NO se puede deshacer.'
                  );
                  
                  if (confirmed) {
                    resetChanges();
                    // Desactivar modo edición para ver los cambios inmediatamente
                    if (editMode) {
                      toggleEditMode();
                    }
                  }
                }}
                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg font-semibold transition-all flex items-center gap-2 border border-red-300/30"
              >
                <RotateCcw size={16} />
                Resetear
              </button>
              
              <button
                onClick={async () => {
                  // Primero guardar en localStorage (legacy)
                  saveChanges();
                  
                  // Guardar info de plantilla para preview
                  sessionStorage.setItem('templateChanges', JSON.stringify(changes));
                  sessionStorage.setItem('previewTemplateType', templateType);
                  sessionStorage.setItem('previewTemplateName', templateName);
                  
                  // Ahora intentar guardar en backend
                  setSaveStatus('saving');
                  const result = await saveToDatabase();
                  
                  if (result.success) {
                    setSaveStatus('success');
                    console.log('✅ Guardado en BD con siteId:', result.siteId);
                    // Resetear estado después de 2s
                    setTimeout(() => setSaveStatus('idle'), 2000);
                    // Navegar a preview
                    navigate('/preview-template');
                  } else {
                    setSaveStatus('error');
                    console.error('❌ Error guardando:', result.error);
                    // Aun así navegar a preview (los cambios están en localStorage)
                    setTimeout(() => {
                      setSaveStatus('idle');
                      navigate('/preview-template');
                    }, 1500);
                  }
                }}
                disabled={isSaving || saveStatus === 'saving'}
                className={`px-6 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 shadow-lg hover:shadow-xl ${
                  saveStatus === 'success' 
                    ? 'bg-green-600' 
                    : saveStatus === 'error'
                    ? 'bg-yellow-500 hover:bg-yellow-600'
                    : 'bg-green-500 hover:bg-green-600'
                } ${(isSaving || saveStatus === 'saving') ? 'opacity-75 cursor-wait' : ''}`}
              >
                {isSaving || saveStatus === 'saving' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Guardando...
                  </>
                ) : saveStatus === 'success' ? (
                  <>
                    <CheckCircle size={16} />
                    ¡Guardado!
                  </>
                ) : saveStatus === 'error' ? (
                  <>
                    <Save size={16} />
                    Guardado local
                  </>
                ) : (
                  <>
                    <Save size={16} />
                    Guardar Cambios
                  </>
                )}
              </button>
            </>
          )}
          
          {!hasChanges && (
            <div className="flex items-center gap-2 text-green-300">
              <CheckCircle size={18} />
              <span className="text-sm">Sin cambios pendientes</span>
            </div>
          )}
        </div>
      </div>

      {/* Edit Mode Indicator */}
      <AnimatePresence>
        {editMode && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-blue-500/10 border-t border-blue-400/20"
          >
            <div className="max-w-7xl mx-auto px-4 py-2">
              <p className="text-xs text-center text-blue-200/90">
                🎨 <strong>Modo Edición Activo:</strong> Haz clic en cualquier texto o imagen para editarlo. 
                Usa el botón <strong>+</strong> para agregar widgets.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}