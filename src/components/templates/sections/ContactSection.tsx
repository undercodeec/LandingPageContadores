import { MapPin, Phone, Mail, Plus, X, Building, Globe, Clock, Printer, MoveHorizontal } from 'lucide-react';
import { EditableText } from '../../editor/EditableText';
import { EditableMap } from '../../editor/EditableMap';
import { EditableColor } from '../../editor/EditableColor';
import { DeletableSection } from '../../editor/DeletableSection';
import { EditableElementWrapper } from '../../editor/EditableElementWrapper';
import { useTemplateEditor } from '../../../contexts/TemplateEditorContext';
import { useState, useEffect } from 'react';
import type { SocialNetwork, ContactInfo } from '../../../contexts/TemplateEditorContext';

// Tipos de información de contacto disponibles
const contactTypes = [
  { value: 'address', label: 'Dirección', icon: MapPin, color: '#3b82f6' }, // blue-500
  { value: 'phone', label: 'Teléfono', icon: Phone, color: '#2563eb' }, // blue-600
  { value: 'email', label: 'Email', icon: Mail, color: '#3b82f6' }, // blue-500
  { value: 'fax', label: 'Fax', icon: Printer, color: '#60a5fa' }, // blue-400
  { value: 'office', label: 'Oficina', icon: Building, color: '#a855f7' }, // purple-500
  { value: 'website', label: 'Sitio Web', icon: Globe, color: '#22c55e' }, // green-500
  { value: 'hours', label: 'Horario', icon: Clock, color: '#f97316' }, // orange-500
];

// Catálogo de redes sociales con SVGs y colores oficiales
const socialNetworks = [
  {
    value: 'facebook',
    label: 'Facebook',
    color: '#1877F2',
    defaultUrl: 'https://facebook.com',
    svg: (
      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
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
      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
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
      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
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
      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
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
      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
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
      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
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
      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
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
      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/>
      </svg>
    )
  },
  {
    value: 'github',
    label: 'GitHub',
    color: '#181717',
    defaultUrl: 'https://github.com',
    svg: (
      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    )
  },
  {
    value: 'snapchat',
    label: 'Snapchat',
    color: '#FFFC00',
    textColor: '#000000',
    defaultUrl: 'https://snapchat.com',
    svg: (
      <svg className="w-5 h-5" fill="#000000" viewBox="0 0 24 24">
        <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.12-.055-.18-.015-.226.165-.449.435-.494 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.779-.135-.044-.24-.09-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z"/>
      </svg>
    )
  },
  {
    value: 'discord',
    label: 'Discord',
    color: '#5865F2',
    defaultUrl: 'https://discord.com',
    svg: (
      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
      </svg>
    )
  }
];

interface ContactInfo {
  id: string;
  type: string;
  label: string;
  content: string;
  color?: string;
}

interface ContactInfo {
  id: string;
  type: string;
  label: string;
  content: string;
  color?: string;
}

interface SocialNetwork {
  id: string;
  type: string;
  url: string;
}

