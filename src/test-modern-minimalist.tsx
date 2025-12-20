import ModernMinimalistPreview from "./components/templates/ModernMinimalistPreview";

export default function TestModernMinimalist() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header de prueba */}
      <div className="bg-white border-b border-gray-200 py-4 px-6 sticky top-0 z-50">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div>
            <h1 className="text-xl text-gray-900">Vista Previa: Plantilla Modern Minimalist</h1>
            <p className="text-sm text-gray-500">Diseño profesional para contadores</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              Volver
            </button>
            <button className="px-4 py-2 text-sm bg-[#218089] text-white rounded-lg hover:bg-[#134252] transition-colors">
              Usar Esta Plantilla
            </button>
          </div>
        </div>
      </div>

      {/* Vista previa en un contenedor */}
      <div className="max-w-[1920px] mx-auto">
        <ModernMinimalistPreview />
      </div>

      {/* Footer de controles */}
      <div className="bg-white border-t border-gray-200 py-4 px-6 sticky bottom-0">
        <div className="flex items-center justify-center gap-4 max-w-7xl mx-auto">
          <div className="text-sm text-gray-600">
            💡 Esta es una vista previa. Los textos e imágenes son editables.
          </div>
        </div>
      </div>
    </div>
  );
}
