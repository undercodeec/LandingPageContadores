import { useState } from 'react';
import { Landmark, Upload, FileText, X, Check } from 'lucide-react';
import { motion } from 'motion/react';

// Cuentas bancarias de LandingPage.ec
const BANK_ACCOUNTS = [
  {
    id: 'pichincha',
    bank: 'Banco Pichincha',
    accountType: 'Cuenta Corriente',
    accountNumber: '2100123456',
    accountHolder: 'LandingPage.ec S.A.',
    ruc: '1792345678001',
    color: 'from-yellow-500 to-yellow-600'
  },
  {
    id: 'guayaquil',
    bank: 'Banco Guayaquil',
    accountType: 'Cuenta de Ahorros',
    accountNumber: '0015847296',
    accountHolder: 'LandingPage.ec S.A.',
    ruc: '1792345678001',
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'produbanco',
    bank: 'Produbanco',
    accountType: 'Cuenta Corriente',
    accountNumber: '02001254789',
    accountHolder: 'LandingPage.ec S.A.',
    ruc: '1792345678001',
    color: 'from-red-500 to-red-600'
  }
];

export function BankAccountsUpload() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleFileSelect = (file: File) => {
    // Validar tipo de archivo
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
    if (!validTypes.includes(file.type)) {
      alert('Solo se permiten archivos JPG, PNG o PDF');
      return;
    }

    // Validar tamaño (máx 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('El archivo debe ser menor a 5MB');
      return;
    }

    setSelectedFile(file);

    // Preview solo para imágenes
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFilePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setFilePreview(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);

    // Llamar a la función global que está en CheckoutPage
    if ((window as any).handleCheckoutVoucherUpload) {
      (window as any).handleCheckoutVoucherUpload(selectedFile);
    }

    // Simular upload
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsUploading(false);
    setUploadSuccess(true);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setFilePreview(null);
    setUploadSuccess(false);
  };

  return (
    <div className="w-full space-y-3">
      {/* Tarjetas de Cuentas Bancarias */}
      {BANK_ACCOUNTS.map((account) => (
        <motion.div
          key={account.id}
          whileHover={{ scale: 1.01 }}
          className="bg-white border-2 border-gray-200 rounded-xl p-3 hover:border-teal-400 hover:shadow-md transition-all"
        >
          <div className="flex items-start gap-3">
            <div className={`w-9 h-9 bg-gradient-to-br ${account.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
              <Landmark className="w-5 h-5 text-white" />
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-gray-900 text-xs mb-1">{account.bank}</h4>
              
              <div className="space-y-0.5 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span className="text-gray-500">Tipo:</span>
                  <span className="font-medium">{account.accountType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Cuenta:</span>
                  <span className="font-mono font-bold text-gray-900">{account.accountNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Titular:</span>
                  <span className="font-medium truncate">{account.accountHolder}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">RUC:</span>
                  <span className="font-mono">{account.ruc}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Zona de Upload */}
      <div className="bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-300 rounded-xl p-4">
        <h4 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
          <Upload className="w-4 h-4 text-teal-600" />
          Subir Comprobante de Pago
        </h4>

        {!selectedFile ? (
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-all ${
              isDragging 
                ? 'border-teal-500 bg-teal-100' 
                : 'border-gray-300 bg-white hover:border-teal-400'
            }`}
            onClick={() => document.getElementById('file-input')?.click()}
          >
            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-xs text-gray-600 mb-1">
              <span className="font-semibold text-teal-600">Haz clic aquí</span> o arrastra el archivo
            </p>
            <p className="text-xs text-gray-500">JPG, PNG o PDF (máx. 5MB)</p>
            
            <input
              id="file-input"
              type="file"
              accept="image/jpeg,image/png,image/jpg,application/pdf"
              onChange={handleFileInput}
              className="hidden"
            />
          </div>
        ) : (
          <div className="space-y-3">
            {/* Preview del archivo */}
            <div className="bg-white border-2 border-teal-200 rounded-lg p-3">
              <div className="flex items-start gap-3">
                {filePreview ? (
                  <img 
                    src={filePreview} 
                    alt="Preview" 
                    className="w-16 h-16 object-cover rounded border border-gray-200"
                  />
                ) : (
                  <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-200 rounded flex items-center justify-center">
                    <FileText className="w-8 h-8 text-red-600" />
                  </div>
                )}
                
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-900 truncate">{selectedFile.name}</p>
                  <p className="text-xs text-gray-500">{(selectedFile.size / 1024).toFixed(2)} KB</p>
                </div>
                
                <button
                  onClick={handleRemoveFile}
                  className="p-1 hover:bg-red-100 rounded transition-colors"
                >
                  <X className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>

            {/* Botón de Upload */}
            {!uploadSuccess ? (
              <button
                onClick={handleUpload}
                disabled={isUploading}
                className="w-full px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
              >
                {isUploading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Enviando...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Enviar Comprobante
                  </>
                )}
              </button>
            ) : (
              <div className="bg-green-50 border-2 border-green-300 rounded-lg p-3 flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm font-bold text-green-900">¡Comprobante enviado!</p>
                  <p className="text-xs text-green-700">Procesaremos tu pago en 10-30 minutos</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