export function ContactSection() {
  const { editMode, getLayoutSwap, toggleLayoutSwap, changes, updateSocialNetworks, updateContactInfo } = useTemplateEditor();
  
  // Valores por defecto
  const defaultContactInfo: ContactInfo[] = [
    {
      id: 'contact-1',
      type: 'address',
      label: 'Dirección',
      content: 'Av. Principal 123, Edificio Corporativo, Piso 5, Oficina 501, Quito, Ecuador'
    },
    {
      id: 'contact-2',
      type: 'phone',
      label: 'Teléfono',
      content: '+593 99 999 9999'
    },
    {
      id: 'contact-3',
      type: 'email',
      label: 'Email',
      content: 'info@goldlinecpa.com'
    }
  ];

  const defaultSocialNetworks: SocialNetwork[] = [
    { id: 'social-1', type: 'facebook', url: 'https://facebook.com' },
    { id: 'social-2', type: 'instagram', url: 'https://instagram.com' },
    { id: 'social-3', type: 'linkedin', url: 'https://linkedin.com' },
    { id: 'social-4', type: 'twitter', url: 'https://twitter.com' }
  ];
  
  // Estado inicial con los campos por defecto o desde el contexto
  const [contactInfoList, setContactInfoList] = useState<ContactInfo[]>(
    changes.contactInfo.length > 0 ? changes.contactInfo : defaultContactInfo
  );

  // Estado para redes sociales
  const [socialNetworksList, setSocialNetworksList] = useState<SocialNetwork[]>(
    changes.socialNetworks.length > 0 ? changes.socialNetworks : defaultSocialNetworks
  );

  // ✅ Sincronizar estados locales con el contexto cuando cambian
  useEffect(() => {
    if (changes.contactInfo.length > 0) {
      setContactInfoList(changes.contactInfo);
    }
  }, [changes.contactInfo]);

  useEffect(() => {
    if (changes.socialNetworks.length > 0) {
      setSocialNetworksList(changes.socialNetworks);
    }
  }, [changes.socialNetworks]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newContactType, setNewContactType] = useState('phone');
  const [newContactLabel, setNewContactLabel] = useState('');
  const [newContactContent, setNewContactContent] = useState('');
  const [newContactColor, setNewContactColor] = useState('');

  // Estados para modal de redes sociales
  const [showSocialModal, setShowSocialModal] = useState(false);
  const [newSocialType, setNewSocialType] = useState('facebook');
  const [newSocialUrl, setNewSocialUrl] = useState('');
  const [editingSocialId, setEditingSocialId] = useState<string | null>(null);

  // Estados para drag and drop
  const isSwapped = getLayoutSwap('contacto');
  const [draggedColumn, setDraggedColumn] = useState<'map' | 'contact' | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<'map' | 'contact' | null>(null);

  // Funciones para drag and drop
  const handleDragStart = (column: 'map' | 'contact') => (e: React.DragEvent) => {
    if (!editMode) {
      e.preventDefault();
      return;
    }
    
    e.stopPropagation();
    setDraggedColumn(column);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', column);
    e.dataTransfer.setData('drag-type', 'column');
    
    const dragImage = document.createElement('div');
    dragImage.style.position = 'absolute';
    dragImage.style.top = '-1000px';
    dragImage.style.padding = '20px';
    dragImage.style.background = 'linear-gradient(to right, #9333ea, #3b82f6)';
    dragImage.style.color = 'white';
    dragImage.style.borderRadius = '8px';
    dragImage.style.fontWeight = 'bold';
    dragImage.textContent = column === 'map' ? 'Moviendo Mapa...' : 'Moviendo Info...';
    document.body.appendChild(dragImage);
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const handleDragOver = (column: 'map' | 'contact') => (e: React.DragEvent) => {
    if (!editMode || !draggedColumn || draggedColumn === column) return;
    
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';
    setDragOverColumn(column);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.stopPropagation();
    const relatedTarget = e.relatedTarget as HTMLElement;
    if (!relatedTarget || !(e.currentTarget as HTMLElement).contains(relatedTarget)) {
      setDragOverColumn(null);
    }
  };

  const handleDrop = (column: 'map' | 'contact') => (e: React.DragEvent) => {
    if (!editMode || !draggedColumn || draggedColumn === column) return;
    
    e.preventDefault();
    e.stopPropagation();
    
    toggleLayoutSwap('contacto');
    setDraggedColumn(null);
    setDragOverColumn(null);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    e.stopPropagation();
    setDraggedColumn(null);
    setDragOverColumn(null);
  };

  // Clases para los efectos visuales de arrastre
  const getColumnClasses = (column: 'map' | 'contact', baseClasses: string) => {
    let classes = baseClasses;
    
    if (!editMode) return classes;
    
    if (draggedColumn === column) {
      classes += ' opacity-50 scale-95 cursor-grabbing';
    } 
    else if (draggedColumn && dragOverColumn === column) {
      classes += ' ring-4 ring-purple-500 ring-opacity-50 bg-purple-50 scale-105 transition-all duration-200';
    }
    else if (!draggedColumn) {
      classes += ' cursor-grab hover:ring-2 hover:ring-purple-300 transition-all';
    }
    
    return classes;
  };

  // Función para agregar nuevo campo
  const handleAddContact = () => {
    const selectedType = contactTypes.find(t => t.value === newContactType);
    if (!newContactLabel || !newContactContent) return;

    const newContact: ContactInfo = {
      id: `contact-${Date.now()}`,
      type: newContactType,
      label: newContactLabel,
      content: newContactContent,
      color: newContactColor || selectedType?.color
    };

    const updatedList = [...contactInfoList, newContact];
    setContactInfoList(updatedList);
    updateContactInfo(updatedList); // ✅ Registrar cambio inmediatamente
    
    // Log detallado del cambio
    console.log('%c➕ CAMBIO DETECTADO: Nueva Info de Contacto Agregada', 'color: #10b981; font-weight: bold; font-size: 14px;');
    console.log('  🆕 ID:', newContact.id);
    console.log('  📋 Tipo:', newContact.type);
    console.log('  🏷️ Label:', newContact.label);
    console.log('  📄 Contenido:', newContact.content);
    console.log('  📊 Total de campos:', updatedList.length);
    console.log('  💾 Guardado en contexto:', { contactInfo: updatedList });
    
    setShowAddModal(false);
    setNewContactLabel('');
    setNewContactContent('');
    setNewContactColor('');
  };

  // Función para eliminar campo
  const handleDeleteContact = (id: string) => {
    if (contactInfoList.length <= 1) {
      alert('Debe mantener al menos un campo de contacto');
      return;
    }
    const updatedList = contactInfoList.filter(c => c.id !== id);
    setContactInfoList(updatedList);
    updateContactInfo(updatedList); // ✅ Registrar cambio inmediatamente
    
    // Log detallado del cambio
    console.log('%c🗑️ CAMBIO DETECTADO: Info de Contacto Eliminada', 'color: #ef4444; font-weight: bold; font-size: 14px;');
    console.log('  ❌ ID eliminado:', id);
    console.log('  📊 Campos restantes:', updatedList.length);
    console.log('  💾 Guardado en contexto:', { contactInfo: updatedList });
  };

  // Funciones para redes sociales
  const handleAddSocial = () => {
    if (!newSocialUrl) return;

    if (editingSocialId) {
      // Editar red social existente
      const updatedList = socialNetworksList.map(s => 
        s.id === editingSocialId ? { ...s, type: newSocialType, url: newSocialUrl } : s
      );
      setSocialNetworksList(updatedList);
      updateSocialNetworks(updatedList); // ✅ Registrar cambio inmediatamente
      
      // Log detallado del cambio
      console.log('%c✏️ CAMBIO DETECTADO: Red Social Editada', 'color: #3b82f6; font-weight: bold; font-size: 14px;');
      console.log('  📝 ID:', editingSocialId);
      console.log('  🔗 Tipo:', newSocialType);
      console.log('  🌐 URL:', newSocialUrl);
      console.log('  📊 Total de redes:', updatedList.length);
      console.log('  💾 Guardado en contexto:', { socialNetworks: updatedList });
      
      setEditingSocialId(null);
    } else {
      // Agregar nueva red social
      const newSocial: SocialNetwork = {
        id: `social-${Date.now()}`,
        type: newSocialType,
        url: newSocialUrl
      };
      const updatedList = [...socialNetworksList, newSocial];
      setSocialNetworksList(updatedList);
      updateSocialNetworks(updatedList); // ✅ Registrar cambio inmediatamente
      
      // Log detallado del cambio
      console.log('%c➕ CAMBIO DETECTADO: Nueva Red Social Agregada', 'color: #10b981; font-weight: bold; font-size: 14px;');
      console.log('  🆕 ID:', newSocial.id);
      console.log('  🔗 Tipo:', newSocial.type);
      console.log('  🌐 URL:', newSocial.url);
      console.log('  📊 Total de redes:', updatedList.length);
      console.log('  💾 Guardado en contexto:', { socialNetworks: updatedList });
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
    const updatedList = socialNetworksList.filter(s => s.id !== id);
    setSocialNetworksList(updatedList);
    updateSocialNetworks(updatedList); // ✅ Registrar cambio inmediatamente
    
    // Log detallado del cambio
    console.log('%c🗑️ CAMBIO DETECTADO: Red Social Eliminada', 'color: #ef4444; font-weight: bold; font-size: 14px;');
    console.log('  ❌ ID eliminado:', id);
    console.log('  📊 Redes restantes:', updatedList.length);
    console.log('  💾 Guardado en contexto:', { socialNetworks: updatedList });
  };

  return (
    <DeletableSection sectionId="contact-section" sectionName="Contacto">
      <section id="contacto" className="py-16 bg-gray-50 relative">
        {/* Indicador de ayuda */}
        {editMode && !draggedColumn && (
          <div className="absolute top-4 right-4 z-10">
            <div className="flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-4 py-2 rounded-lg shadow-md border border-purple-200">
              <MoveHorizontal size={18} className="animate-pulse" />
              <span className="text-sm font-medium">Arrastra para intercambiar columnas</span>
            </div>
          </div>
        )}

        {/* Indicador mientras se arrastra */}
        {draggedColumn && (
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-none">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg shadow-2xl animate-bounce">
              <div className="flex items-center gap-3">
                <MoveHorizontal size={24} className="animate-pulse" />
                <span className="font-bold text-lg">
                  Suelta en la otra columna para intercambiar
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <EditableElementWrapper elementId="contact-title" elementType="text">
              <EditableText
                id="contact-title"
                defaultContent="Contáctanos"
                className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
                tag="h2"
              />
            </EditableElementWrapper>
            
            <EditableElementWrapper elementId="contact-subtitle" elementType="text">
              <EditableText
                id="contact-subtitle"
                defaultContent="Estamos aquí para ayudarle con todas sus necesidades contables y tributarias. No dude en ponerse en contacto con nosotros."
                className="text-lg text-gray-600 max-w-2xl mx-auto"
                tag="p"
              />
            </EditableElementWrapper>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div 
              className={isSwapped ? "space-y-6 order-2 relative" : "space-y-6 order-1 relative"}
            >
              {/* Handle de arrastre */}
              {editMode && (
                <div
                  draggable={true}
                  onDragStart={handleDragStart('contact')}
                  onDragEnd={handleDragEnd}
                  className={`absolute -top-4 left-1/2 transform -translate-x-1/2 z-30 px-6 py-2 rounded-full shadow-lg flex items-center gap-2 transition-all ${
                    draggedColumn === 'contact' 
                      ? 'bg-purple-700 cursor-grabbing scale-110' 
                      : 'bg-purple-600 hover:bg-purple-700 cursor-grab hover:scale-110'
                  }`}
                  title="Arrastra para mover esta columna"
                >
                  <MoveHorizontal size={18} className="text-white" />
                  <span className="text-white text-sm font-semibold">Arrastra aquí</span>
                </div>
              )}

              <div 
                className={getColumnClasses('contact', "bg-white rounded-lg shadow-md p-8")}
                onDragOver={handleDragOver('contact')}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop('contact')}
              >
                <div className="flex items-center justify-between mb-6">
                  <EditableElementWrapper elementId="contact-info-title" elementType="text">
                    <EditableText
                      id="contact-info-title"
                      defaultContent="Información de Contacto"
                      tag="h3"
                      className="text-gray-900"
                    />
                  </EditableElementWrapper>
                  
                  {editMode && (
                    <button
                      onClick={() => setShowAddModal(true)}
                      className="flex items-center gap-2 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm font-semibold"
                      title="Agregar información de contacto"
                    >
                      <Plus size={16} />
                      <span>Agregar</span>
                    </button>
                  )}
                </div>
                
                {/* Campos de contacto dinámicos */}
                <div className="space-y-6">
                  {contactInfoList.map((contactInfo, index) => {
                    const typeConfig = contactTypes.find(t => t.value === contactInfo.type) || contactTypes[0];
                    const IconComponent = typeConfig.icon;
                    const defaultColor = contactInfo.color || typeConfig.color;
                    
                    return (
                      <div key={contactInfo.id} className={`flex items-start gap-4 ${index !== contactInfoList.length - 1 ? 'mb-6' : ''} relative group`}>
                        {editMode && (
                          <button
                            onClick={() => handleDeleteContact(contactInfo.id)}
                            className="absolute -top-2 -left-2 w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-100 transition-opacity shadow-lg z-10"
                            title="Eliminar este campo"
                          >
                            <X size={14} />
                          </button>
                        )}
                        <EditableColor
                          id={`${contactInfo.id}-circle-color`}
                          defaultColor={defaultColor}
                          className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                        >
                          <IconComponent className="w-6 h-6 text-white" />
                        </EditableColor>
                        <div className="flex-1">
                          <EditableText
                            id={`${contactInfo.id}-label`}
                            defaultContent={contactInfo.label}
                            tag="h4"
                            className="text-gray-900 mb-1"
                          />
                          
                          <EditableText
                            id={`${contactInfo.id}-content`}
                            defaultContent={contactInfo.content}
                            className="text-gray-600 whitespace-pre-line"
                            tag="p"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Redes Sociales */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <EditableElementWrapper elementId="contact-social-title" elementType="text">
                      <EditableText
                        id="contact-social-title"
                        defaultContent="Síguenos en Redes Sociales"
                        className="font-bold text-gray-900"
                        tag="h4"
                      />
                    </EditableElementWrapper>
                    
                    {editMode && (
                      <button
                        onClick={() => {
                          setEditingSocialId(null);
                          setShowSocialModal(true);
                          const selectedNetwork = socialNetworks.find(n => n.value === newSocialType);
                          setNewSocialUrl(selectedNetwork?.defaultUrl || '');
                        }}
                        className="flex items-center gap-1 px-2 py-1 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors text-xs font-semibold"
                        title="Agregar red social"
                      >
                        <Plus size={14} />
                        <span>Red Social</span>
                      </button>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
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
                            className={`w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform ${
                              isGradient ? 'bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]' : ''
                            } ${editMode ? 'cursor-pointer ring-2 ring-transparent hover:ring-blue-400' : ''}`}
                            style={!isGradient ? { backgroundColor: networkConfig.color } : {}}
                            aria-label={networkConfig.label}
                            title={editMode ? `Clic para editar ${networkConfig.label}` : networkConfig.label}
                          >
                            {networkConfig.svg}
                          </button>
                          
                          {editMode && (
                            <button
                              onClick={() => handleDeleteSocial(social.id)}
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
              </div>
            </div>

            {/* Google Maps */}
            <div 
              className={isSwapped ? "order-1 relative" : "order-2 relative"}
            >
              {editMode && (
                <div
                  draggable={true}
                  onDragStart={handleDragStart('map')}
                  onDragEnd={handleDragEnd}
                  className={`absolute -top-4 left-1/2 transform -translate-x-1/2 z-30 px-6 py-2 rounded-full shadow-lg flex items-center gap-2 transition-all ${
                    draggedColumn === 'map' 
                      ? 'bg-purple-700 cursor-grabbing scale-110' 
                      : 'bg-purple-600 hover:bg-purple-700 cursor-grab hover:scale-110'
                  }`}
                  title="Arrastra para mover esta columna"
                >
                  <MoveHorizontal size={18} className="text-white" />
                  <span className="text-white text-sm font-semibold">Arrastra aquí</span>
                </div>
              )}

              <div
                className={getColumnClasses('map', "bg-white rounded-lg shadow-md overflow-hidden h-[600px]")}
                onDragOver={handleDragOver('map')}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop('map')}
              >
                <EditableMap
                  id="contact-map"
                  defaultUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7989374857595!2d-78.48788042404668!3d-0.18011799980567447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a103cdfffff%3A0x6b9f0c6c1e2e8c5d!2sQuito%2C%20Ecuador!5e0!3m2!1ses!2sec!4v1703091234567!5m2!1ses!2sec"
                  className="w-full h-full"
                  title="Ubicación de Goldline & Company"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Modal para agregar nueva información de contacto */}
        {showAddModal && editMode && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4" onClick={() => setShowAddModal(false)}>
            <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Agregar Información de Contacto</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tipo de Información
                  </label>
                  <select
                    value={newContactType}
                    onChange={(e) => {
                      setNewContactType(e.target.value);
                      const selected = contactTypes.find(t => t.value === e.target.value);
                      setNewContactLabel(selected?.label || '');
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  >
                    {contactTypes.map(type => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Etiqueta
                  </label>
                  <input
                    type="text"
                    value={newContactLabel}
                    onChange={(e) => setNewContactLabel(e.target.value)}
                    placeholder="Ej: Teléfono Principal"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Información
                  </label>
                  <textarea
                    value={newContactContent}
                    onChange={(e) => setNewContactContent(e.target.value)}
                    placeholder="Ingrese la información de contacto..."
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Color del Círculo (opcional)
                  </label>
                  <input
                    type="color"
                    value={newContactColor || '#3b82f6'}
                    onChange={(e) => setNewContactColor(e.target.value)}
                    className="w-full h-12 border border-gray-300 rounded-lg cursor-pointer"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Si no selecciona un color, se usará el color predeterminado del tipo.
                  </p>
                </div>

                {newContactLabel && newContactContent && (
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <p className="text-xs font-semibold text-gray-600 mb-2">VISTA PREVIA:</p>
                    <div className="flex items-start gap-3">
                      {(() => {
                        const typeConfig = contactTypes.find(t => t.value === newContactType);
                        const IconComponent = typeConfig?.icon || Phone;
                        const previewColor = newContactColor || typeConfig?.color || '#3b82f6';
                        return (
                          <div 
                            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: previewColor }}
                          >
                            <IconComponent className="w-5 h-5 text-white" />
                          </div>
                        );
                      })()}
                      <div>
                        <h4 className="font-semibold text-gray-900">{newContactLabel}</h4>
                        <p className="text-sm text-gray-600 whitespace-pre-line">{newContactContent}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleAddContact}
                    disabled={!newContactLabel || !newContactContent}
                    className="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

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
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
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
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Ingrese la URL completa de su perfil en esta red social
                  </p>
                </div>

                {newSocialUrl && (
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <p className="text-xs font-semibold text-gray-600 mb-3">VISTA PREVIA:</p>
                    <div className="flex items-center gap-3">
                      {(() => {
                        const networkConfig = socialNetworks.find(n => n.value === newSocialType);
                        if (!networkConfig) return null;
                        const isGradient = networkConfig.gradient;
                        return (
                          <>
                            <div 
                              className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                isGradient ? 'bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]' : ''
                              }`}
                              style={!isGradient ? { backgroundColor: networkConfig.color } : {}}
                            >
                              {networkConfig.svg}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{networkConfig.label}</p>
                              <p className="text-sm text-gray-600 truncate max-w-[250px]">{newSocialUrl}</p>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  </div>
                )}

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
                    className="flex-1 px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
                  >
                    {editingSocialId ? 'Guardar Cambios' : 'Agregar'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </DeletableSection>
  );
}