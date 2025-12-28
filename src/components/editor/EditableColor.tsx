import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { 
  Palette, Check, X, 
  // Negocios y Finanzas
  Shield, TrendingUp, Users, Building2, CheckCircle, Star, Zap, Award, Target, 
  Heart, Briefcase, Clock, DollarSign, TrendingDown, BarChart3, PieChart, LineChart,
  Calculator, CreditCard, Wallet, Receipt, FileText, Coins, Banknote, CircleDollarSign,
  // Tecnología y Herramientas
  Settings, Globe, Mail, Phone, MapPin, Search, Filter, Download, Upload, 
  Share2, Link, Code, Database, Server, Cloud, Wifi, Smartphone, Laptop,
  // Comunicación y Social
  MessageCircle, Send, Bell, ThumbsUp, Eye, EyeOff, Mic, Video, Headphones,
  // Diseño y Creatividad
  Lightbulb, Sparkles, Rocket, Flag, Bookmark, Tag, Image, Camera, Pencil,
  // Organización
  Calendar, FolderOpen, Archive, Clipboard, Lock, Key, UserCheck, UserPlus,
  // Navegación y Acciones
  ChevronRight, ArrowRight, Plus, Minus, Edit, Trash2, RotateCw, Save,
  // Indicadores
  AlertCircle, AlertTriangle, Info, CheckCircle2, XCircle, HelpCircle,
  // Comercio
  ShoppingCart, ShoppingBag, Package, Truck, Home, Store, Gift, 
  // Otros
  Activity, Anchor, Aperture, Box, Compass, Cpu, Feather, Gem, Layers,
  Layout, Map, Maximize, Menu, Paperclip, PlayCircle, Power, Radio, Repeat,
  Scissors, Sliders, Square, Triangle, Umbrella, Volume2, Watch, Wrench, ZoomIn
} from 'lucide-react';

interface EditableColorProps {
  id: string;
  defaultColor: string;
  type?: 'background' | 'text';
  className?: string;
  children: React.ReactNode;
  // 🆕 Props para edición de iconos
  isIcon?: boolean;
  currentIcon?: string;
  onIconChange?: (iconName: string) => void;
  // 🆕 Prop para color de fondo adicional (para iconos)
  backgroundColor?: string;
  // 🆕 Props para edición de enlaces/redirección
  isButton?: boolean;
  buttonId?: string;
}

const COLOR_PRESETS = [
  // Colores de la marca
  { name: 'Teal Principal', value: '#218089' },
  { name: 'Slate Oscuro', value: '#134252' },
  { name: 'Acento Rojo', value: '#ff5459' },
  
  // Azules profesionales
  { name: 'Azul Oscuro', value: '#1a3a52' },
  { name: 'Azul Medio', value: '#3b82f6' },
  { name: 'Azul Claro', value: '#60a5fa' },
  
  // Grises
  { name: 'Gris Oscuro', value: '#1f2937' },
  { name: 'Gris Medio', value: '#6b7280' },
  { name: 'Gris Claro', value: '#d1d5db' },
  
  // Adicionales
  { name: 'Blanco', value: '#ffffff' },
  { name: 'Negro', value: '#000000' },
  { name: 'Naranja', value: '#f97316' },
  { name: 'Verde', value: '#10b981' },
  { name: 'Púrpura', value: '#8b5cf6' },
  { name: 'Rosa', value: '#ec4899' },
];

