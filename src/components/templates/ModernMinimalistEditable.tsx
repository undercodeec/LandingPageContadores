import { useState, useCallback, useEffect, useRef } from 'react';
import { 
  Check, Calculator, FileText, TrendingUp, Shield, Users, Building2, Phone, Mail, MapPin, 
  Upload, Plus, GripVertical, Printer, X,
  // Iconos adicionales para el editor
  CheckCircle, Star, Zap, Award, Target, Heart, Briefcase, Clock, DollarSign, 
  TrendingDown, BarChart3, PieChart, LineChart, CreditCard, Wallet, Receipt, 
  Coins, Banknote, CircleDollarSign, Settings, Globe, Search, Filter, Download, 
  Share2, Link, Code, Database, Server, Cloud, Wifi, Smartphone, Laptop,
  MessageCircle, Send, Bell, ThumbsUp, Eye, EyeOff, Mic, Video, Headphones,
  Lightbulb, Sparkles, Rocket, Flag, Bookmark, Tag, Image, Camera, Pencil,
  Calendar, FolderOpen, Archive, Clipboard, Lock, Key, UserCheck, UserPlus,
  ChevronRight, ArrowRight, Minus, Edit, Trash2, RotateCw, Save,
  AlertCircle, AlertTriangle, Info, CheckCircle2, XCircle, HelpCircle,
  ShoppingCart, ShoppingBag, Package, Truck, Home, Store, Gift,
  Activity, Anchor, Aperture, Box, Compass, Cpu, Feather, Gem, Layers,
  Layout, Map, Maximize, Menu, Paperclip, PlayCircle, Power, Radio, Repeat,
  Scissors, Sliders, Square, Triangle, Umbrella, Volume2, Watch, Wrench, ZoomIn
} from "lucide-react";
import { EditableText } from '../editor/EditableText';
import { EditableImage } from '../editor/EditableImage';
import { EditableColor } from '../editor/EditableColor';
import { EditableButton } from '../editor/EditableButton';
import { EditableMap } from '../editor/EditableMap';
import { DraggableSection } from '../editor/DraggableSection';
import { EditableElementWrapper } from '../editor/EditableElementWrapper';
import { WidgetRenderer } from '../editor/WidgetRenderer';
import { AddServiceModal } from '../editor/AddServiceModal';
import { AddContactModal, CustomContactInfo } from '../editor/AddContactModal';
import { CustomSectionsArea } from '../editor/CustomSectionsArea';
import { useTemplateEditor } from '../../contexts/TemplateEditorContext';
import { getWhatsAppLinkForPlan, WHATSAPP_CONFIG } from '../../lib/utils/whatsapp';
import image_dc2dc02c3ed0368fe4710d20e0a99be0f0ec08c4 from 'figma:asset/dc2dc02c3ed0368fe4710d20e0a99be0f0ec08c4.png';
import personaIcon from 'figma:asset/e3eb006a26139d3bfc7b4f75f5dd31b3597f611f.png';
import empresasIcon from 'figma:asset/8c5665948baaa16c94c0619965087d4a147f6f9e.png';
import auditoriaIcon from 'figma:asset/7b3c6b6368a9e1f5af91351f750d8eae15307583.png';
import legalesIcon from 'figma:asset/1752777d5b03629391190a6c6f02b14758212591.png';
import logoSri from 'figma:asset/c27a93e679dc2e73dc26753124ea37ff5461e5bd.png';

type SectionKey = 'header' | 'hero' | 'whychoose' | 'services' | 'pricing' | 'team' | 'testimonials' | 'contactinfo' | 'contactcta' | 'footer';

// Definir el tipo para los items de "Por qué elegirnos"
interface WhyChooseItem {
  id: string;
  icon: 'Shield' | 'TrendingUp' | 'Users' | 'Check' | 'Building2';
  title: string;
  description: string;
}

// Definir el tipo para las características de los planes
interface PlanFeature {
  id: string;
  text: string;
}

// Definir el tipo para redes sociales
interface SocialNetwork {
  id: string;
  type: string;
  url: string;
}

// Catálogo de redes sociales con SVGs y colores oficiales (Prefijo MM)
const socialNetworks = [
  {
    value: 'facebook',
    label: 'Facebook',
    color: '#1877F2',
    defaultUrl: 'https://facebook.com',
    svg: (
      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    )
  },
  {
    value: 'instagram',
    label: 'Instagram',
    color: 'linear-gradient(45deg, #833AB4, #FD1D1D, #F77737)',
    gradient: true,
    defaultUrl: 'https://instagram.com',
    svg: (
      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    )
  },
  {
    value: 'linkedin',
    label: 'LinkedIn',
    color: '#0A66C2',
    defaultUrl: 'https://linkedin.com',
    svg: (
      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    )
  },
  {
    value: 'twitter',
    label: 'Twitter/X',
    color: '#000000',
    defaultUrl: 'https://twitter.com',
    svg: (
      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    )
  },
  {
    value: 'youtube',
    label: 'YouTube',
    color: '#FF0000',
    defaultUrl: 'https://youtube.com',
    svg: (
      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    )
  },
  {
    value: 'tiktok',
    label: 'TikTok',
    color: '#000000',
    defaultUrl: 'https://tiktok.com',
    svg: (
      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
      </svg>
    )
  },
  {
    value: 'whatsapp',
    label: 'WhatsApp',
    color: '#25D366',
    defaultUrl: 'https://wa.me/',
    svg: (
      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    )
  },
  {
    value: 'telegram',
    label: 'Telegram',
    color: '#0088cc',
    defaultUrl: 'https://t.me/',
    svg: (
      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    )
  },
  {
    value: 'pinterest',
    label: 'Pinterest',
    color: '#E60023',
    defaultUrl: 'https://pinterest.com',
    svg: (
      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/>
      </svg>
    )
  }
];