export function EditableColor({ 
  id, 
  defaultColor, 
  type = 'background',
  className = '',
  children,
  // 🆕 Props para edición de iconos
  isIcon = false,
  currentIcon = '',
  onIconChange = () => {},
  // 🆕 Prop para color de fondo adicional (para iconos)
  backgroundColor = '#fff',
  // 🆕 Props para edición de enlaces/redirección
  isButton = false,
  buttonId = ''
}: EditableColorProps) {
  const { editMode, getColor, updateColor, getButtonAction, updateButtonAction } = useTemplateEditor();
  const [isEditing, setIsEditing] = useState(false);
  const [tempColor, setTempColor] = useState<string>('');
  const [customInput, setCustomInput] = useState<string>('');
  const [tempBgColor, setTempBgColor] = useState<string>(''); // 🆕 Color de fondo temporal
  const [customBgInput, setCustomBgInput] = useState<string>(''); // 🆕 Input de fondo personalizado
  const [openUpward, setOpenUpward] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPositioned, setIsPositioned] = useState(false); // Nuevo estado
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [iconSearchTerm, setIconSearchTerm] = useState(''); // 🆕 Búsqueda de iconos
  const [selectedCategory, setSelectedCategory] = useState('all'); // 🆕 Categoría seleccionada
  
  // 🆕 Estados para edición de enlaces
  const [linkType, setLinkType] = useState<'redirect' | 'phone' | 'whatsapp'>('redirect');
  const [redirectUrl, setRedirectUrl] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [whatsappNumber, setWhatsappNumber] = useState<string>('');
  const [whatsappMessage, setWhatsappMessage] = useState<string>('');
  
  const panelRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentColor = getColor(id, defaultColor);
  const currentBgColor = getColor(`${id}-bg`, backgroundColor); // 🆕 Color de fondo actual
  const currentButtonAction = isButton && buttonId ? getButtonAction(buttonId) : undefined; // 🆕 Acción del botón actual

  // 🆕 Organización de iconos por categorías
  const iconCategories = {
    all: { name: 'Todos', icons: [] as any[] },
    finance: { 
      name: 'Finanzas', 
      icons: [
        { name: 'DollarSign', Icon: DollarSign },
        { name: 'TrendingUp', Icon: TrendingUp },
        { name: 'TrendingDown', Icon: TrendingDown },
        { name: 'BarChart3', Icon: BarChart3 },
        { name: 'PieChart', Icon: PieChart },
        { name: 'LineChart', Icon: LineChart },
        { name: 'Calculator', Icon: Calculator },
        { name: 'CreditCard', Icon: CreditCard },
        { name: 'Wallet', Icon: Wallet },
        { name: 'Receipt', Icon: Receipt },
        { name: 'Coins', Icon: Coins },
        { name: 'Banknote', Icon: Banknote },
        { name: 'CircleDollarSign', Icon: CircleDollarSign },
        { name: 'Activity', Icon: Activity },
      ]
    },
    business: { 
      name: 'Negocios', 
      icons: [
        { name: 'Briefcase', Icon: Briefcase },
        { name: 'Building2', Icon: Building2 },
        { name: 'Users', Icon: Users },
        { name: 'UserCheck', Icon: UserCheck },
        { name: 'UserPlus', Icon: UserPlus },
        { name: 'Target', Icon: Target },
        { name: 'Award', Icon: Award },
        { name: 'Rocket', Icon: Rocket },
      ]
    },
    tech: { 
      name: 'Tecnología', 
      icons: [
        { name: 'Code', Icon: Code },
        { name: 'Database', Icon: Database },
        { name: 'Server', Icon: Server },
        { name: 'Cloud', Icon: Cloud },
        { name: 'Wifi', Icon: Wifi },
        { name: 'Smartphone', Icon: Smartphone },
        { name: 'Laptop', Icon: Laptop },
        { name: 'Settings', Icon: Settings },
        { name: 'Cpu', Icon: Cpu },
        { name: 'Globe', Icon: Globe },
      ]
    },
    communication: { 
      name: 'Comunicación', 
      icons: [
        { name: 'Mail', Icon: Mail },
        { name: 'Phone', Icon: Phone },
        { name: 'MessageCircle', Icon: MessageCircle },
        { name: 'Send', Icon: Send },
        { name: 'Bell', Icon: Bell },
        { name: 'Mic', Icon: Mic },
        { name: 'Video', Icon: Video },
        { name: 'Headphones', Icon: Headphones },
      ]
    },
    design: { 
      name: 'Diseño', 
      icons: [
        { name: 'Palette', Icon: Palette },
        { name: 'Pencil', Icon: Pencil },
        { name: 'Image', Icon: Image },
        { name: 'Camera', Icon: Camera },
        { name: 'Lightbulb', Icon: Lightbulb },
        { name: 'Sparkles', Icon: Sparkles },
        { name: 'Feather', Icon: Feather },
        { name: 'Layers', Icon: Layers },
        { name: 'Layout', Icon: Layout },
      ]
    },
    ecommerce: { 
      name: 'E-commerce', 
      icons: [
        { name: 'ShoppingCart', Icon: ShoppingCart },
        { name: 'ShoppingBag', Icon: ShoppingBag },
        { name: 'Package', Icon: Package },
        { name: 'Truck', Icon: Truck },
        { name: 'Gift', Icon: Gift },
        { name: 'Tag', Icon: Tag },
        { name: 'Store', Icon: Store },
      ]
    },
    security: { 
      name: 'Seguridad', 
      icons: [
        { name: 'Shield', Icon: Shield },
        { name: 'Lock', Icon: Lock },
        { name: 'Key', Icon: Key },
        { name: 'Eye', Icon: Eye },
        { name: 'EyeOff', Icon: EyeOff },
      ]
    },
    general: { 
      name: 'General', 
      icons: [
        { name: 'Star', Icon: Star },
        { name: 'Heart', Icon: Heart },
        { name: 'CheckCircle', Icon: CheckCircle },
        { name: 'Check', Icon: Check },
        { name: 'Zap', Icon: Zap },
        { name: 'Clock', Icon: Clock },
        { name: 'Calendar', Icon: Calendar },
        { name: 'MapPin', Icon: MapPin },
        { name: 'Home', Icon: Home },
        { name: 'Flag', Icon: Flag },
        { name: 'Bookmark', Icon: Bookmark },
        { name: 'ThumbsUp', Icon: ThumbsUp },
        { name: 'FileText', Icon: FileText },
        { name: 'FolderOpen', Icon: FolderOpen },
        { name: 'Archive', Icon: Archive },
        { name: 'Clipboard', Icon: Clipboard },
        { name: 'Search', Icon: Search },
        { name: 'Filter', Icon: Filter },
        { name: 'Download', Icon: Download },
        { name: 'Upload', Icon: Upload },
        { name: 'Share2', Icon: Share2 },
        { name: 'Link', Icon: Link },
        { name: 'Plus', Icon: Plus },
        { name: 'Minus', Icon: Minus },
        { name: 'Edit', Icon: Edit },
        { name: 'Trash2', Icon: Trash2 },
        { name: 'RotateCw', Icon: RotateCw },
        { name: 'Save', Icon: Save },
        { name: 'AlertCircle', Icon: AlertCircle },
        { name: 'AlertTriangle', Icon: AlertTriangle },
        { name: 'Info', Icon: Info },
        { name: 'CheckCircle2', Icon: CheckCircle2 },
        { name: 'XCircle', Icon: XCircle },
        { name: 'HelpCircle', Icon: HelpCircle },
        { name: 'ChevronRight', Icon: ChevronRight },
        { name: 'ArrowRight', Icon: ArrowRight },
        { name: 'Anchor', Icon: Anchor },
        { name: 'Aperture', Icon: Aperture },
        { name: 'Box', Icon: Box },
        { name: 'Compass', Icon: Compass },
        { name: 'Gem', Icon: Gem },
        { name: 'Map', Icon: Map },
        { name: 'Maximize', Icon: Maximize },
        { name: 'Menu', Icon: Menu },
        { name: 'Paperclip', Icon: Paperclip },
        { name: 'PlayCircle', Icon: PlayCircle },
        { name: 'Power', Icon: Power },
        { name: 'Radio', Icon: Radio },
        { name: 'Repeat', Icon: Repeat },
        { name: 'Scissors', Icon: Scissors },
        { name: 'Sliders', Icon: Sliders },
        { name: 'Square', Icon: Square },
        { name: 'Triangle', Icon: Triangle },
        { name: 'Umbrella', Icon: Umbrella },
        { name: 'Volume2', Icon: Volume2 },
        { name: 'Watch', Icon: Watch },
        { name: 'Wrench', Icon: Wrench },
        { name: 'ZoomIn', Icon: ZoomIn },
      ]
    }
  };

  // Combinar todos los iconos para la categoría "all"
  iconCategories.all.icons = Object.values(iconCategories)
    .filter(cat => cat.name !== 'Todos')
    .flatMap(cat => cat.icons);

  // Filtrar iconos basado en búsqueda y categoría
  const getFilteredIcons = () => {
    const categoryIcons = iconCategories[selectedCategory as keyof typeof iconCategories].icons;
    
    if (!iconSearchTerm) return categoryIcons;
    
    return categoryIcons.filter(icon => 
      icon.name.toLowerCase().includes(iconSearchTerm.toLowerCase())
    );
  };

  useEffect(() => {
    if (isEditing) {
      setTempColor(currentColor);
      setCustomInput(currentColor);
      setTempBgColor(currentBgColor); // 🆕 Inicializar color de fondo temporal
      setCustomBgInput(currentBgColor); // 🆕 Inicializar input de fondo
      setIsPositioned(false); // Reset al abrir
      
      // 🆕 Inicializar valores de enlace si es botón
      if (isButton && buttonId && currentButtonAction) {
        setLinkType(currentButtonAction.type);
        setRedirectUrl(currentButtonAction.redirectUrl || '');
        setPhoneNumber(currentButtonAction.phoneNumber || '');
        setWhatsappNumber(currentButtonAction.whatsappNumber || '');
        setWhatsappMessage(currentButtonAction.whatsappMessage || '');
      }
      
      // Calcular posición inicial del panel
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const viewportWidth = window.innerWidth;
        
        const panelWidth = 320;
        const panelHeight = 550; // Altura estimada del panel
        
        // Intentar posicionar a la derecha del elemento
        let initialX = rect.right + 12; // 12px a la derecha
        let initialY = rect.top;
        
        // Si se sale por la derecha, posicionar a la izquierda
        if (initialX + panelWidth > viewportWidth) {
          initialX = rect.left - panelWidth - 12; // 12px a la izquierda
        }
        
        // Si aún se sale por la izquierda, centrar horizontalmente
        if (initialX < 10) {
          initialX = (viewportWidth - panelWidth) / 2;
        }
        
        // Ajustar verticalmente si se sale de la pantalla
        if (initialY + panelHeight > viewportHeight) {
          initialY = viewportHeight - panelHeight - 20;
        }
        
        // Asegurar que no se salga por arriba
        if (initialY < 10) {
          initialY = 10;
        }
        
        setPosition({ x: initialX, y: initialY });
        
        // Marcar como posicionado después de calcular
        setTimeout(() => setIsPositioned(true), 0);
      }
    }
  }, [isEditing, currentColor, currentButtonAction]);

  // Cerrar panel al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isDragging) return; // No cerrar mientras se arrastra
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        handleCancel();
      }
    };

    if (isEditing) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isEditing, isDragging]);

  const handleStartEdit = (e: React.MouseEvent) => {
    if (!editMode) return;
    e.stopPropagation();
    
    // Verificar si el click viene de un EditableText o EditableImage
    const target = e.target as HTMLElement;
    if (target.closest('[contenteditable="true"]') || 
        target.closest('.relative.group') && 
        target.closest('.relative.group') !== containerRef.current) {
      return; // No abrir el editor de color si se está editando texto o imagen
    }
    
    setIsEditing(true);
  };

  const handleSave = () => {
    if (tempColor) {
      updateColor(id, tempColor);
    }
    if (tempBgColor) {
      updateColor(`${id}-bg`, tempBgColor);
    }
    if (isButton && buttonId) {
      const action = {
        type: linkType,
        redirectUrl: linkType === 'redirect' && redirectUrl.trim() !== '' ? redirectUrl : undefined,
        phoneNumber: linkType === 'phone' && phoneNumber.trim() !== '' ? phoneNumber : undefined,
        whatsappNumber: linkType === 'whatsapp' && whatsappNumber.trim() !== '' ? whatsappNumber : undefined,
        whatsappMessage: linkType === 'whatsapp' && whatsappMessage.trim() !== '' ? whatsappMessage : undefined,
      };
      updateButtonAction(buttonId, action);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setTempColor('');
    setCustomInput('');
    setTempBgColor('');
    setCustomBgInput('');
    setLinkType('redirect');
    setRedirectUrl('');
    setPhoneNumber('');
    setWhatsappNumber('');
    setWhatsappMessage('');
  };

  const handlePresetClick = (color: string) => {
    setTempColor(color);
    setCustomInput(color);
  };

  const handleBgPresetClick = (color: string) => { // 🆕 Handler para color de fondo
    setTempBgColor(color);
    setCustomBgInput(color);
  };

  const handleCustomInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomInput(value);
    
    // Validar si es un color válido
    if (isValidColor(value)) {
      setTempColor(value);
    }
  };

  const handleCustomBgInputChange = (e: React.ChangeEvent<HTMLInputElement>) => { // 🆕 Handler para input de fondo
    const value = e.target.value;
    setCustomBgInput(value);
    
    // Validar si es un color válido
    if (isValidColor(value)) {
      setTempBgColor(value);
    }
  };

  const isValidColor = (color: string): boolean => {
    // Validar hex, rgb, rgba, hsl, hsla
    const hexPattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    const rgbPattern = /^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/;
    const rgbaPattern = /^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)$/;
    const hslPattern = /^hsl\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*\)$/;
    const hslaPattern = /^hsla\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*,\s*[\d.]+\s*\)$/;
    
    return hexPattern.test(color) || 
           rgbPattern.test(color) || 
           rgbaPattern.test(color) ||
           hslPattern.test(color) ||
           hslaPattern.test(color);
  };

  // Manejo del arrastre
  const handleDragStart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (panelRef.current) {
      setIsDragging(true);
      // Calcular offset basado en la posición actual del panel
      setDragOffset({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    }
  };

  const handleDragMove = (e: MouseEvent) => {
    if (isDragging) {
      e.preventDefault();
      const newX = e.clientX - dragOffset.x;
      const newY = e.clientY - dragOffset.y;
      
      setPosition({ x: newX, y: newY });
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  // Agregar/remover event listeners para arrastre
  useEffect(() => {
    if (isDragging) {
      // Agregar clase al body para mantener cursor grabbing
      document.body.style.cursor = 'grabbing';
      document.body.style.userSelect = 'none';
      
      document.addEventListener('mousemove', handleDragMove);
      document.addEventListener('mouseup', handleDragEnd);
      
      return () => {
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        document.removeEventListener('mousemove', handleDragMove);
        document.removeEventListener('mouseup', handleDragEnd);
      };
    }
  }, [isDragging, dragOffset, position]);

  // Aplicar estilos dinámicos
  const dynamicStyle = type === 'background' 
    ? { 
        backgroundColor: currentColor,
        // Solo aplicar borderColor si el color NO es transparent
        ...(currentColor !== 'transparent' ? { borderColor: currentColor } : {})
      }
    : { color: currentColor };

  if (!editMode) {
    return (
      <div className={className} style={dynamicStyle}>
        {children}
      </div>
    );
  }

  return (
    <div className="relative group" ref={containerRef}>
      {/* Contenido editable */}
      <div 
        className={`${className} ${isEditing ? 'ring-2 ring-purple-500 ring-offset-2' : 'hover:ring-2 hover:ring-purple-300 hover:ring-offset-1'} transition-all cursor-pointer relative`}
        style={dynamicStyle}
        onClick={handleStartEdit}
      >
        {children}
      </div>
      
      {/* Icono de edición de color - visible en hover - AHORA CON CLICKS HABILITADOS */}
      <button 
        className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10"
        onClick={(e) => {
          e.stopPropagation();
          handleStartEdit(e as any);
        }}
        type="button"
      >
        <div className="bg-purple-500 text-white p-1.5 rounded-full shadow-lg hover:bg-purple-600 transition-colors">
          <Palette size={14} />
        </div>
      </button>

     

      {/* Panel de edición */}
      {isEditing && (
        createPortal(
          <div 
            ref={panelRef}
            className="fixed bg-white rounded-lg shadow-2xl border border-gray-200 z-[9999] min-w-[320px] max-w-[400px] transition-opacity duration-200"
            onClick={(e) => e.stopPropagation()}
            style={{ 
              left: `${position.x}px`, 
              top: `${position.y}px`,
              cursor: isDragging ? 'grabbing' : 'default',
              opacity: isPositioned ? 1 : 0
            }}
          >
            {/* Título arrastrables */}
            <div 
              className="flex items-center justify-between border-b border-gray-200 pb-2 p-4 cursor-grab active:cursor-grabbing select-none bg-gradient-to-r from-purple-50 to-purple-100 rounded-t-lg"
              onMouseDown={handleDragStart}
            >
              <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                <Palette size={16} className="text-purple-500" />
                Cambiar Color
              </h4>
              <span className="text-xs text-gray-500">
                {type === 'background' ? 'Fondo' : 'Texto'}
              </span>
            </div>

            <div className="p-4 max-h-[70vh] overflow-y-auto">
              <div className="space-y-4">
                {/* Vista previa */}
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <label className="text-xs font-medium text-gray-700 block mb-1">
                      Vista Previa
                    </label>
                    <div 
                      className="w-full h-12 rounded-lg border-2 border-gray-300 flex items-center justify-center text-sm font-medium"
                      style={type === 'background' 
                        ? { backgroundColor: tempColor || currentColor, color: '#000' }
                        : { backgroundColor: '#fff', color: tempColor || currentColor }
                      }
                    >
                      {type === 'background' ? 'Fondo' : 'Texto de ejemplo'}
                    </div>
                  </div>
                </div>

                {/* Input personalizado */}
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-1">
                    Color Personalizado (HEX, RGB, HSL)
                  </label>
                  <input
                    type="text"
                    value={customInput}
                    onChange={handleCustomInputChange}
                    placeholder="#218089 o rgb(33, 128, 137)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  {customInput && !isValidColor(customInput) && (
                    <p className="text-xs text-red-500 mt-1">
                      Formato de color inválido
                    </p>
                  )}
                </div>

                {/* Paleta de colores predefinidos */}
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-2">
                    Colores Predefinidos
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {COLOR_PRESETS.map((preset) => (
                      <button
                        key={preset.value}
                        onClick={() => handlePresetClick(preset.value)}
                        className={`w-full h-10 rounded-lg border-2 transition-all hover:scale-110 ${
                          tempColor === preset.value 
                            ? 'border-purple-500 ring-2 ring-purple-200' 
                            : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: preset.value }}
                        title={preset.name}
                      />
                    ))}
                  </div>
                </div>

                {/* 🆕 Selector de Iconos - Solo se muestra si isIcon es true */}
                {isIcon && (
                  <div className="border-t border-gray-200 pt-4">
                    <label className="text-xs font-medium text-gray-700 block mb-3">
                      Cambiar Icono
                    </label>
                    
                    {/* Barra de búsqueda */}
                    <div className="mb-3">
                      <div className="relative">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          value={iconSearchTerm}
                          onChange={(e) => setIconSearchTerm(e.target.value)}
                          placeholder="Buscar icono..."
                          className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                    
                    {/* Pestañas de categorías */}
                    <div className="mb-3 flex flex-wrap gap-1">
                      {Object.entries(iconCategories).map(([key, category]) => (
                        <button
                          key={key}
                          onClick={() => setSelectedCategory(key)}
                          className={`px-2 py-1 text-xs rounded transition-colors ${
                            selectedCategory === key
                              ? 'bg-purple-500 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {category.name}
                        </button>
                      ))}
                    </div>
                    
                    {/* Grid de iconos filtrados */}
                    <div className="grid grid-cols-6 gap-2 max-h-64 overflow-y-auto pr-1">
                      {getFilteredIcons().map(({ name, Icon }) => (
                        <button
                          key={name}
                          onClick={() => onIconChange(name)}
                          className={`w-full h-10 rounded-lg border-2 transition-all hover:scale-110 flex items-center justify-center ${
                            currentIcon === name
                              ? 'border-purple-500 bg-purple-50 ring-2 ring-purple-200'
                              : 'border-gray-300 hover:border-purple-300'
                          }`}
                          title={name}
                        >
                          <Icon size={18} className={currentIcon === name ? 'text-purple-500' : 'text-gray-600'} />
                        </button>
                      ))}
                      {getFilteredIcons().length === 0 && (
                        <div className="col-span-6 text-center py-4 text-gray-500 text-sm">
                          No se encontraron iconos
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 🆕 Editor de enlaces/redirección - Solo se muestra si isButton es true */}
                {isButton && (
                  <div className="border-t border-gray-200 pt-4">
                    <label className="text-xs font-medium text-gray-700 block mb-3">
                      Configurar Enlace
                    </label>
                    
                    {/* Pestañas de tipos de enlace */}
                    <div className="mb-3 flex flex-wrap gap-1">
                      <button
                        onClick={() => setLinkType('redirect')}
                        className={`px-2 py-1 text-xs rounded transition-colors ${
                          linkType === 'redirect'
                            ? 'bg-purple-500 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        Redirección
                      </button>
                      <button
                        onClick={() => setLinkType('phone')}
                        className={`px-2 py-1 text-xs rounded transition-colors ${
                          linkType === 'phone'
                            ? 'bg-purple-500 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        Llamada
                      </button>
                      <button
                        onClick={() => setLinkType('whatsapp')}
                        className={`px-2 py-1 text-xs rounded transition-colors ${
                          linkType === 'whatsapp'
                            ? 'bg-purple-500 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        WhatsApp
                      </button>
                    </div>
                    
                    {/* Campos de entrada según el tipo de enlace */}
                    {linkType === 'redirect' && (
                      <div>
                        <label className="text-xs font-medium text-gray-700 block mb-1">
                          URL de Redirección
                        </label>
                        <input
                          type="text"
                          value={redirectUrl}
                          onChange={(e) => setRedirectUrl(e.target.value)}
                          placeholder="https://ejemplo.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                    )}
                    {linkType === 'phone' && (
                      <div>
                        <label className="text-xs font-medium text-gray-700 block mb-1">
                          Número de Teléfono
                        </label>
                        <input
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="+52 123 456 7890"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                    )}
                    {linkType === 'whatsapp' && (
                      <div>
                        <label className="text-xs font-medium text-gray-700 block mb-1">
                          Número de WhatsApp
                        </label>
                        <input
                          type="tel"
                          value={whatsappNumber}
                          onChange={(e) => setWhatsappNumber(e.target.value)}
                          placeholder="+52 123 456 7890"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                        <label className="text-xs font-medium text-gray-700 block mb-1 mt-2">
                          Mensaje de WhatsApp
                        </label>
                        <input
                          type="text"
                          value={whatsappMessage}
                          onChange={(e) => setWhatsappMessage(e.target.value)}
                          placeholder="¡Hola! ¿Cómo estás?"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Botones de acción */}
                <div className="flex gap-2 pt-2 border-t border-gray-200">
                  <button
                    onClick={handleSave}
                    disabled={!isValidColor(customInput)}
                    className="flex-1 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    <Check size={16} />
                    Aplicar
                  </button>
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors flex items-center gap-2"
                  >
                    <X size={16} />
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      )}
    </div>
  );
}