export function ModernMinimalistEditable() {
  const { editMode, updateSectionOrder, changes, updateImage, updateDynamicListItems, getDynamicListItems, swapSectionLayout, getSectionLayoutSwap, addCustomService, removeCustomService, isElementDeleted, deleteElement, getButtonAction, updateButtonAction, getColor, updateServicesOrder } = useTemplateEditor();
  
  // Ref para el input file oculto
  const heroBgFileInputRef = useRef<HTMLInputElement>(null);

  // 🎯 Estados para drag & drop de columnas en secciones
  const [draggedColumn, setDraggedColumn] = useState<'left' | 'right' | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<'left' | 'right' | null>(null);

  // 🎯 Estados para drag & drop de servicios
  const [hoveredServiceIndex, setHoveredServiceIndex] = useState<number | null>(null);
  const [draggedServiceIndex, setDraggedServiceIndex] = useState<number | null>(null);
  const [dragOverServiceIndex, setDragOverServiceIndex] = useState<number | null>(null);

  // 🎯 Estado para modal de agregar servicio
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);

  // 🎯 Estado para modal de agregar información de contacto
  const [showAddContactModal, setShowAddContactModal] = useState(false);
  const [customContactItems, setCustomContactItems] = useState<CustomContactInfo[]>([]);
  const [customContactIcons, setCustomContactIcons] = useState<Record<string, string>>({});

  // 🎯 Estados para redes sociales (MM prefix - independencia absoluta)
  const defaultSocialNetworks: SocialNetwork[] = [
    { id: 'mm-social-1', type: 'facebook', url: 'https://facebook.com' },
    { id: 'mm-social-2', type: 'instagram', url: 'https://instagram.com' },
    { id: 'mm-social-3', type: 'linkedin', url: 'https://linkedin.com' },
    { id: 'mm-social-4', type: 'twitter', url: 'https://twitter.com' }
  ];
  
  const [socialNetworksList, setSocialNetworksList] = useState<SocialNetwork[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('mm-social-networks');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          return defaultSocialNetworks;
        }
      }
    }
    return defaultSocialNetworks;
  });

  const [showSocialModal, setShowSocialModal] = useState(false);
  const [newSocialType, setNewSocialType] = useState('facebook');
  const [newSocialUrl, setNewSocialUrl] = useState('');
  const [editingSocialId, setEditingSocialId] = useState<string | null>(null);

  // 💾 Guardar redes sociales en localStorage cuando cambien
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('mm-social-networks', JSON.stringify(socialNetworksList));
    }
  }, [socialNetworksList]);

  // Función para agregar/editar red social
  const handleAddSocial = () => {
    if (!newSocialUrl) return;

    if (editingSocialId) {
      // Editar red social existente
      const updatedList = socialNetworksList.map(s => 
        s.id === editingSocialId ? { ...s, type: newSocialType, url: newSocialUrl } : s
      );
      setSocialNetworksList(updatedList);
      setEditingSocialId(null);
    } else {
      // Agregar nueva red social
      const newSocial: SocialNetwork = {
        id: `mm-social-${Date.now()}`,
        type: newSocialType,
        url: newSocialUrl
      };
      setSocialNetworksList([...socialNetworksList, newSocial]);
    }
    
    setShowSocialModal(false);
    setNewSocialUrl('');
  };

  const handleEditSocial = (social: SocialNetwork) => {
    setEditingSocialId(social.id);
    setNewSocialType(social.type);
    setNewSocialUrl(social.url);
    setShowSocialModal(true);
  };

  const handleDeleteSocial = (id: string) => {
    setSocialNetworksList(socialNetworksList.filter(s => s.id !== id));
  };

  // Función para eliminar contacto personalizado
  const handleRemoveCustomContact = (id: string) => {
    setCustomContactItems(customContactItems.filter(item => item.id !== id));
  };

  // Función para cambiar icono de contacto personalizado
  const handleCustomContactIconChange = (id: string, iconName: string) => {
    setCustomContactIcons(prev => ({
      ...prev,
      [id]: iconName
    }));
  };

  // 🎯 Estados para iconos de contacto
  const [phoneIcon, setPhoneIcon] = useState('Phone');
  const [emailIcon, setEmailIcon] = useState('Mail');
  const [addressIcon, setAddressIcon] = useState('MapPin');

  // 🎯 Estado para el orden de servicios - MM prefix para independencia
  const defaultServicesOrder = ['mm-finanzas', 'mm-empresas', 'mm-auditoria', 'mm-declaraciones', 'mm-consultoria', 'mm-capacitacion'];
  const [servicesOrder, setServicesOrder] = useState<string[]>(() => {
    const savedOrder = changes.servicesOrder;
    // Si hay un orden guardado y ALGÚN servicio tiene prefijo mm-, usarlo
    if (savedOrder && savedOrder.length > 0 && savedOrder.some(id => id.startsWith('mm-'))) {
      // Filtrar solo los que aún existen (predefinidos o personalizados válidos)
      const validCustomIds = changes.customServices.map(s => s.id);
      return savedOrder.filter(id => 
        id.startsWith('mm-') || validCustomIds.includes(id)
      );
    }
    // Si no hay orden guardado, usar el orden por defecto + servicios personalizados
    return [...defaultServicesOrder, ...changes.customServices.map(s => s.id)];
  });

  // 🎯 Funciones para drag and drop de servicios
  const handleServiceDragStart = (index: number) => (e: React.DragEvent) => {
    if (!editMode) {
      e.preventDefault();
      return;
    }
    
    e.stopPropagation();
    setDraggedServiceIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index.toString());
    
    // Agregar una imagen fantasma personalizada
    const dragImage = document.createElement('div');
    dragImage.style.position = 'absolute';
    dragImage.style.top = '-1000px';
    dragImage.style.padding = '20px';
    dragImage.style.background = 'linear-gradient(to right, #134252, #218089)';
    dragImage.style.color = 'white';
    dragImage.style.borderRadius = '12px';
    dragImage.style.fontWeight = 'bold';
    dragImage.textContent = '🔄 Moviendo servicio...';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleServiceDragOver = (index: number) => (e: React.DragEvent) => {
    if (!editMode || draggedServiceIndex === null || draggedServiceIndex === index) return;
    
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';
    setDragOverServiceIndex(index);
  };

  const handleServiceDragLeave = (e: React.DragEvent) => {
    e.stopPropagation();
    setDragOverServiceIndex(null);
  };

  const handleServiceDrop = (dropIndex: number) => (e: React.DragEvent) => {
    if (!editMode || draggedServiceIndex === null || draggedServiceIndex === dropIndex) return;
    
    e.preventDefault();
    e.stopPropagation();
    
    // Trabajar con el array completo actual
    const newOrder = [...servicesOrder];
    const [draggedItem] = newOrder.splice(draggedServiceIndex, 1);
    newOrder.splice(dropIndex, 0, draggedItem);
    
    // Guardar el orden completo (predefinidos + personalizados)
    setServicesOrder(newOrder);
    updateServicesOrder(newOrder);
    setDraggedServiceIndex(null);
    setDragOverServiceIndex(null);
  };

  const handleServiceDragEnd = (e: React.DragEvent) => {
    e.stopPropagation();
    setDraggedServiceIndex(null);
    setDragOverServiceIndex(null);
  };

  // 🎯 Sincronizar orden de servicios cuando se agreguen nuevos servicios personalizados
  useEffect(() => {
    // Obtener servicios personalizados nuevos que no estén en el orden actual
    const newCustomIds = changes.customServices
      .map(s => s.id)
      .filter(id => !servicesOrder.includes(id));
    
    if (newCustomIds.length > 0) {
      // Agregar los nuevos servicios al final del orden
      const updatedOrder = [...servicesOrder, ...newCustomIds];
      setServicesOrder(updatedOrder);
      // Solo actualizar si realmente hay cambios
      if (JSON.stringify(updatedOrder) !== JSON.stringify(changes.servicesOrder)) {
        updateServicesOrder(updatedOrder);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [changes.customServices.length]); // Solo cuando cambia la cantidad, no todo el array

  // Sincronizar con cambios externos del contexto
  useEffect(() => {
    if (changes.servicesOrder && changes.servicesOrder.length > 0 && changes.servicesOrder.some(id => id.startsWith('mm-'))) {
      const validCustomIds = changes.customServices.map(s => s.id);
      const validOrder = changes.servicesOrder.filter(id => 
        id.startsWith('mm-') || validCustomIds.includes(id)
      );
      setServicesOrder(validOrder);
    }
  }, [changes.servicesOrder]);

  // 🎯 Estado para los iconos de los planes de precios
  const [pricingIcons, setPricingIcons] = useState({
    plan1: 'Shield',
    plan2: 'Building2',
    plan3: 'Users'
  });

  // 🎯 Estados para las características de cada plan
  const [plan1Features, setPlan1Features] = useState<PlanFeature[]>(() => {
    const saved = getDynamicListItems('plan1-features');
    return saved.length > 0 ? saved : [
      { id: 'plan1-feat-0', text: 'Auditoría de estados financieros' },
      { id: 'plan1-feat-1', text: 'Revisión de controles internos' },
      { id: 'plan1-feat-2', text: 'Informe detallado de hallazgos' },
      { id: 'plan1-feat-3', text: 'Recomendaciones de mejora' },
      { id: 'plan1-feat-4', text: 'Cumplimiento normativo' }
    ];
  });

  const [plan2Features, setPlan2Features] = useState<PlanFeature[]>(() => {
    const saved = getDynamicListItems('plan2-features');
    return saved.length > 0 ? saved : [
      { id: 'plan2-feat-0', text: 'Contabilidad mensual completa' },
      { id: 'plan2-feat-1', text: 'Declaraciones de impuestos' },
      { id: 'plan2-feat-2', text: 'Anexos y reportes SRI' },
      { id: 'plan2-feat-3', text: 'Asesoría tributaria ilimitada' },
      { id: 'plan2-feat-4', text: 'Análisis financiero mensual' },
      { id: 'plan2-feat-5', text: 'Soporte prioritario' }
    ];
  });

  const [plan3Features, setPlan3Features] = useState<PlanFeature[]>(() => {
    const saved = getDynamicListItems('plan3-features');
    return saved.length > 0 ? saved : [
      { id: 'plan3-feat-0', text: 'Facturación electrónica' },
      { id: 'plan3-feat-1', text: 'Declaraciones básicas' },
      { id: 'plan3-feat-2', text: 'Anexo transaccional' },
      { id: 'plan3-feat-3', text: 'Asesoría contable mensual' },
      { id: 'plan3-feat-4', text: 'Revisión de gastos' }
    ];
  });

  // Sincronizar características con el contexto
  useEffect(() => {
    updateDynamicListItems('plan1-features', plan1Features);
  }, [plan1Features]);

  useEffect(() => {
    updateDynamicListItems('plan2-features', plan2Features);
  }, [plan2Features]);

  useEffect(() => {
    updateDynamicListItems('plan3-features', plan3Features);
  }, [plan3Features]);

  // 🎯 Estado para los items dinámicos de "Por qué elegirnos"
  const defaultWhyChooseItems: WhyChooseItem[] = [
    {
      id: 'whychoose-0',
      icon: 'Shield',
      title: 'Gestión Contable & Tributaria',
      description: 'Manejo integral de tu contabilidad cumpliendo todas las normativas vigentes del SRI.'
    },
    {
      id: 'whychoose-1',
      icon: 'TrendingUp',
      title: 'Análisis Financiero Estratégico',
      description: 'Reportes financieros detallados que te ayudan a tomar decisiones informadas para crecer.'
    },
    {
      id: 'whychoose-2',
      icon: 'Users',
      title: 'Asesoría Personalizada',
      description: 'Atención directa con expertos que entienden las necesidades específicas de tu industria.'
    }
  ];

  // Cargar items guardados o usar los predeterminados (solo en el montaje inicial)
  const [whyChooseItems, setWhyChooseItems] = useState<WhyChooseItem[]>(() => {
    const savedItems = getDynamicListItems('whychoose');
    return savedItems.length > 0 ? savedItems : defaultWhyChooseItems;
  });

  // Sincronizar cambios con el contexto (sin incluir la función en las dependencias)
  useEffect(() => {
    updateDynamicListItems('whychoose', whyChooseItems);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [whyChooseItems]);

  // Función para obtener el componente de icono
  const getIconComponent = (iconName: string) => {
    const icons = {
      // Iconos originales
      Shield,
      TrendingUp,
      Users,
      Check,
      Building2,
      // Finanzas
      DollarSign,
      TrendingDown,
      BarChart3,
      PieChart,
      LineChart,
      Calculator,
      CreditCard,
      Wallet,
      Receipt,
      FileText,
      Coins,
      Banknote,
      CircleDollarSign,
      Activity,
      // Negocios
      Briefcase,
      UserCheck,
      UserPlus,
      Target,
      Award,
      Rocket,
      // Tecnología
      Code,
      Database,
      Server,
      Cloud,
      Wifi,
      Smartphone,
      Laptop,
      Settings,
      Cpu,
      Globe,
      // Comunicación
      Mail,
      Phone,
      MessageCircle,
      Send,
      Bell,
      Mic,
      Video,
      Headphones,
      Printer,
      // Diseño
      Palette: Image, // Palette no está en los imports, usar Image como fallback
      Pencil,
      Image,
      Camera,
      Lightbulb,
      Sparkles,
      Feather,
      Layers,
      Layout,
      // E-commerce
      ShoppingCart,
      ShoppingBag,
      Package,
      Truck,
      Gift,
      Tag,
      Store,
      // Seguridad
      Lock,
      Key,
      Eye,
      EyeOff,
      // General
      Star,
      Heart,
      CheckCircle,
      Zap,
      Clock,
      Calendar,
      MapPin,
      Home,
      Flag,
      Bookmark,
      ThumbsUp,
      FolderOpen,
      Archive,
      Clipboard,
      Search,
      Filter,
      Download,
      Upload,
      Share2,
      Link,
      Plus,
      Minus,
      Edit,
      Trash2,
      RotateCw,
      Save,
      AlertCircle,
      AlertTriangle,
      Info,
      CheckCircle2,
      XCircle,
      HelpCircle,
      ChevronRight,
      ArrowRight,
      Anchor,
      Aperture,
      Box,
      Compass,
      Gem,
      Map,
      Maximize,
      Menu,
      Paperclip,
      PlayCircle,
      Power,
      Radio,
      Repeat,
      Scissors,
      Sliders,
      Square,
      Triangle,
      Umbrella,
      Volume2,
      Watch,
      Wrench,
      ZoomIn,
      GripVertical
    };
    return icons[iconName as keyof typeof icons] || Shield;
  };

  // Función para eliminar un item
  const removeWhyChooseItem = (itemId: string) => {
    setWhyChooseItems(prev => prev.filter(item => item.id !== itemId));
  };

  // Función para agregar un nuevo item
  const addWhyChooseItem = () => {
    const icons: Array<WhyChooseItem['icon']> = ['Shield', 'TrendingUp', 'Users', 'Check', 'Building2'];
    const randomIcon = icons[Math.floor(Math.random() * icons.length)];
    
    const newItem: WhyChooseItem = {
      id: `whychoose-${Date.now()}`,
      icon: randomIcon,
      title: 'Nuevo Beneficio',
      description: 'Describe aquí el nuevo beneficio de tu servicio.'
    };
    
    setWhyChooseItems(prev => [...prev, newItem]);
  };

  // 🎯 Funciones para características de planes
  const removePlan1Feature = (featureId: string) => {
    setPlan1Features(prev => prev.filter(f => f.id !== featureId));
  };

  const addPlan1Feature = () => {
    const newId = `plan1-feat-${Date.now()}`;
    setPlan1Features(prev => [...prev, { id: newId, text: 'Nueva característica' }]);
  };

  const removePlan2Feature = (featureId: string) => {
    setPlan2Features(prev => prev.filter(f => f.id !== featureId));
  };

  const addPlan2Feature = () => {
    const newId = `plan2-feat-${Date.now()}`;
    setPlan2Features(prev => [...prev, { id: newId, text: 'Nueva característica' }]);
  };

  const removePlan3Feature = (featureId: string) => {
    setPlan3Features(prev => prev.filter(f => f.id !== featureId));
  };

  const addPlan3Feature = () => {
    const newId = `plan3-feat-${Date.now()}`;
    setPlan3Features(prev => [...prev, { id: newId, text: 'Nueva característica' }]);
  };

  // 🎯 Handlers para drag & drop de columnas
  const handleColumnDragStart = (column: 'left' | 'right') => (e: React.DragEvent) => {
    if (!editMode) return;
    setDraggedColumn(column);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('column', column);
    
    // Imagen fantasma invisible
    const dragImage = document.createElement('div');
    dragImage.style.opacity = '0';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleColumnDragOver = (column: 'left' | 'right') => (e: React.DragEvent) => {
    if (!editMode || !draggedColumn || draggedColumn === column) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverColumn(column);
  };

  const handleColumnDragLeave = (e: React.DragEvent) => {
    const relatedTarget = e.relatedTarget as HTMLElement;
    if (!relatedTarget || !(e.currentTarget as HTMLElement).contains(relatedTarget)) {
      setDragOverColumn(null);
    }
  };

  const handleColumnDrop = (column: 'left' | 'right') => (e: React.DragEvent) => {
    if (!editMode || !draggedColumn || draggedColumn === column) return;
    e.preventDefault();
    
    // Intercambiar columnas
    swapSectionLayout('whychoose');
    
    setDraggedColumn(null);
    setDragOverColumn(null);
  };

  const handleColumnDragEnd = () => {
    setDraggedColumn(null);
    setDragOverColumn(null);
  };

  // ��� Handler para navegación suave dentro de la plantilla
  const handleSmoothScroll = useCallback((e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, []);

  // 🆕 Handler para acciones de botones (redirección, teléfono, WhatsApp)
  const handleButtonAction = useCallback((e: React.MouseEvent<HTMLAnchorElement>, buttonId: string, defaultAction?: () => void) => {
    const action = getButtonAction(buttonId);
    
    if (!action) {
      // Si no hay acción personalizada, ejecutar la acción por defecto
      if (defaultAction) {
        defaultAction();
      }
      return;
    }

    switch (action.type) {
      case 'redirect':
        if (action.redirectUrl && action.redirectUrl.trim() !== '') {
          // Si hay URL personalizada, abrir en nueva pestaña
          e.preventDefault();
          e.stopPropagation();
          window.open(action.redirectUrl, '_blank', 'noopener,noreferrer');
        } else {
          // Si no hay URL, usar la acción por defecto (scroll interno)
          if (defaultAction) {
            defaultAction();
          }
        }
        break;
      case 'phone':
        e.preventDefault();
        e.stopPropagation();
        if (action.phoneNumber) {
          window.location.href = `tel:${action.phoneNumber}`;
        }
        break;
      case 'whatsapp':
        e.preventDefault();
        e.stopPropagation();
        if (action.whatsappNumber) {
          const message = action.whatsappMessage ? encodeURIComponent(action.whatsappMessage) : '';
          const whatsappUrl = `https://wa.me/${action.whatsappNumber.replace(/[^0-9]/g, '')}${message ? `?text=${message}` : ''}`;
          window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        }
        break;
    }
  }, [getButtonAction]);

  // 🆕 Función para obtener el href dinámico basado en la acción guardada
  const getButtonHref = useCallback((buttonId: string, defaultHref: string): string => {
    const action = getButtonAction(buttonId);
    
    if (!action) {
      return defaultHref;
    }

    switch (action.type) {
      case 'redirect':
        return (action.redirectUrl && action.redirectUrl.trim() !== '') ? action.redirectUrl : defaultHref;
      case 'phone':
        return action.phoneNumber ? `tel:${action.phoneNumber}` : defaultHref;
      case 'whatsapp':
        if (action.whatsappNumber) {
          const message = action.whatsappMessage ? encodeURIComponent(action.whatsappMessage) : '';
          return `https://wa.me/${action.whatsappNumber.replace(/[^0-9]/g, '')}${message ? `?text=${message}` : ''}`;
        }
        return defaultHref;
      default:
        return defaultHref;
    }
  }, [getButtonAction]);

  const [sectionOrder, setSectionOrder] = useState<SectionKey[]>([
    'header',
    'hero',
    'whychoose',
    'services',
    'pricing',
    'team',
    'testimonials',
    'contactinfo',
    'contactcta',
    'footer',
  ]);

  // Estado para configuración de WhatsApp
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState('593999999999');
  const [whatsappMessage, setWhatsappMessage] = useState('Hola, me interesa obtener información sobre sus servicios contables.');

  // ✅ NUEVO: Cargar el orden guardado desde el contexto al montar el componente
  useEffect(() => {
    if (changes.sectionOrder.length > 0) {
      console.log('📋 Cargando orden guardado de secciones:', changes.sectionOrder);
      setSectionOrder(changes.sectionOrder as SectionKey[]);
    }
  }, []); // Solo ejecutar al montar

  // ✅ NUEVO: Cargar configuración guardada de WhatsApp al abrir el modal
  useEffect(() => {
    if (showWhatsAppModal) {
      const savedAction = getButtonAction('mm-whatsapp-fab-button');
      if (savedAction && savedAction.type === 'whatsapp') {
        setWhatsappNumber(savedAction.whatsappNumber || '593999999999');
        setWhatsappMessage(savedAction.whatsappMessage || 'Hola, me interesa obtener información sobre sus servicios contables.');
      }
    }
  }, [showWhatsAppModal, getButtonAction]);

  // Función para manejar el click del botón de WhatsApp
  const handleWhatsApp = () => {
    if (editMode) {
      // En modo edición, abrir el modal de configuración
      setShowWhatsAppModal(true);
    } else {
      // En modo normal, abrir WhatsApp con la configuración guardada
      const savedAction = getButtonAction('mm-whatsapp-fab-button');
      const number = savedAction?.whatsappNumber || whatsappNumber;
      const message = savedAction?.whatsappMessage || whatsappMessage;
      const encodedMessage = message ? encodeURIComponent(message) : '';
      const url = `https://wa.me/${number.replace(/[^0-9]/g, '')}${encodedMessage ? `?text=${encodedMessage}` : ''}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const moveSection = useCallback((dragIndex: number, hoverIndex: number) => {
    setSectionOrder((prevOrder) => {
      const newOrder = [...prevOrder];
      const [movedSection] = newOrder.splice(dragIndex, 1);
      newOrder.splice(hoverIndex, 0, movedSection);
      
      // ✅ NUEVO: Registrar el cambio en el contexto
      updateSectionOrder(newOrder);
      
      return newOrder;
    });
  }, [updateSectionOrder]);

  // Handler para cambiar la imagen de fondo del hero
  const handleHeroBgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validar que sea imagen
    if (!file.type.startsWith('image/')) {
      alert('Por favor selecciona un archivo de imagen válido');
      return;
    }

    // Validar tamaño (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('La imagen no debe superar los 5MB');
      return;
    }

    // Convertir el archivo a Data URL (base64) para que se pueda mostrar
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        // Actualizar la imagen en el contexto con el data URL
        updateImage('hero-bg', dataUrl, file);
        console.log('✅ Imagen de fondo del hero actualizada:', {
          fileSize: file.size,
          fileType: file.type,
          dataUrlLength: dataUrl.length
        });
        
        // Resetear el input para permitir seleccionar la misma imagen de nuevo si es necesario
        if (heroBgFileInputRef.current) {
          heroBgFileInputRef.current.value = '';
        }
      }
    };
    reader.onerror = (error) => {
      console.error('❌ Error al leer la imagen:', error);
      alert('Error al cargar la imagen. Por favor intenta de nuevo.');
    };
    reader.readAsDataURL(file);
  };

  const renderSection = (sectionId: SectionKey, index: number) => {
    const sectionComponents: Record<SectionKey, JSX.Element> = {
      header: (
        <header className={`bg-white border-b border-gray-200 fixed left-0 right-0 z-40 ${editMode ? 'top-28' : 'top-16'}`}>
            <div className="container mx-auto p-[16px]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <EditableImage
                    id="mm-logo"
                    defaultUrl={logoSri}
                    alt="El Contador EC Logo"
                    className="w-50 h-12 object-contain"
                    allowResize={true}
                    maxWidth={500}
                    maxHeight={500}
                  />
                </div>
                <nav className="hidden md:flex items-center gap-8">
                  <a 
                    href="#mm-inicio" 
                    onClick={(e) => handleSmoothScroll(e, 'mm-inicio')}
                    className="text-gray-700 hover:text-[#218089] transition-colors cursor-pointer"
                  >
                    <EditableText id="mm-nav-inicio" defaultContent="Inicio" />
                  </a>
                  <a 
                    href="#mm-servicios" 
                    onClick={(e) => handleSmoothScroll(e, 'mm-servicios')}
                    className="text-gray-700 hover:text-[#218089] transition-colors cursor-pointer"
                  >
                    <EditableText id="mm-nav-servicios" defaultContent="Servicios" />
                  </a>
                  <a 
                    href="#mm-precios" 
                    onClick={(e) => handleSmoothScroll(e, 'mm-precios')}
                    className="text-gray-700 hover:text-[#218089] transition-colors cursor-pointer"
                  >
                    <EditableText id="mm-nav-precios" defaultContent="Precios" />
                  </a>
                  <a 
                    href="#mm-equipo" 
                    onClick={(e) => handleSmoothScroll(e, 'mm-equipo')}
                    className="text-gray-700 hover:text-[#218089] transition-colors cursor-pointer"
                  >
                    <EditableText id="mm-nav-equipo" defaultContent="Equipo" />
                  </a>
                  <EditableColor id="mm-nav-cta-bg" defaultColor="#218089" type="background" className="px-6 py-2 rounded-full hover:bg-[#134252] transition-colors">
                    <a 
                      href="#mm-contacto" 
                      onClick={(e) => handleSmoothScroll(e, 'mm-contacto')}
                      className="text-white cursor-pointer"
                    >
                      <EditableText id="mm-nav-contactar" defaultContent="Contactar" hideStyleIcon={true} />
                    </a>
                  </EditableColor>
                </nav>
              </div>
            </div>
          </header>
      ),
      hero: (
        <section id="mm-inicio" className="relative h-[600px] flex items-center justify-center text-center overflow-hidden">
          {/* Imagen de fondo editable */}
          <div className="absolute inset-0 w-full h-full">
            <EditableImage
              id="mm-hero-bg"
              defaultUrl="https://images.unsplash.com/photo-1565688527174-775059ac429c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwdGVhbSUyMHByb2Zlc3Npb25hbCUyMG9mZmljZXxlbnwxfHx8fDE3NjYwODUwNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Equipo profesional de contadores"
              className="w-full h-full object-cover"
              isBackground={true}
            />
          </div>
          {/* Overlay oscuro */}
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          {/* Contenido del hero */}
          <div className="relative z-20 container mx-auto px-4 text-white">
            <EditableElementWrapper elementId="mm-hero-badge" elementType="text">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <Calculator className="size-5" />
                <span className="text-sm">
                  <EditableText id="mm-hero-badge" defaultContent="Servicios Contables Profesionales" />
                </span>
              </div>
            </EditableElementWrapper>
            <WidgetRenderer afterElementId="mm-hero-badge" />
            
            <EditableElementWrapper elementId="mm-hero-title" elementType="text">
              <h1 className="text-5xl md:text-6xl mb-6 max-w-4xl mx-auto">
                <EditableText id="mm-hero-title" defaultContent="El Contador EC" />
              </h1>
            </EditableElementWrapper>
            <WidgetRenderer afterElementId="mm-hero-title" />
            
            <EditableElementWrapper elementId="mm-hero-subtitle-wrapper" elementType="text">
              <EditableText 
                id="mm-hero-subtitle" 
                defaultContent="Asesoría contable y tributaria confiable para hacer crecer tu negocio"
                tag="p"
                className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto opacity-95"
              />
            </EditableElementWrapper>
            <WidgetRenderer afterElementId="mm-hero-subtitle-wrapper" />
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center" key={`hero-buttons-${changes.changeTimestamp}`}>
              <EditableElementWrapper elementId="mm-hero-cta1-wrapper" elementType="button" disableAddMenu={true}>
                <EditableColor id="mm-hero-cta1-bg" defaultColor="#ffffff" type="background" className="px-8 py-4 rounded-full hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2" isButton={true} buttonId="mm-hero-cta1-action">
                  <EditableColor id="mm-hero-cta1-text" defaultColor="#218089" type="text">
                    <a 
                      href={getButtonHref('mm-hero-cta1-action', '#mm-contacto')}
                      onClick={(e) => handleButtonAction(e, 'mm-hero-cta1-action', () => handleSmoothScroll(e, 'mm-contacto'))}
                      className="cursor-pointer"
                    >
                      <span>
                        <EditableText id="mm-hero-cta1" defaultContent="Solicitar Consultoría" hideStyleIcon={true} />
                      </span>
                    </a>
                  </EditableColor>
                </EditableColor>
              </EditableElementWrapper>
              
              {(() => {
                // Verificar si hay un color personalizado guardado para el botón
                const currentBgColor = getColor('mm-hero-cta2-bg', 'transparent');
                const hasCustomColor = currentBgColor !== 'transparent';
                const borderClass = hasCustomColor ? '' : 'border-white';
                const hoverClass = hasCustomColor ? '' : 'hover:bg-white/10';
                
                return (
                  <EditableElementWrapper elementId="mm-hero-cta2-wrapper" elementType="button" disableAddMenu={true}>
                    <EditableColor 
                      id="mm-hero-cta2-bg" 
                      defaultColor="transparent" 
                      type="background" 
                      className={`rounded-full inline-flex border-2 ${borderClass}`}
                      isButton={true} 
                      buttonId="mm-hero-cta2-action"
                    >
                      <a 
                        href={getButtonHref('mm-hero-cta2-action', '#mm-precios')}
                        onClick={(e) => handleButtonAction(e, 'mm-hero-cta2-action', () => handleSmoothScroll(e, 'mm-precios'))}
                        className={`bg-transparent text-white px-8 py-4 rounded-full ${hoverClass} transition-colors inline-flex items-center justify-center gap-2 cursor-pointer w-full`}
                      >
                        <span>
                          <EditableText id="mm-hero-cta2" defaultContent="Ver Planes" />
                        </span>
                      </a>
                    </EditableColor>
                  </EditableElementWrapper>
                );
              })()}
            </div>
            
            {/* Botón para cambiar imagen de fondo - Solo visible en modo editor */}
            {editMode && (
              <>
                {/* Input file oculto */}
                <input
                  ref={heroBgFileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleHeroBgChange}
                  className="hidden"
                />
                {/* Botón visible */}
                <button
                  onClick={() => heroBgFileInputRef.current?.click()}
                  className="mt-6 bg-[rgba(255,255,255,0.21)] hover:bg-blue-700 text-white px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-105"
                >
                  <Upload className="size-5" />
                  <span>Cambiar Imagen de Fondo</span>
                </button>
              </>
            )}
          </div>
        </section>
      ),
      whychoose: (
        <section className="p-[0px] bg-gray-50">
            <div className="container mx-auto px-4 py-20">
              <div className={`grid md:grid-cols-2 gap-12 items-center ${getSectionLayoutSwap('whychoose') ? 'md:flex md:flex-row-reverse' : ''}`}>
                <div 
                  className={`relative transition-all group ${
                    editMode 
                      ? `cursor-move border-2 rounded-lg p-4 ${
                          draggedColumn === 'left' ? 'opacity-50' : ''
                        } ${
                          dragOverColumn === 'left' ? 'border-purple-500 bg-purple-50 scale-105' : 'border-gray-300'
                        }` 
                      : ''
                  }`}
                  draggable={editMode}
                  onDragStart={handleColumnDragStart('left')}
                  onDragOver={handleColumnDragOver('left')}
                  onDragLeave={handleColumnDragLeave}
                  onDrop={handleColumnDrop('left')}
                  onDragEnd={handleColumnDragEnd}
                >
                  {/* Indicador de arrastre */}
                  {editMode && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <GripVertical size={14} />
                      Arrastra para intercambiar
                    </div>
                  )}
                  <EditableImage
                    id="mm-whychoose-image"
                    defaultUrl={image_dc2dc02c3ed0368fe4710d20e0a99be0f0ec08c4}
                    alt="Contador profesional"
                    className="relative rounded-2xl w-full"
                    allowResize={true}
                    maxWidth={800}
                    maxHeight={800}
                  />
                </div>
                <div 
                  className={`relative transition-all group ${
                    editMode 
                      ? `cursor-move border-2 rounded-lg p-4 ${
                          draggedColumn === 'right' ? 'opacity-50' : ''
                        } ${
                          dragOverColumn === 'right' ? 'border-purple-500 bg-purple-50 scale-105' : 'border-gray-300'
                        }` 
                      : ''
                  }`}
                  draggable={editMode}
                  onDragStart={handleColumnDragStart('right')}
                  onDragOver={handleColumnDragOver('right')}
                  onDragLeave={handleColumnDragLeave}
                  onDrop={handleColumnDrop('right')}
                  onDragEnd={handleColumnDragEnd}
                >
                  {/* Indicador de arrastre */}
                  {editMode && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <GripVertical size={14} />
                      Arrastra para intercambiar
                    </div>
                  )}
                  <EditableElementWrapper elementId="mm-whychoose-title-wrapper" elementType="text">
                    <EditableColor id="mm-whychoose-title-color" defaultColor="#134252" type="text">
                      <h2 className="text-4xl mb-6">
                        <EditableText id="mm-whychoose-title" defaultContent="¿Por qué elegir El Contador EC?" hideStyleIcon={true} />
                      </h2>
                    </EditableColor>
                  </EditableElementWrapper>
                  <WidgetRenderer afterElementId="mm-whychoose-title-wrapper" />
                  
                  <EditableElementWrapper elementId="mm-whychoose-description-wrapper" elementType="text">
                    <p className="text-gray-600 mb-8">
                      <EditableText id="mm-whychoose-description" defaultContent="Somos un equipo de profesionales comprometidos con el éxito financiero de tu empresa, brindando soluciones contables personalizadas y confiables." tag="span" />
                    </p>
                  </EditableElementWrapper>
                  <WidgetRenderer afterElementId="mm-whychoose-description-wrapper" />
                  
                  <div className="space-y-6">
                    {/* Renderizar items dinámicamente */}
                    {whyChooseItems.map((item, index) => {
                      const IconComponent = getIconComponent(item.icon);
                      return (
                        <div key={item.id}>
                          <EditableElementWrapper 
                            elementId={item.id} 
                            elementType="text"
                            onDelete={() => removeWhyChooseItem(item.id)}
                          >
                            <div className="flex gap-4">
                              <EditableColor 
                                id={`mm-whychoose-icon-bg-${index}`} 
                                defaultColor="#218089" 
                                type="background"
                                isIcon={true}
                                currentIcon={item.icon}
                                onIconChange={(iconName) => {
                                  setWhyChooseItems(prev => prev.map(it => 
                                    it.id === item.id ? { ...it, icon: iconName } : it
                                  ));
                                }}
                              >
                                <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center">
                                  <IconComponent className="size-6 text-white" />
                                </div>
                              </EditableColor>
                              <div>
                                <EditableColor id={`mm-whychoose-item-title-color-${index}`} defaultColor="#134252" type="text">
                                  <h3 className="text-lg mb-2">
                                    <EditableText id={`mm-whychoose-item-title-${index}`} defaultContent={item.title} hideStyleIcon={true} />
                                  </h3>
                                </EditableColor>
                                <p className="text-gray-600 text-sm">
                                  <EditableText id={`mm-whychoose-item-desc-${index}`} defaultContent={item.description} />
                                </p>
                              </div>
                            </div>
                          </EditableElementWrapper>
                          <WidgetRenderer afterElementId={item.id} />
                        </div>
                      );
                    })}
                    
                    {/* Botón para agregar nuevo item - Solo visible en modo editor */}
                    {editMode && (
                      <button
                        onClick={addWhyChooseItem}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-[#218089] rounded-lg text-[#218089] hover:bg-[#218089]/10 transition-colors group"
                      >
                        <Plus className="size-5 group-hover:scale-110 transition-transform" />
                        <span className="font-medium">Agregar Beneficio</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
      ),
      services: (
        <section id="mm-servicios" className="py-20 m-[0px] bg-white">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <EditableElementWrapper elementId="mm-services-title" elementType="text">
                  <EditableColor id="mm-services-title-color" defaultColor="#134252" type="text">
                    <h2 className="text-4xl mb-4">
                      <EditableText id="mm-services-title" defaultContent="Soluciones Contables para Personas, Empresas y Auditorías" hideStyleIcon={true} />
                    </h2>
                  </EditableColor>
                </EditableElementWrapper>
                <WidgetRenderer afterElementId="mm-services-title" />
                
                <EditableElementWrapper elementId="mm-services-subtitle" elementType="text">
                  <p className="text-gray-600 max-w-3xl mx-auto">
                    <EditableText id="mm-services-subtitle" defaultContent="Ofrecemos servicios integrales adaptados a cada etapa de tu negocio" tag="span" />
                  </p>
                </EditableElementWrapper>
                <WidgetRenderer afterElementId="mm-services-subtitle" />
              </div>

              {/* Indicador de ayuda - solo en modo edición */}
              {editMode && draggedServiceIndex === null && (
                <div className="mb-6 flex justify-center">
                  <div className="flex items-center gap-2 bg-gradient-to-r from-[#134252] to-[#218089] text-white px-4 py-2 rounded-lg shadow-md">
                    <GripVertical size={18} className="animate-pulse" />
                    <span className="text-sm font-medium">Arrastra las tarjetas para reordenar</span>
                  </div>
                </div>
              )}

              {/* Indicador mientras se arrastra */}
              {draggedServiceIndex !== null && (
                <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-none">
                  <div className="bg-gradient-to-r from-[#134252] to-[#218089] text-white px-6 py-3 rounded-lg shadow-2xl animate-bounce">
                    <div className="flex items-center gap-3">
                      <GripVertical size={24} className="animate-pulse" />
                      <span className="font-bold text-lg">
                        Suelta en otra tarjeta para reordenar
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
                {/* Renderizar servicios en el orden personalizado */}
                {(() => {
                  // Diccionario de servicios predefinidos con prefijo mm-
                  const serviceConfigs: Record<string, any> = {
                    'mm-finanzas': { id: 'finanzas', title: 'Finanzas', description: 'Gestión financiera completa con reportes mensuales, análisis de flujo de caja y proyecciones.', image: personaIcon },
                    'mm-empresas': { id: 'empresas', title: 'Empresas', description: 'Servicios contables para empresas de todos los tamaños, incluyendo nómina y cumplimiento.', image: empresasIcon },
                    'mm-auditoria': { id: 'auditoria', title: 'Auditoría Externa', description: 'Auditorías independientes y objetivas que garantizan la transparencia de tus estados financieros.', image: auditoriaIcon },
                    'mm-declaraciones': { id: 'declaraciones', title: 'Declaraciones', description: 'Preparación y presentación de declaraciones tributarias mensuales y anuales ante el SRI.', image: legalesIcon },
                    'mm-consultoria': { id: 'consultoria', title: 'Consultoría', description: 'Asesoría estratégica para optimizar tu carga tributaria y mejorar la rentabilidad.', image: personaIcon },
                    'mm-capacitacion': { id: 'capacitacion', title: 'Capacitación', description: 'Formación continua para tu equipo en temas contables, tributarios y financieros.', image: personaIcon }
                  };

                  // Agregar servicios personalizados nuevos que no estén en el orden
                  const newCustomIds = changes.customServices
                    .map(s => s.id)
                    .filter(id => !servicesOrder.includes(id));
                  
                  const allServiceIds = [...servicesOrder, ...newCustomIds];

                  return allServiceIds.map((serviceId, index) => {
                    const isFixed = serviceId.startsWith('mm-');
                    const solution = isFixed ? serviceConfigs[serviceId] : changes.customServices.find(s => s.id === serviceId);
                    
                    if (!solution) return null;

                    const isDragging = draggedServiceIndex === index;
                    const isDragOver = dragOverServiceIndex === index;

                    return (
                      <div
                        key={serviceId}
                        draggable={editMode}
                        onDragStart={handleServiceDragStart(index)}
                        onDragOver={handleServiceDragOver(index)}
                        onDragLeave={handleServiceDragLeave}
                        onDrop={handleServiceDrop(index)}
                        onDragEnd={handleServiceDragEnd}
                        onMouseEnter={() => editMode && setHoveredServiceIndex(index)}
                        onMouseLeave={() => editMode && setHoveredServiceIndex(null)}
                        className={`transform transition-all duration-300 relative ${
                          isDragging ? 'opacity-40 scale-95 cursor-grabbing' : 
                          isDragOver ? 'ring-4 ring-[#218089] ring-opacity-70 scale-105' :
                          editMode ? 'cursor-grab' : ''
                        } ${
                          hoveredServiceIndex === index && editMode && !isDragging ? 'ring-2 ring-[#218089]/30' : ''
                        }`}
                      >
                        {/* Handle de arrastre - visible solo en modo edición */}
                        {editMode && (
                          <div className={`absolute -top-3 left-1/2 transform -translate-x-1/2 z-30 px-4 py-2 rounded-full shadow-lg flex items-center gap-2 transition-all ${
                            isDragging 
                              ? 'bg-[#218089] scale-110' 
                              : 'bg-[#134252] hover:bg-[#218089] hover:scale-110'
                          }`}>
                            <GripVertical size={18} className="text-white" />
                            <span className="text-white text-sm font-semibold">Arrastra</span>
                          </div>
                        )}

                        <EditableElementWrapper 
                          key={serviceId}
                          elementId={`service-card-${isFixed ? solution.id : serviceId}`} 
                          elementType="card"
                          onDelete={() => {
                            if (confirm(`¿Estás seguro de eliminar este servicio${isFixed ? '' : ' personalizado'}?`)) {
                              // Remover del orden en ambos casos
                              const newOrder = servicesOrder.filter(id => id !== serviceId);
                              setServicesOrder(newOrder);
                              updateServicesOrder(newOrder);
                              
                              if (!isFixed) {
                                // Para servicios personalizados, también eliminarlos del contexto
                                removeCustomService(serviceId);
                              }
                            }
                          }}
                        >
                          <div 
                            className="bg-gradient-to-br from-[#134252] to-[#218089] p-8 rounded-2xl text-white hover:scale-105 transition-transform shadow-xl group text-center flex flex-col items-center"
                          >
                            <EditableImage
                              id={`mm-service-icon-${isFixed ? solution.id : serviceId}`}
                              defaultUrl={isFixed ? solution.image : (solution.imageUrl || personaIcon)}
                              alt={isFixed ? solution.title : solution.name}
                              className="size-32 mb-4 group-hover:scale-110 transition-transform object-contain"
                              allowResize={true}
                              maxWidth={200}
                              maxHeight={200}
                            />
                            <EditableElementWrapper elementId={`mm-service-title-wrapper-${isFixed ? solution.id : serviceId}`} elementType="text">
                              <h3 className="text-xl mb-3">
                                <EditableText 
                                  id={`mm-service-title-${isFixed ? solution.id : serviceId}`} 
                                  defaultContent={isFixed ? solution.title : solution.name}
                                />
                              </h3>
                            </EditableElementWrapper>
                            <WidgetRenderer afterElementId={`mm-service-title-wrapper-${isFixed ? solution.id : serviceId}`} />
                            
                            <EditableElementWrapper elementId={`mm-service-desc-wrapper-${isFixed ? solution.id : serviceId}`} elementType="text">
                              <p className="text-white/90 text-sm leading-relaxed">
                                <EditableText 
                                  id={`mm-service-desc-${isFixed ? solution.id : serviceId}`} 
                                  defaultContent={solution.description}
                                  tag="span"
                                />
                              </p>
                            </EditableElementWrapper>
                            <WidgetRenderer afterElementId={`mm-service-desc-wrapper-${isFixed ? solution.id : serviceId}`} />
                          </div>
                        </EditableElementWrapper>
                      </div>
                    );
                  });
                })()}


                {/* Botón para agregar servicio - Solo visible en modo editor */}
                {editMode && (
                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowAddServiceModal(true);
                    }}
                    className="bg-gradient-to-br from-[#218089] to-[#134252] p-8 rounded-2xl text-white flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-all duration-300 border-4 border-dashed border-white/30 min-h-[300px] shadow-xl"
                  >
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4">
                      <Plus size={40} />
                    </div>
                    <h3 className="text-2xl mb-2">
                      Agregar Servicio
                    </h3>
                    <p className="text-white/80 text-sm text-center">
                      Haz clic para crear un nuevo servicio
                    </p>
                  </div>
                )}
              </div>
            </div>
          </section>
      ),
      pricing: (
        <section id="mm-precios" className="p-[0px] bg-gradient-to-b from-gray-50 to-white">
          <div className="container px-4 mx-auto my-[120px]">
            <div className="text-center mb-16">
              <EditableElementWrapper 
                elementId="mm-pricing-badge-wrapper" 
                elementType="text"
                hideAddButton={true}
                hideDeleteButton={true}
                controlsPosition="high"
              >
                <div className="inline-block bg-blue-100 text-[#218089] px-4 py-2 rounded-full mb-4 text-sm">
                  <EditableText id="mm-pricing-badge" defaultContent="Precios Transparentes" />
                </div>
              </EditableElementWrapper>
              <EditableColor id="mm-pricing-title-color" defaultColor="#134252" type="text">
                <h2 className="text-4xl mb-4">
                  <EditableElementWrapper elementId="mm-pricing-title-wrapper" elementType="text">
                    <EditableText id="mm-pricing-title" defaultContent="Mantén tu Empresa en Orden con Nuestras Soluciones" hideStyleIcon={true} />
                  </EditableElementWrapper>
                  <WidgetRenderer afterElementId="mm-pricing-title-wrapper" />
                </h2>
              </EditableColor>
              <EditableElementWrapper elementId="mm-pricing-subtitle-wrapper" elementType="text">
                <p className="text-gray-600 max-w-2xl mx-auto">
                  <EditableText id="mm-pricing-subtitle" defaultContent="Elige el plan que mejor se adapte a las necesidades de tu negocio" tag="span" />
                </p>
              </EditableElementWrapper>
              <WidgetRenderer afterElementId="mm-pricing-subtitle-wrapper" />
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Plan 1 */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-gray-200 hover:border-[#218089] transition-all">
                <div className="text-center mb-6">
                  <EditableElementWrapper 
                    elementId="mm-plan1-icon-wrapper" 
                    elementType="icon"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4">
                      <EditableColor 
                        id="mm-plan1-icon-color" 
                        defaultColor="#218089" 
                        type="text"
                        backgroundColor="#dbeafe"
                        isIcon={true}
                        currentIcon={pricingIcons.plan1}
                        onIconChange={(iconName) => {
                          setPricingIcons(prev => ({ ...prev, plan1: iconName }));
                        }}
                      >
                        {(() => {
                          const IconComponent = getIconComponent(pricingIcons.plan1);
                          return <IconComponent className="size-8" />;
                        })()}
                      </EditableColor>
                    </div>
                  </EditableElementWrapper>
                  <WidgetRenderer afterElementId="mm-plan1-icon-wrapper" />
                  <h3 className="text-2xl mb-2 text-[#134252]">
                    <EditableElementWrapper elementId="mm-plan1-name-wrapper" elementType="text">
                      <EditableText id="mm-plan1-name" defaultContent="Auditoría Externa" />
                    </EditableElementWrapper>
                  </h3>
                  <WidgetRenderer afterElementId="mm-plan1-name-wrapper" />
                  <EditableElementWrapper elementId="mm-plan1-tagline-wrapper" elementType="text">
                    <p className="text-gray-600 text-sm">
                      <EditableText id="mm-plan1-tagline" defaultContent="Auditorías independientes" tag="span" />
                    </p>
                  </EditableElementWrapper>
                  <WidgetRenderer afterElementId="mm-plan1-tagline-wrapper" />
                </div>
                <div className="text-center mb-6">
                  <div className="text-sm text-gray-500 mb-1">
                    <EditableElementWrapper elementId="mm-plan1-price-prefix-wrapper" elementType="text">
                      <EditableText id="mm-plan1-price-prefix" defaultContent="Desde" />
                    </EditableElementWrapper>
                  </div>
                  <WidgetRenderer afterElementId="mm-plan1-price-prefix-wrapper" />
                  <div className="text-5xl text-[#134252]">
                    <EditableElementWrapper elementId="mm-plan1-price-wrapper" elementType="text">
                      <EditableText id="mm-plan1-price" defaultContent="$600" />
                    </EditableElementWrapper>
                  </div>
                  <WidgetRenderer afterElementId="mm-plan1-price-wrapper" />
                  <div className="text-gray-500 text-sm">
                    <EditableElementWrapper elementId="mm-plan1-price-suffix-wrapper" elementType="text">
                      <EditableText id="mm-plan1-price-suffix" defaultContent="Por proyecto" />
                    </EditableElementWrapper>
                  </div>
                  <WidgetRenderer afterElementId="mm-plan1-price-suffix-wrapper" />
                </div>
                <ul className="space-y-3 mb-8">
                  {plan1Features.map((feature) => (
                    <EditableElementWrapper 
                      key={feature.id}
                      elementId={feature.id}
                      elementType="listitem"
                      onDelete={() => {
                        if (confirm('¿Eliminar esta característica?')) {
                          removePlan1Feature(feature.id);
                        }
                      }}
                    >
                      <li className="flex items-start gap-2 text-sm">
                        <Check className="size-5 text-[#218089] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">
                          <EditableText id={feature.id} defaultContent={feature.text} enableWrapper={false} />
                        </span>
                      </li>
                    </EditableElementWrapper>
                  ))}
                </ul>
                {editMode && (
                  <button
                    onClick={addPlan1Feature}
                    className="flex items-center gap-2 text-sm text-[#218089] hover:text-[#134252] mb-4 transition-colors"
                  >
                    <Plus className="size-4" />
                    Agregar característica
                  </button>
                )}
                <div>
                  {!isElementDeleted('mm-plan1-cta-button') && (
                    <EditableElementWrapper elementId="mm-plan1-cta-button" elementType="button">
                      <EditableButton
                        id="mm-plan1-cta-bg"
                        defaultColor="#ffffff"
                        defaultBorderRadius="9999px"
                        defaultAction={{
                          type: 'whatsapp',
                          whatsappNumber: WHATSAPP_CONFIG.phoneNumber,
                          whatsappMessage: WHATSAPP_CONFIG.messages.auditoria
                        }}
                        className="w-full border-2 px-6 py-3 hover:bg-[#218089] transition-colors"
                      >
                        <span className="text-[#218089]">
                          <EditableText 
                            id="mm-plan1-cta-text" 
                            defaultContent="Contactar un Asesor" 
                            enableWrapper={false}
                          />
                        </span>
                      </EditableButton>
                    </EditableElementWrapper>
                  )}
                  <WidgetRenderer afterElementId="mm-plan1-cta-button" />
                </div>
              </div>

              {/* Plan 2 - Featured */}
              <div className="bg-gradient-to-br from-[#134252] to-[#218089] rounded-2xl shadow-2xl p-8 text-white transform scale-105 relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <EditableElementWrapper 
                    elementId="mm-plan2-badge-wrapper" 
                    elementType="text"
                    hideAddButton={true}
                    controlsPosition="higher"
                  >
                    <EditableColor 
                      id="mm-plan2-badge-bg" 
                      defaultColor="#ff5459" 
                      type="background"
                      className="text-white px-6 py-1 rounded-full text-sm text-center inline-block whitespace-nowrap"
                    >
                      <EditableText id="mm-plan2-badge" defaultContent="Más Popular" hideStyleIcon={true} />
                    </EditableColor>
                  </EditableElementWrapper>
                </div>
                <div className="text-center mb-6">
                  <EditableElementWrapper 
                    elementId="mm-plan2-icon-wrapper" 
                    elementType="icon"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4">
                      <EditableColor 
                        id="mm-plan2-icon-color" 
                        defaultColor="#ffffff" 
                        type="text"
                        backgroundColor="rgba(255, 255, 255, 0.2)"
                        isIcon={true}
                        currentIcon={pricingIcons.plan2}
                        onIconChange={(iconName) => {
                          setPricingIcons(prev => ({ ...prev, plan2: iconName }));
                        }}
                      >
                        {(() => {
                          const IconComponent = getIconComponent(pricingIcons.plan2);
                          return <IconComponent className="size-8" />;
                        })()}
                      </EditableColor>
                    </div>
                  </EditableElementWrapper>
                  <WidgetRenderer afterElementId="mm-plan2-icon-wrapper" />
                  <h3 className="text-2xl mb-2">
                    <EditableElementWrapper elementId="mm-plan2-name-wrapper" elementType="text">
                      <EditableText id="mm-plan2-name" defaultContent="Flores Empresas" />
                    </EditableElementWrapper>
                  </h3>
                  <WidgetRenderer afterElementId="mm-plan2-name-wrapper" />
                  <EditableElementWrapper elementId="mm-plan2-tagline-wrapper" elementType="text">
                    <p className="text-white/90 text-sm">
                      <EditableText id="mm-plan2-tagline" defaultContent="Gestión contable completa" tag="span" />
                    </p>
                  </EditableElementWrapper>
                  <WidgetRenderer afterElementId="mm-plan2-tagline-wrapper" />
                </div>
                <div className="text-center mb-6">
                  <div className="text-sm text-white/70 mb-1">
                    <EditableElementWrapper elementId="mm-plan2-price-prefix-wrapper" elementType="text">
                      <EditableText id="mm-plan2-price-prefix" defaultContent="Desde" />
                    </EditableElementWrapper>
                  </div>
                  <WidgetRenderer afterElementId="mm-plan2-price-prefix-wrapper" />
                  <div className="text-5xl">
                    <EditableElementWrapper elementId="mm-plan2-price-wrapper" elementType="text">
                      <EditableText id="mm-plan2-price" defaultContent="$150" />
                    </EditableElementWrapper>
                  </div>
                  <WidgetRenderer afterElementId="mm-plan2-price-wrapper" />
                  <div className="text-white/70 text-sm">
                    <EditableElementWrapper elementId="mm-plan2-price-suffix-wrapper" elementType="text">
                      <EditableText id="mm-plan2-price-suffix" defaultContent="Mensual" />
                    </EditableElementWrapper>
                  </div>
                  <WidgetRenderer afterElementId="mm-plan2-price-suffix-wrapper" />
                </div>
                <ul className="space-y-3 mb-8">
                  {plan2Features.map((feature) => (
                    <EditableElementWrapper 
                      key={feature.id}
                      elementId={feature.id}
                      elementType="listitem"
                      onDelete={() => {
                        if (confirm('¿Eliminar esta característica?')) {
                          removePlan2Feature(feature.id);
                        }
                      }}
                    >
                      <li className="flex items-start gap-2 text-sm">
                        <Check className="size-5 text-white flex-shrink-0 mt-0.5" />
                        <span className="text-white/95">
                          <EditableText id={feature.id} defaultContent={feature.text} enableWrapper={false} />
                        </span>
                      </li>
                    </EditableElementWrapper>
                  ))}
                </ul>
                {editMode && (
                  <button
                    onClick={addPlan2Feature}
                    className="flex items-center gap-2 text-sm text-white/90 hover:text-white mb-4 transition-colors"
                  >
                    <Plus className="size-4" />
                    Agregar característica
                  </button>
                )}
                <div>
                  {!isElementDeleted('mm-plan2-cta-button') && (
                    <EditableElementWrapper elementId="mm-plan2-cta-button" elementType="button">
                      <EditableButton
                        id="mm-plan2-cta-bg"
                        defaultColor="#ffffff"
                        defaultBorderRadius="9999px"
                        defaultAction={{
                          type: 'whatsapp',
                          whatsappNumber: WHATSAPP_CONFIG.phoneNumber,
                          whatsappMessage: WHATSAPP_CONFIG.messages.empresas
                        }}
                        className="w-full border-2 px-6 py-3 hover:bg-gray-100 transition-colors"
                      >
                        <span className="text-[#218089]">
                          <EditableText 
                            id="mm-plan2-cta-text" 
                            defaultContent="Contactar un Asesor" 
                            enableWrapper={false}
                          />
                        </span>
                      </EditableButton>
                    </EditableElementWrapper>
                  )}
                  <WidgetRenderer afterElementId="mm-plan2-cta-button" />
                </div>
              </div>

              {/* Plan 3 */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-gray-200 hover:border-[#218089] transition-all">
                <div className="text-center mb-6">
                  <EditableElementWrapper 
                    elementId="mm-plan3-icon-wrapper" 
                    elementType="icon"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4">
                      <EditableColor 
                        id="mm-plan3-icon-color" 
                        defaultColor="#218089" 
                        type="text"
                        backgroundColor="#dbeafe"
                        isIcon={true}
                        currentIcon={pricingIcons.plan3}
                        onIconChange={(iconName) => {
                          setPricingIcons(prev => ({ ...prev, plan3: iconName }));
                        }}
                      >
                        {(() => {
                          const IconComponent = getIconComponent(pricingIcons.plan3);
                          return <IconComponent className="size-8" />;
                        })()}
                      </EditableColor>
                    </div>
                  </EditableElementWrapper>
                  <WidgetRenderer afterElementId="mm-plan3-icon-wrapper" />
                  <h3 className="text-2xl mb-2 text-[#134252]">
                    <EditableElementWrapper elementId="mm-plan3-name-wrapper" elementType="text">
                      <EditableText id="mm-plan3-name" defaultContent="Pequeños" />
                    </EditableElementWrapper>
                  </h3>
                  <WidgetRenderer afterElementId="mm-plan3-name-wrapper" />
                  <EditableElementWrapper elementId="mm-plan3-tagline-wrapper" elementType="text">
                    <p className="text-gray-600 text-sm">
                      <EditableText id="mm-plan3-tagline" defaultContent="Para emprendedores" tag="span" />
                    </p>
                  </EditableElementWrapper>
                  <WidgetRenderer afterElementId="mm-plan3-tagline-wrapper" />
                </div>
                <div className="text-center mb-6">
                  <div className="text-sm text-gray-500 mb-1">
                    <EditableElementWrapper elementId="mm-plan3-price-prefix-wrapper" elementType="text">
                      <EditableText id="mm-plan3-price-prefix" defaultContent="Desde" />
                    </EditableElementWrapper>
                  </div>
                  <WidgetRenderer afterElementId="mm-plan3-price-prefix-wrapper" />
                  <div className="text-5xl text-[#134252]">
                    <EditableElementWrapper elementId="mm-plan3-price-wrapper" elementType="text">
                      <EditableText id="mm-plan3-price" defaultContent="$120" />
                    </EditableElementWrapper>
                  </div>
                  <WidgetRenderer afterElementId="mm-plan3-price-wrapper" />
                  <div className="text-gray-500 text-sm">
                    <EditableElementWrapper elementId="mm-plan3-price-suffix-wrapper" elementType="text">
                      <EditableText id="mm-plan3-price-suffix" defaultContent="Mensual" />
                    </EditableElementWrapper>
                  </div>
                  <WidgetRenderer afterElementId="mm-plan3-price-suffix-wrapper" />
                </div>
                <ul className="space-y-3 mb-8">
                  {plan3Features.map((feature) => (
                    <EditableElementWrapper 
                      key={feature.id}
                      elementId={feature.id}
                      elementType="listitem"
                      onDelete={() => {
                        if (confirm('¿Eliminar esta característica?')) {
                          removePlan3Feature(feature.id);
                        }
                      }}
                    >
                      <li className="flex items-start gap-2 text-sm">
                        <Check className="size-5 text-[#218089] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">
                          <EditableText id={feature.id} defaultContent={feature.text} enableWrapper={false} />
                        </span>
                      </li>
                    </EditableElementWrapper>
                  ))}
                </ul>
                {editMode && (
                  <button
                    onClick={addPlan3Feature}
                    className="flex items-center gap-2 text-sm text-[#218089] hover:text-[#134252] mb-4 transition-colors"
                  >
                    <Plus className="size-4" />
                    Agregar característica
                  </button>
                )}
                <div>
                  {!isElementDeleted('mm-plan3-cta-button') && (
                    <EditableElementWrapper elementId="mm-plan3-cta-button" elementType="button">
                      <EditableButton
                        id="mm-plan3-cta-bg"
                        defaultColor="#ffffff"
                        defaultBorderRadius="9999px"
                        defaultAction={{
                          type: 'whatsapp',
                          whatsappNumber: WHATSAPP_CONFIG.phoneNumber,
                          whatsappMessage: WHATSAPP_CONFIG.messages.pequenos
                        }}
                        className="w-full border-2 px-6 py-3 hover:bg-[#218089] transition-colors"
                      >
                        <span className="text-[#218089]">
                          <EditableText 
                            id="mm-plan3-cta-text" 
                            defaultContent="Contactar un Asesor" 
                            enableWrapper={false}
                          />
                        </span>
                      </EditableButton>
                    </EditableElementWrapper>
                  )}
                  <WidgetRenderer afterElementId="mm-plan3-cta-button" />
                </div>
              </div>
            </div>
          </div>
        </section>
      ),
      team: (
        <section id="mm-equipo" className="py-20 text-white bg-[#134252]">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <EditableElementWrapper elementId="mm-team-title-wrapper" elementType="text">
                  <h2 className="text-4xl mb-4">
                    <EditableText id="mm-team-title" defaultContent="Conoce a Nuestro Equipo" />
                  </h2>
                </EditableElementWrapper>
                <WidgetRenderer afterElementId="mm-team-title-wrapper" />
                
                <EditableElementWrapper elementId="mm-team-subtitle-wrapper" elementType="text">
                  <p className="text-white/80 max-w-2xl mx-auto">
                    <EditableText id="mm-team-subtitle" defaultContent="Profesionales certificados comprometidos con tu éxito financiero" tag="span" />
                  </p>
                </EditableElementWrapper>
                <WidgetRenderer afterElementId="mm-team-subtitle-wrapper" />
              </div>
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { name: 'María González', role: 'Contadora CPA', image: "https://images.unsplash.com/photo-1736939681295-bb2e6759dddc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
                  { name: 'Carlos Mendoza', role: 'Auditor Senior', image: "https://images.unsplash.com/photo-1425421669292-0c3da3b8f529?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
                  { name: 'Ana Rodríguez', role: 'Asesora Tributaria', image: "https://images.unsplash.com/photo-1713947503588-8ff8196dc4a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
                  { name: 'Luis Torres', role: 'Contador Financiero', image: "https://images.unsplash.com/photo-1619418602850-35ad20aa1700?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" }
                ].map((member, index) => (
                  <div key={index}>
                    {/* Card del miembro con controles */}
                    <EditableElementWrapper
                      elementId={`mm-team-member-card-${index}`}
                      elementType="text"
                      hideAddButton={true}
                    >
                      <div className="group">
                        <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                          <EditableImage
                            id={`mm-team-member-image-${index}`}
                            defaultUrl={member.image}
                            alt={member.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            allowResize={false}
                            isBackground={true}
                            maxWidth={600}
                            maxHeight={800}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#134252] to-transparent opacity-60 pointer-events-none"></div>
                          <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                            <h3 className="text-lg mb-1">
                              <EditableText id={`mm-team-member-name-${index}`} defaultContent={member.name} />
                            </h3>
                            <p className="text-white/80 text-sm">
                              <EditableText id={`mm-team-member-role-${index}`} defaultContent={member.role} />
                            </p>
                          </div>
                        </div>
                      </div>
                    </EditableElementWrapper>
                  </div>
                ))}
              </div>
            </div>
          </section>
      ),
      testimonials: (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <EditableElementWrapper elementId="mm-testimonials-title-wrapper" elementType="text">
                  <EditableColor id="mm-testimonials-title-color" defaultColor="#134252" type="text">
                    <h2 className="text-4xl mb-4">
                      <EditableText id="mm-testimonials-title" defaultContent="Lo que dicen nuestros clientes" hideStyleIcon={true} />
                    </h2>
                  </EditableColor>
                </EditableElementWrapper>
                <WidgetRenderer afterElementId="mm-testimonials-title-wrapper" />
                
                <EditableElementWrapper elementId="mm-testimonials-subtitle-wrapper" elementType="text">
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    <EditableText id="mm-testimonials-subtitle" defaultContent="Testimonios reales de empresas que confiaron en nosotros" tag="span" />
                  </p>
                </EditableElementWrapper>
                <WidgetRenderer afterElementId="mm-testimonials-subtitle-wrapper" />
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { image: "https://images.unsplash.com/photo-1574085727801-3992ff7ab11b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", name: "Restaurant El Sabor", text: "Excelente servicio. Nos ayudaron a organizar toda nuestra contabilidad." },
                  { image: "https://images.unsplash.com/photo-1650784854790-fb6c2ed400d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", name: "Tech Solutions SAS", text: "Profesionales confiables que siempre están disponibles para asesorarnos." },
                  { image: "https://images.unsplash.com/photo-1425421669292-0c3da3b8f529?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600", name: "Importadora XYZ", text: "Gracias a ellos, nuestras declaraciones siempre están al día y sin problemas." }
                ].map((testimonial, index) => (
                  <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
                    <div className="aspect-video relative overflow-hidden">
                      <EditableImage
                        id={`mm-testimonial-image-${index}`}
                        defaultUrl={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                        allowResize={false}
                        isBackground={true}
                        maxWidth={800}
                        maxHeight={600}
                      />
                      <div className="absolute inset-0 bg-[#218089]/20 pointer-events-none"></div>
                    </div>
                    <div className="p-6">
                      <p className="text-gray-700 mb-4 italic">
                        "<EditableText id={`mm-testimonial-text-${index}`} defaultContent={testimonial.text} />"
                      </p>
                      <EditableColor id={`mm-testimonial-name-color-${index}`} defaultColor="#134252" type="text">
                        <p>
                          <EditableText id={`mm-testimonial-name-${index}`} defaultContent={testimonial.name} hideStyleIcon={true} />
                        </p>
                      </EditableColor>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
      ),
      contactinfo: (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <EditableElementWrapper elementId="mm-contactinfo-title-wrapper" elementType="text">
                <EditableColor id="mm-contactinfo-title-color" defaultColor="#134252" type="text">
                  <h2 className="text-4xl mb-4">
                    <EditableText id="mm-contactinfo-title" defaultContent="Encuéntranos" hideStyleIcon={true} />
                  </h2>
                </EditableColor>
              </EditableElementWrapper>
              <WidgetRenderer afterElementId="mm-contactinfo-title-wrapper" />
              
              <EditableElementWrapper elementId="mm-contactinfo-subtitle-wrapper" elementType="text">
                <p className="text-gray-600 max-w-2xl mx-auto">
                  <EditableText id="mm-contactinfo-subtitle" defaultContent="Visítanos en nuestra oficina o contáctanos por los medios de tu preferencia" tag="span" />
                </p>
              </EditableElementWrapper>
              <WidgetRenderer afterElementId="mm-contactinfo-subtitle-wrapper" />
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-start">
              {/* Contact Information Column */}
              <div className="space-y-8">
                <div>
                  <EditableElementWrapper elementId="mm-contactinfo-section-title-wrapper" elementType="text">
                    <h3 className="text-2xl mb-6 text-[#134252]">
                      <EditableText id="mm-contactinfo-section-title" defaultContent="Información de Contacto" />
                    </h3>
                  </EditableElementWrapper>
                  <WidgetRenderer afterElementId="mm-contactinfo-section-title-wrapper" />
                  <div className="space-y-6">
                    <EditableElementWrapper 
                      elementId="mm-contactinfo-phone-wrapper" 
                      elementType="text"
                    >
                      <div className="flex items-start gap-4">
                        <EditableColor 
                          id="mm-contactinfo-phone-icon-bg" 
                          defaultColor="#218089" 
                          type="background"
                          className="rounded-lg"
                          isIcon={true}
                          currentIcon={phoneIcon}
                          onIconChange={setPhoneIcon}
                        >
                          <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center">
                            {(() => {
                              const IconComponent = getIconComponent(phoneIcon);
                              return <IconComponent className="size-6 text-white" />;
                            })()}
                          </div>
                        </EditableColor>
                        <div>
                          <h4 className="text-lg mb-1 text-[#134252]">
                            <EditableText id="mm-contactinfo-phone-title" defaultContent="Teléfono" />
                          </h4>
                          <p className="text-gray-600">
                            <EditableText id="mm-contactinfo-phone1" defaultContent="+593 99 999 9999" enableWrapper={false} />
                          </p>
                          <p className="text-gray-600">
                            <EditableText id="mm-contactinfo-phone2" defaultContent="+593 2 XXX XXXX" enableWrapper={false} />
                          </p>
                        </div>
                      </div>
                    </EditableElementWrapper>
                    <WidgetRenderer afterElementId="mm-contactinfo-phone-wrapper" />
                    <EditableElementWrapper elementId="mm-contactinfo-email-wrapper" elementType="contact">
                      <div className="flex items-start gap-4">
                        <EditableColor 
                          id="mm-contactinfo-email-icon-bg" 
                          defaultColor="#218089" 
                          type="background"
                          className="rounded-lg"
                          isIcon={true}
                          currentIcon={emailIcon}
                          onIconChange={setEmailIcon}
                        >
                          <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center">
                            {(() => {
                              const IconComponent = getIconComponent(emailIcon);
                              return <IconComponent className="size-6 text-white" />;
                            })()}
                          </div>
                        </EditableColor>
                        <div>
                          <h4 className="text-lg mb-1 text-[#134252]">
                            <EditableText id="mm-contactinfo-email-title" defaultContent="Email" />
                          </h4>
                          <p className="text-gray-600">
                            <EditableText id="mm-contactinfo-email1" defaultContent="info@elcontadorec.com" />
                          </p>
                          <p className="text-gray-600">
                            <EditableText id="mm-contactinfo-email2" defaultContent="contacto@elcontadorec.com" />
                          </p>
                        </div>
                      </div>
                    </EditableElementWrapper>
                    <WidgetRenderer afterElementId="mm-contactinfo-email-wrapper" />
                    <EditableElementWrapper elementId="mm-contactinfo-address-wrapper" elementType="contact">
                      <div className="flex items-start gap-4">
                        <EditableColor 
                          id="mm-contactinfo-address-icon-bg" 
                          defaultColor="#218089" 
                          type="background"
                          className="rounded-lg"
                          isIcon={true}
                          currentIcon={addressIcon}
                          onIconChange={setAddressIcon}
                        >
                          <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center">
                            {(() => {
                              const IconComponent = getIconComponent(addressIcon);
                              return <IconComponent className="size-6 text-white" />;
                            })()}
                          </div>
                        </EditableColor>
                        <div>
                          <h4 className="text-lg mb-1 text-[#134252]">
                            <EditableText id="mm-contactinfo-address-title" defaultContent="Dirección" />
                          </h4>
                          <p className="text-gray-600">
                            <EditableText id="mm-contactinfo-address1" defaultContent="Av. Amazonas N21-147 y Roca" />
                          </p>
                          <p className="text-gray-600">
                            <EditableText id="mm-contactinfo-address2" defaultContent="Edificio Rio Amazonas, Piso 5" />
                          </p>
                          <p className="text-gray-600">
                            <EditableText id="mm-contactinfo-address3" defaultContent="Quito, Ecuador" />
                          </p>
                        </div>
                      </div>
                    </EditableElementWrapper>
                    <WidgetRenderer afterElementId="mm-contactinfo-address-wrapper" />

                    {/* Contactos personalizados agregados por el usuario */}
                    {customContactItems.map((contactItem) => {
                      const currentIcon = customContactIcons[contactItem.id] || contactItem.icon;
                      return (
                        <EditableElementWrapper 
                          key={contactItem.id}
                          elementId={contactItem.id} 
                          elementType="contact"
                          onDelete={() => handleRemoveCustomContact(contactItem.id)}
                        >
                          <div className="flex items-start gap-4">
                            <EditableColor 
                              id={`${contactItem.id}-icon-bg`} 
                              defaultColor="#218089" 
                              type="background"
                              className="rounded-lg"
                              isIcon={true}
                              currentIcon={currentIcon}
                              onIconChange={(iconName) => handleCustomContactIconChange(contactItem.id, iconName)}
                            >
                              <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center">
                                {(() => {
                                  const IconComponent = getIconComponent(currentIcon);
                                  return <IconComponent className="size-6 text-white" />;
                                })()}
                              </div>
                            </EditableColor>
                            <div>
                              <h4 className="text-lg mb-1 text-[#134252]">
                                <EditableText 
                                  id={`${contactItem.id}-title`} 
                                  defaultContent={contactItem.title}
                                  enableWrapper={false}
                                />
                              </h4>
                              {contactItem.lines.map((line, idx) => (
                                <p key={idx} className="text-gray-600">
                                  <EditableText 
                                    id={`${contactItem.id}-line${idx + 1}`} 
                                    defaultContent={line}
                                    enableWrapper={false}
                                  />
                                </p>
                              ))}
                            </div>
                          </div>
                        </EditableElementWrapper>
                      );
                    })}

                    {/* Botón para agregar más información de contacto (solo visible en modo edición) */}
                    {editMode && (
                      <div className="mt-6">
                        <button
                          onClick={() => setShowAddContactModal(true)}
                          className="flex items-center gap-2 px-4 py-2 bg-[#218089] hover:bg-[#134252] text-white rounded-lg transition-colors text-sm font-semibold"
                          title="Agregar información de contacto"
                        >
                          <Plus size={16} />
                          <span>Agregar Información</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <EditableElementWrapper elementId="mm-contactinfo-schedule-wrapper" elementType="info">
                  <div className="bg-white p-6 rounded-2xl shadow-lg">
                    <h4 className="text-lg mb-4 text-[#134252]">
                      <EditableText id="mm-contactinfo-schedule-title" defaultContent="Horario de Atención" />
                    </h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex justify-between">
                        <span>
                          <EditableText id="mm-schedule-weekdays" defaultContent="Lunes - Viernes:" />
                        </span>
                        <span className="text-[#134252]">
                          <EditableText id="mm-schedule-weekdays-hours" defaultContent="8:00 AM - 6:00 PM" />
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>
                          <EditableText id="mm-schedule-saturday" defaultContent="Sábados:" />
                        </span>
                        <span className="text-[#134252]">
                          <EditableText id="mm-schedule-saturday-hours" defaultContent="9:00 AM - 1:00 PM" />
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>
                          <EditableText id="mm-schedule-sunday" defaultContent="Domingos:" />
                        </span>
                        <span className="text-gray-400">
                          <EditableText id="mm-schedule-sunday-hours" defaultContent="Cerrado" />
                        </span>
                      </div>
                    </div>
                  </div>
                </EditableElementWrapper>
                <WidgetRenderer afterElementId="mm-contactinfo-schedule-wrapper" />
                
                {/* Redes Sociales */}
                <EditableElementWrapper elementId="mm-contactinfo-social-wrapper" elementType="info">
                  <div className="bg-white p-6 rounded-2xl shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-lg text-[#134252]">
                        <EditableText id="mm-contactinfo-social-title" defaultContent="Síguenos" />
                      </h4>
                      
                      {editMode && (
                        <button
                          onClick={() => {
                            setEditingSocialId(null);
                            setShowSocialModal(true);
                            const selectedNetwork = socialNetworks.find(n => n.value === newSocialType);
                            setNewSocialUrl(selectedNetwork?.defaultUrl || '');
                          }}
                          className="flex items-center gap-1 px-2 py-1 bg-[#218089] hover:bg-[#134252] text-white rounded-lg transition-colors text-xs font-semibold"
                          title="Agregar red social"
                        >
                          <Plus size={14} />
                          <span>Agregar</span>
                        </button>
                      )}
                    </div>
                    
                    <div className="flex flex-wrap gap-3 justify-center">
                      {socialNetworksList.map((social) => {
                        const networkConfig = socialNetworks.find(n => n.value === social.type);
                        if (!networkConfig) return null;

                        const isGradient = networkConfig.gradient;
                        
                        return (
                          <div key={social.id} className="relative group">
                            <button
                              onClick={() => {
                                if (editMode) {
                                  handleEditSocial(social);
                                } else {
                                  window.open(social.url, '_blank', 'noopener,noreferrer');
                                }
                              }}
                              className={`w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform ${
                                isGradient ? 'bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]' : ''
                              } ${editMode ? 'cursor-pointer ring-2 ring-transparent hover:ring-[#218089]' : ''}`}
                              style={!isGradient ? { backgroundColor: networkConfig.color } : {}}
                              aria-label={networkConfig.label}
                              title={editMode ? `Clic para editar ${networkConfig.label}` : networkConfig.label}
                            >
                              {networkConfig.svg}
                            </button>
                            
                            {editMode && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteSocial(social.id);
                                }}
                                className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                title="Eliminar esta red social"
                              >
                                <X size={12} />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </EditableElementWrapper>
                <WidgetRenderer afterElementId="mm-contactinfo-social-wrapper" />
              </div>

              {/* Google Maps Column */}
              <div className="h-full min-h-[500px]">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-full">
                  <EditableMap
                    id="mm-contact-map"
                    defaultUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7938094347805!2d-78.48892492426884!3d-0.18036069977073967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a0a98db5ec7%3A0x8e1e0b7e5b3a5c6e!2sAv.%20Amazonas%2C%20Quito%20170143%2C%20Ecuador!5e0!3m2!1ses!2sec!4v1702000000000!5m2!1ses!2sec"
                    className="w-full h-full"
                    title="Ubicación El Contador EC"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      ),
      contactcta: (
        <section id="mm-contacto" className="py-20 text-white bg-[#134252]">
            <div className="container mx-auto px-4 text-center">
              <EditableElementWrapper elementId="mm-contactcta-title" elementType="text">
                <h2 className="text-4xl mb-6">
                  <EditableText id="mm-contactcta-title" defaultContent="¿Listo para ordenar tus finanzas?" />
                </h2>
              </EditableElementWrapper>
              <WidgetRenderer afterElementId="mm-contactcta-title" />
              
              <EditableElementWrapper elementId="mm-contactcta-subtitle" elementType="text">
                <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                  <EditableText id="mm-contactcta-subtitle" defaultContent="Agenda una consultoría gratuita y descubre cómo podemos ayudarte" tag="span" />
                </p>
              </EditableElementWrapper>
              <WidgetRenderer afterElementId="mm-contactcta-subtitle" />
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <EditableElementWrapper elementId="mm-contactcta-whatsapp" elementType="button">
                  <EditableButton
                    id="mm-contactcta-whatsapp-btn"
                    defaultColor="#25D366"
                    defaultBorderRadius="9999px"
                    defaultAction={{
                      type: 'whatsapp',
                      whatsappNumber: '593999999999',
                      whatsappMessage: 'Hola, me gustaría agendar una consultoría'
                    }}
                    className="px-8 py-4 inline-flex items-center justify-center gap-2 transition-colors text-white"
                  >
                    <svg className="size-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    <EditableText id="mm-contactcta-whatsapp-text" defaultContent="Escribir por WhatsApp" />
                  </EditableButton>
                </EditableElementWrapper>
                <WidgetRenderer afterElementId="mm-contactcta-whatsapp" />
                
                <EditableElementWrapper elementId="mm-contactcta-email" elementType="button">
                  <EditableButton
                    id="mm-contactcta-email-btn"
                    defaultColor="#ffffff"
                    defaultBorderRadius="9999px"
                    defaultAction={{
                      type: 'redirect',
                      redirectUrl: 'mailto:info@elcontadorec.com'
                    }}
                    className="px-8 py-4 inline-flex items-center justify-center gap-2 transition-colors text-[#218089]"
                  >
                    <Mail className="size-5" />
                    <EditableText id="mm-contactcta-email-text" defaultContent="Enviar Email" />
                  </EditableButton>
                </EditableElementWrapper>
                <WidgetRenderer afterElementId="mm-contactcta-email" />
              </div>
            </div>
          </section>
      ),
      footer: (
        <footer className="text-white py-12 bg-[#0a1f28]">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-4 gap-8 mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <EditableImage
                      id="mm-footer-logo"
                      defaultUrl={logoSri}
                      alt="El Contador EC"
                      className="h-8"
                      allowResize={true}
                    />
                  </div>
                  <p className="text-white/70 text-sm">
                    <EditableText id="mm-footer-tagline" defaultContent="Tu aliado estratégico en servicios contables y tributarios" />
                  </p>
                </div>
                <div>
                  <h4 className="mb-4">
                    <EditableText id="mm-footer-col1-title" defaultContent="Servicios" />
                  </h4>
                  <ul className="space-y-2 text-sm text-white/70">
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="mm-footer-service-1" defaultContent="Contabilidad" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="mm-footer-service-2" defaultContent="Auditoría" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="mm-footer-service-3" defaultContent="Consultoría" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="mm-footer-service-4" defaultContent="Declaraciones" />
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-4">
                    <EditableText id="mm-footer-col2-title" defaultContent="Empresa" />
                  </h4>
                  <ul className="space-y-2 text-sm text-white/70">
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="mm-footer-company-1" defaultContent="Nosotros" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="mm-footer-company-2" defaultContent="Equipo" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="mm-footer-company-3" defaultContent="Blog" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        <EditableText id="mm-footer-company-4" defaultContent="Contacto" />
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-4">
                    <EditableText id="mm-footer-col3-title" defaultContent="Contacto" />
                  </h4>
                  <ul className="space-y-3 text-sm text-white/70">
                    <li className="flex items-start gap-2">
                      <Phone className="size-4 flex-shrink-0 mt-0.5" />
                      <span>
                        <EditableText id="mm-footer-phone" defaultContent="+593 99 999 9999" />
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Mail className="size-4 flex-shrink-0 mt-0.5" />
                      <span>
                        <EditableText id="mm-footer-email" defaultContent="info@elcontadorec.com" />
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin className="size-4 flex-shrink-0 mt-0.5" />
                      <span>
                        <EditableText id="mm-footer-location" defaultContent="Quito, Ecuador" />
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-white/70">
                  <EditableText id="mm-footer-copyright" defaultContent="© 2024 El Contador EC. Todos los derechos reservados." />
                </p>
             
              </div>
            </div>
          </footer>
      ),
    };

    const content = sectionComponents[sectionId];
    
    // Header y Footer son secciones fijas que no se pueden mover
    if (sectionId === 'header' || sectionId === 'footer') {
      return <div key={sectionId}>{content}</div>;
    }

    return (
      <DraggableSection
        key={sectionId}
        id={sectionId}
        index={index}
        onMove={moveSection}
        sectionName={sectionId.charAt(0).toUpperCase() + sectionId.slice(1)}
        showColorPicker={false}
      >
        {content}
      </DraggableSection>
    );
  };

  return (
    <div className={`min-h-screen bg-white ${editMode ? 'pt-36' : ''}`}>
      {sectionOrder
        .filter(sectionId => sectionId !== 'footer')
        .map((sectionId, index) => renderSection(sectionId, index))}

      {/* Área de Secciones Personalizadas - Tipo Elementor */}
      <CustomSectionsArea />

      {/* Footer - Siempre al final */}
      {renderSection('footer', sectionOrder.indexOf('footer'))}

      {/* WhatsApp Floating Button */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#128C7E] hover:shadow-[0_0_20px_rgba(37,211,102,0.6)] transition-all duration-300 flex items-center justify-center z-50 group"
        aria-label="Contactar por WhatsApp"
      >
        {/* Animación de pulso */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75"></span>
        
        {/* Ícono de WhatsApp */}
        <svg 
          className="relative z-10" 
          width="36" 
          height="36" 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M16 0C7.164 0 0 7.164 0 16C0 18.777 0.722 21.389 1.974 23.661L0.207 30.621C0.093 31.077 0.461 31.507 0.929 31.449L8.165 30.347C10.333 31.394 12.794 32 15.391 32H16C24.836 32 32 24.836 32 16C32 7.164 24.836 0 16 0ZM16 2C23.756 2 30 8.244 30 16C30 23.756 23.756 30 16 30H15.391C13.026 30 10.792 29.428 8.812 28.394L8.502 28.225L3.177 29.098L4.317 24.111L4.125 23.777C2.847 21.674 2 19.176 2 16.5C2.079 8.372 8.372 2.079 16 2ZM11.826 8.659C11.554 8.659 11.107 8.759 10.732 9.155C10.358 9.552 9.234 10.604 9.234 12.732C9.234 14.861 10.782 16.915 11.006 17.214C11.23 17.513 14.166 22.109 18.697 23.913C22.458 25.424 23.228 25.133 24.053 25.059C24.878 24.985 26.65 24.008 27.024 23.006C27.398 22.005 27.398 21.152 27.299 20.978C27.199 20.803 26.9 20.704 26.451 20.48C26.002 20.256 23.901 19.204 23.502 19.055C23.103 18.906 22.805 18.831 22.506 19.279C22.207 19.728 21.404 20.704 21.154 21.003C20.905 21.302 20.655 21.327 20.206 21.103C19.757 20.879 18.302 20.405 16.571 18.856C15.223 17.65 14.315 16.164 14.065 15.716C13.816 15.267 14.038 15.018 14.262 14.794C14.461 14.595 14.711 14.272 14.935 14.023C15.159 13.773 15.234 13.598 15.383 13.299C15.532 13 15.458 12.751 15.346 12.527C15.234 12.303 14.364 10.162 13.99 9.279C13.666 8.514 13.329 8.659 13.055 8.659C12.806 8.659 12.507 8.659 12.208 8.659C11.909 8.659 11.436 8.759 11.037 9.155C10.638 9.552 9.514 10.604 9.514 12.732C9.514 14.861 11.062 16.915 11.286 17.214C11.51 17.513 14.327 21.895 18.547 23.663C21.928 25.149 22.767 24.96 23.617 24.861C24.467 24.762 26.005 23.788 26.354 22.762C26.704 21.736 26.704 20.879 26.604 20.704C26.505 20.529 26.206 20.43 25.757 20.206C25.308 19.982 23.207 18.93 22.808 18.781C22.409 18.632 22.11 18.557 21.811 19.005C21.512 19.454 20.709 20.43 20.459 20.729C20.21 21.028 19.96 21.053 19.511 20.829C19.062 20.605 17.607 20.131 15.876 18.582C14.528 17.376 13.62 15.89 13.37 15.442C13.121 14.993 13.343 14.744 13.567 14.52C13.766 14.321 14.016 13.998 14.24 13.749C14.464 13.499 14.539 13.324 14.688 13.025C14.837 12.726 14.763 12.477 14.651 12.253C14.539 12.029 13.669 9.888 13.295 9.005C12.971 8.24 12.634 8.385 12.36 8.385C12.111 8.385 11.812 8.385 11.513 8.385L11.826 8.659Z" 
            fill="white"
          />
        </svg>
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          {editMode ? 'Configurar WhatsApp' : '¿Necesitas ayuda? Chatea con nosotros'}
        </span>
      </button>

      {/* Modal para agregar servicio */}
      <AddServiceModal
        isOpen={showAddServiceModal}
        onClose={() => setShowAddServiceModal(false)}
        onSave={addCustomService}
      />

      {/* Modal para agregar información de contacto */}
      <AddContactModal
        isOpen={showAddContactModal}
        onClose={() => setShowAddContactModal(false)}
        onSave={(contactData) => {
          const newContact: CustomContactInfo = {
            id: `mm-contact-custom-${Date.now()}`,
            ...contactData
          };
          setCustomContactItems([...customContactItems, newContact]);
        }}
        prefix="mm-"
      />

      {/* Modal para agregar/editar red social */}
      {showSocialModal && editMode && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4" onClick={() => {
          setShowSocialModal(false);
          setEditingSocialId(null);
        }}>
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                {editingSocialId ? 'Editar Red Social' : 'Agregar Red Social'}
              </h3>
              <button
                onClick={() => {
                  setShowSocialModal(false);
                  setEditingSocialId(null);
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Red Social
                </label>
                <select
                  value={newSocialType}
                  onChange={(e) => {
                    setNewSocialType(e.target.value);
                    const selected = socialNetworks.find(n => n.value === e.target.value);
                    setNewSocialUrl(selected?.defaultUrl || '');
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#218089] focus:border-transparent outline-none"
                >
                  {socialNetworks.map(network => (
                    <option key={network.value} value={network.value}>
                      {network.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  URL / Enlace
                </label>
                <input
                  type="url"
                  value={newSocialUrl}
                  onChange={(e) => setNewSocialUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#218089] focus:border-transparent outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Ingresa la URL completa de tu perfil en esta red social
                </p>
              </div>

              {newSocialUrl && (() => {
                const networkConfig = socialNetworks.find(n => n.value === newSocialType);
                const isGradient = networkConfig?.gradient;
                return (
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <p className="text-xs font-semibold text-gray-600 mb-2">VISTA PREVIA:</p>
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          isGradient ? 'bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]' : ''
                        }`}
                        style={!isGradient ? { backgroundColor: networkConfig?.color } : {}}
                      >
                        {networkConfig?.svg}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{networkConfig?.label}</h4>
                        <p className="text-sm text-gray-600 truncate max-w-[250px]">{newSocialUrl}</p>
                      </div>
                    </div>
                  </div>
                );
              })()}

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowSocialModal(false);
                    setEditingSocialId(null);
                  }}
                  className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleAddSocial}
                  disabled={!newSocialUrl}
                  className="flex-1 px-4 py-2 bg-[#218089] hover:bg-[#134252] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
                >
                  {editingSocialId ? 'Actualizar' : 'Agregar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Configuración de WhatsApp */}
      {showWhatsAppModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4" onClick={() => setShowWhatsAppModal(false)}>
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Configurar WhatsApp</h3>
              </div>
              <button
                onClick={() => setShowWhatsAppModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              {/* Número de WhatsApp */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Número de WhatsApp
                </label>
                <input
                  type="text"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="593999999999"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#25D366] focus:border-transparent outline-none"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Formato: código de país + número (sin +, espacios ni guiones)
                </p>
              </div>

              {/* Mensaje Predeterminado */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mensaje Predeterminado (Opcional)
                </label>
                <textarea
                  value={whatsappMessage}
                  onChange={(e) => setWhatsappMessage(e.target.value)}
                  placeholder="Hola, me interesa obtener información..."
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#25D366] focus:border-transparent outline-none resize-none"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Este mensaje se enviará automáticamente al abrir WhatsApp
                </p>
              </div>

              {/* Vista Previa */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="text-xs font-semibold text-gray-600 mb-2">VISTA PREVIA:</p>
                <p className="text-sm text-gray-700 break-words">
                  <span className="font-semibold">Número:</span> +{whatsappNumber}
                </p>
                {whatsappMessage && (
                  <p className="text-sm text-gray-700 mt-2">
                    <span className="font-semibold">Mensaje:</span> {whatsappMessage}
                  </p>
                )}
              </div>

              {/* Botones */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowWhatsAppModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    setShowWhatsAppModal(false);
                    // Guardar en el contexto
                    updateButtonAction('mm-whatsapp-fab-button', {
                      type: 'whatsapp',
                      whatsappNumber,
                      whatsappMessage,
                    });
                  }}
                  className="flex-1 px-4 py-2 bg-[#25D366] hover:bg-[#20BA5A] text-white font-semibold rounded-lg transition-colors"
                >
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}