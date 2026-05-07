// Import all components from the kit
import {
  // Provider
  PrimeReactProvider,
  // Button
  Button,
  SpeedDial,
  SplitButton,
  // Form
  AutoComplete,
  Calendar,
  CascadeSelect,
  Checkbox,
  Chips,
  ColorPicker,
  Dropdown,
  Editor,
  FloatLabel,
  IconField,
  InputIcon,
  InputMask,
  InputNumber,
  InputOtp,
  InputSwitch,
  InputText,
  InputTextarea,
  Knob,
  ListBox,
  Mention,
  MultiSelect,
  MultiStateCheckbox,
  Password,
  RadioButton,
  Rating,
  SelectButton,
  Slider,
  ToggleButton,
  TreeSelect,
  // Data
  DataTable,
  Column,
  DataView,
  DataScroller,
  OrderList,
  OrganizationChart,
  Paginator,
  PickList,
  Tree,
  TreeTable,
  Timeline,
  VirtualScroller,
  // Panel
  Accordion,
  AccordionTab,
  Card,
  DeferredContent,
  Divider,
  Fieldset,
  Panel,
  ScrollPanel,
  Splitter,
  SplitterPanel,
  Stepper,
  StepperPanel,
  TabView,
  TabPanel,
  Toolbar,
  // Overlay
  ConfirmDialog,
  confirmDialog,
  ConfirmPopup,
  confirmPopup,
  Dialog,
  OverlayPanel,
  Sidebar,
  Tooltip,
  // File
  FileUpload,
  // Menu
  BreadCrumb,
  ContextMenu,
  Dock,
  MegaMenu,
  Menu,
  Menubar,
  PanelMenu,
  Steps,
  TabMenu,
  TieredMenu,
  // Messages
  Message,
  Messages,
  Toast,
  // Media
  Carousel,
  Galleria,
  Image,
  // Misc
  Avatar,
  Badge,
  BlockUI,
  Chip,
  Inplace,
  InplaceDisplay,
  InplaceContent,
  MeterGroup,
  ProgressBar,
  ProgressSpinner,
  ScrollTop,
  Skeleton,
  Tag,
  Terminal,
  TerminalService,
} from '../components';
import { useState, useRef, useEffect } from 'react';
import '../styles/index.css';
import '../styles/tailwind.css';

export default function App() {
  const [dialogVisible, setDialogVisible] = useState(false);
  const [checked, setChecked] = useState(false);
  const [selectedRadio, setSelectedRadio] = useState('Option1');
  const [toggleValue, setToggleValue] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedCities, setSelectedCities] = useState([]);
  const [date, setDate] = useState(null);
  const [autoValue, setAutoValue] = useState('');
  const [autoItems, setAutoItems] = useState<string[]>([]);
  const [cascadeValue, setCascadeValue] = useState(null);
  const [chipsValue, setChipsValue] = useState<string[]>([]);
  const [colorValue, setColorValue] = useState('1976D2');
  const [editorValue, setEditorValue] = useState('');
  const [inputMaskValue, setInputMaskValue] = useState('');
  const [switchValue, setSwitchValue] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [knobValue, setKnobValue] = useState(60);
  const [listboxValue, setListboxValue] = useState(null);
  const [mentionValue, setMentionValue] = useState('');
  const [multiStateValue, setMultiStateValue] = useState<string>('public');
  const [ratingValue, setRatingValue] = useState<number | null>(null);
  const [selectButtonValue, setSelectButtonValue] = useState('');
  const [treeSelectValue, setTreeSelectValue] = useState(null);
  const [orderListValue, setOrderListValue] = useState<any[]>([]);
  const [pickListSource, setPickListSource] = useState<any[]>([]);
  const [pickListTarget, setPickListTarget] = useState<any[]>([]);
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(10);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [deferredLoaded, setDeferredLoaded] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [blockedPanel, setBlockedPanel] = useState(false);
  const [inplaceActive, setInplaceActive] = useState(false);
  const toast = useRef<Toast>(null);
  const messages = useRef<Messages>(null);
  const overlayPanel = useRef<OverlayPanel>(null);
  const contextMenuRef = useRef<ContextMenu>(null);

  const cities = [
    { name: 'Roma', code: 'RM' },
    { name: 'Milano', code: 'MI' },
    { name: 'Napoli', code: 'NA' },
    { name: 'Torino', code: 'TO' }
  ];

  const autoCompleteSuggestions = ['React', 'Angular', 'Vue', 'Svelte', 'Next.js', 'Nuxt.js', 'Gatsby'];

  const cascadeOptions = [
    {
      name: 'Italia',
      code: 'IT',
      states: [
        { name: 'Lazio', cities: [{ name: 'Roma' }, { name: 'Latina' }] },
        { name: 'Lombardia', cities: [{ name: 'Milano' }, { name: 'Bergamo' }] }
      ]
    },
    {
      name: 'Francia',
      code: 'FR',
      states: [
        { name: 'Île-de-France', cities: [{ name: 'Parigi' }, { name: 'Versailles' }] }
      ]
    }
  ];

  const selectButtonOptions = [
    { label: 'Opzione 1', value: 'opt1' },
    { label: 'Opzione 2', value: 'opt2' },
    { label: 'Opzione 3', value: 'opt3' }
  ];

  const mentionSuggestions = [
    { nickname: 'mario_rossi', fullname: 'Mario Rossi' },
    { nickname: 'anna_verdi', fullname: 'Anna Verdi' },
    { nickname: 'luca_bianchi', fullname: 'Luca Bianchi' }
  ];

  const multiStateOptions = [
    { value: 'public', icon: 'pi pi-globe' },
    { value: 'protected', icon: 'pi pi-lock-open' },
    { value: 'private', icon: 'pi pi-lock' }
  ];

  const searchAutoComplete = (event: any) => {
    const filtered = autoCompleteSuggestions.filter((item) =>
      item.toLowerCase().includes(event.query.toLowerCase())
    );
    setAutoItems(filtered);
  };

  const onMentionSearch = (event: any) => {
    const query = event.query;
    const filtered = mentionSuggestions.filter((item) =>
      item.nickname.toLowerCase().includes(query.toLowerCase())
    );
    return filtered;
  };

  const menuModel = [
    {
      label: 'File',
      icon: 'pi pi-file',
      items: [
        { label: 'Nuovo', icon: 'pi pi-plus', command: () => toast.current?.show({ severity: 'info', summary: 'Nuovo', detail: 'File creato' }) },
        { label: 'Apri', icon: 'pi pi-folder-open' },
        { separator: true },
        { label: 'Esci', icon: 'pi pi-times' }
      ]
    },
    {
      label: 'Modifica',
      icon: 'pi pi-pencil',
      items: [
        { label: 'Copia', icon: 'pi pi-copy' },
        { label: 'Incolla', icon: 'pi pi-clone' }
      ]
    },
    {
      label: 'Aiuto',
      icon: 'pi pi-question-circle',
      items: [
        { label: 'Documentazione', icon: 'pi pi-book' },
        { label: 'Informazioni', icon: 'pi pi-info-circle' }
      ]
    }
  ];

  const megaMenuModel = [
    {
      label: 'Prodotti',
      icon: 'pi pi-box',
      items: [
        [
          {
            label: 'Elettronica',
            items: [
              { label: 'Laptop' },
              { label: 'Smartphone' },
              { label: 'Tablet' }
            ]
          }
        ],
        [
          {
            label: 'Abbigliamento',
            items: [
              { label: 'Magliette' },
              { label: 'Pantaloni' },
              { label: 'Scarpe' }
            ]
          }
        ]
      ]
    },
    {
      label: 'Servizi',
      icon: 'pi pi-cog'
    }
  ];

  const dockItems = [
    {
      label: 'Finder',
      icon: () => <i className="pi pi-home text-2xl"></i>,
      command: () => toast.current?.show({ severity: 'info', summary: 'Finder' })
    },
    {
      label: 'Calendario',
      icon: () => <i className="pi pi-calendar text-2xl"></i>,
      command: () => toast.current?.show({ severity: 'info', summary: 'Calendario' })
    },
    {
      label: 'Mail',
      icon: () => <i className="pi pi-envelope text-2xl"></i>,
      command: () => toast.current?.show({ severity: 'info', summary: 'Mail' })
    },
    {
      label: 'Foto',
      icon: () => <i className="pi pi-image text-2xl"></i>,
      command: () => toast.current?.show({ severity: 'info', summary: 'Foto' })
    }
  ];

  const panelMenuModel = [
    {
      label: 'Dashboard',
      icon: 'pi pi-home',
      items: [
        { label: 'Analytics', icon: 'pi pi-chart-line' },
        { label: 'Reports', icon: 'pi pi-file' }
      ]
    },
    {
      label: 'Impostazioni',
      icon: 'pi pi-cog',
      items: [
        { label: 'Profilo', icon: 'pi pi-user' },
        { label: 'Sicurezza', icon: 'pi pi-lock' },
        { label: 'Privacy', icon: 'pi pi-shield' }
      ]
    }
  ];

  const tabMenuModel = [
    { label: 'Home', icon: 'pi pi-home' },
    { label: 'Calendar', icon: 'pi pi-calendar' },
    { label: 'Edit', icon: 'pi pi-pencil' },
    { label: 'Documentation', icon: 'pi pi-file' },
    { label: 'Settings', icon: 'pi pi-cog' }
  ];

  useEffect(() => {
    setOrderListValue(orderListProducts);
    setPickListSource(pickListProducts);

    TerminalService.on('command', (command: string) => {
      let response = '';
      switch (command.toLowerCase()) {
        case 'help':
          response = 'Comandi disponibili: help, date, greet, clear';
          break;
        case 'date':
          response = new Date().toLocaleString();
          break;
        case 'greet':
          response = 'Ciao! Benvenuto nel terminale.';
          break;
        case 'clear':
          response = '';
          break;
        default:
          response = `Comando sconosciuto: ${command}`;
      }
      TerminalService.emit('response', response);
    });

    return () => {
      TerminalService.off('command');
    };
  }, []);

  const speedDialItems = [
    {
      label: 'Aggiungi',
      icon: 'pi pi-plus',
      command: () => {
        toast.current?.show({ severity: 'info', summary: 'Aggiungi', detail: 'Aggiungi cliccato' });
      }
    },
    {
      label: 'Modifica',
      icon: 'pi pi-pencil',
      command: () => {
        toast.current?.show({ severity: 'info', summary: 'Modifica', detail: 'Modifica cliccato' });
      }
    },
    {
      label: 'Elimina',
      icon: 'pi pi-trash',
      command: () => {
        toast.current?.show({ severity: 'error', summary: 'Elimina', detail: 'Elimina cliccato' });
      }
    },
    {
      label: 'Carica',
      icon: 'pi pi-upload',
      command: () => {
        toast.current?.show({ severity: 'info', summary: 'Carica', detail: 'Carica cliccato' });
      }
    }
  ];

  const splitButtonItems = [
    {
      label: 'Aggiorna',
      icon: 'pi pi-refresh',
      command: () => {
        toast.current?.show({ severity: 'success', summary: 'Aggiornato', detail: 'Dati aggiornati' });
      }
    },
    {
      label: 'Elimina',
      icon: 'pi pi-times',
      command: () => {
        toast.current?.show({ severity: 'error', summary: 'Eliminato', detail: 'Dati eliminati' });
      }
    },
    {
      label: 'React Website',
      icon: 'pi pi-external-link',
      command: () => {
        window.location.href = 'https://react.dev';
      }
    }
  ];

  const tableData = [
    { id: 1, name: 'Anna Rossi', email: 'anna@example.com', role: 'Developer', status: 'Attivo', salary: 55000 },
    { id: 2, name: 'Marco Bianchi', email: 'marco@example.com', role: 'Designer', status: 'Attivo', salary: 48000 },
    { id: 3, name: 'Laura Verdi', email: 'laura@example.com', role: 'Manager', status: 'Inattivo', salary: 72000 },
    { id: 4, name: 'Giulia Neri', email: 'giulia@example.com', role: 'Developer', status: 'Attivo', salary: 58000 },
    { id: 5, name: 'Paolo Gialli', email: 'paolo@example.com', role: 'QA', status: 'Attivo', salary: 45000 },
    { id: 6, name: 'Sara Blu', email: 'sara@example.com', role: 'Developer', status: 'Attivo', salary: 60000 },
    { id: 7, name: 'Francesco Rosa', email: 'francesco@example.com', role: 'Designer', status: 'Inattivo', salary: 50000 },
    { id: 8, name: 'Chiara Viola', email: 'chiara@example.com', role: 'Manager', status: 'Attivo', salary: 75000 }
  ];

  const products = [
    { id: '1', code: 'LPT001', name: 'Laptop Pro', category: 'Electronics', quantity: 15, price: 1200 },
    { id: '2', code: 'PHN001', name: 'Smartphone X', category: 'Electronics', quantity: 30, price: 800 },
    { id: '3', code: 'HDN001', name: 'Headphones', category: 'Audio', quantity: 50, price: 150 },
    { id: '4', code: 'MUS001', name: 'Wireless Mouse', category: 'Accessories', quantity: 100, price: 35 },
    { id: '5', code: 'KYB001', name: 'Mechanical Keyboard', category: 'Accessories', quantity: 45, price: 120 },
    { id: '6', code: 'MON001', name: '4K Monitor', category: 'Electronics', quantity: 20, price: 450 }
  ];

  const orderListProducts = [
    { id: '1', name: 'Laptop Pro', category: 'Electronics', price: 1200 },
    { id: '2', name: 'Smartphone X', category: 'Electronics', price: 800 },
    { id: '3', name: 'Headphones', category: 'Audio', price: 150 },
    { id: '4', name: 'Wireless Mouse', category: 'Accessories', price: 35 }
  ];

  const pickListProducts = [
    { id: '1', name: 'Laptop Pro', category: 'Electronics' },
    { id: '2', name: 'Smartphone X', category: 'Electronics' },
    { id: '3', name: 'Headphones', category: 'Audio' },
    { id: '4', name: 'Wireless Mouse', category: 'Accessories' },
    { id: '5', name: 'Mechanical Keyboard', category: 'Accessories' },
    { id: '6', name: '4K Monitor', category: 'Electronics' }
  ];

  const orgChartData = [
    {
      label: 'CEO',
      expanded: true,
      data: { name: 'Maria Rossi', avatar: 'MR' },
      children: [
        {
          label: 'CTO',
          expanded: true,
          data: { name: 'Luca Bianchi', avatar: 'LB' },
          children: [
            { label: 'Dev Team Lead', data: { name: 'Anna Verdi', avatar: 'AV' } },
            { label: 'QA Lead', data: { name: 'Marco Neri', avatar: 'MN' } }
          ]
        },
        {
          label: 'CFO',
          expanded: true,
          data: { name: 'Sara Gialli', avatar: 'SG' },
          children: [
            { label: 'Accountant', data: { name: 'Paolo Blu', avatar: 'PB' } }
          ]
        }
      ]
    }
  ];

  const treeTableNodes = [
    {
      key: '0',
      data: { name: 'Applications', size: '200MB', type: 'Folder' },
      children: [
        {
          key: '0-0',
          data: { name: 'React', size: '25MB', type: 'Folder' },
          children: [
            { key: '0-0-0', data: { name: 'react.js', size: '15MB', type: 'JavaScript' } },
            { key: '0-0-1', data: { name: 'react-dom.js', size: '10MB', type: 'JavaScript' } }
          ]
        },
        { key: '0-1', data: { name: 'Editor', size: '150MB', type: 'Application' } }
      ]
    },
    {
      key: '1',
      data: { name: 'Documents', size: '75MB', type: 'Folder' },
      children: [
        { key: '1-0', data: { name: 'Work', size: '55MB', type: 'Folder' } },
        { key: '1-1', data: { name: 'Home', size: '20MB', type: 'Folder' } }
      ]
    }
  ];

  const virtualScrollerItems = Array.from({ length: 10000 }, (_, i) => ({
    id: i,
    name: `Item #${i}`,
    description: `Descrizione per l'item ${i}`
  }));

  const carouselImages = [
    { url: 'https://primefaces.org/cdn/primereact/images/galleria/galleria1.jpg', alt: 'Immagine 1' },
    { url: 'https://primefaces.org/cdn/primereact/images/galleria/galleria2.jpg', alt: 'Immagine 2' },
    { url: 'https://primefaces.org/cdn/primereact/images/galleria/galleria3.jpg', alt: 'Immagine 3' },
    { url: 'https://primefaces.org/cdn/primereact/images/galleria/galleria4.jpg', alt: 'Immagine 4' },
    { url: 'https://primefaces.org/cdn/primereact/images/galleria/galleria5.jpg', alt: 'Immagine 5' }
  ];

  const meterValues = [
    { label: 'Spazio Usato', value: 40, color: '#3B82F6' },
    { label: 'Disponibile', value: 35, color: '#10B981' },
    { label: 'Sistema', value: 25, color: '#F59E0B' }
  ];

  const menuItems = [
    { label: 'Home', icon: 'pi pi-home' },
    { label: 'Components', icon: 'pi pi-th-large' },
    { label: 'Docs', icon: 'pi pi-book' }
  ];

  const menubarEnd = (
    <div className="flex gap-2">
      <Button icon="pi pi-search" rounded text />
      <Button icon="pi pi-bell" rounded text />
    </div>
  );

  const timelineEvents = [
    { status: 'Ordine Ricevuto', date: '15/10/2020 10:30', icon: 'pi pi-shopping-cart', color: '#9C27B0' },
    { status: 'In Lavorazione', date: '15/10/2020 14:00', icon: 'pi pi-cog', color: '#673AB7' },
    { status: 'Spedito', date: '15/10/2020 16:15', icon: 'pi pi-shopping-cart', color: '#FF9800' },
    { status: 'Consegnato', date: '16/10/2020 10:00', icon: 'pi pi-check', color: '#607D8B' }
  ];

  const treeNodes = [
    {
      key: '0',
      label: 'Documents',
      data: 'Documents Folder',
      icon: 'pi pi-folder',
      children: [
        {
          key: '0-0',
          label: 'Work',
          data: 'Work Folder',
          icon: 'pi pi-folder',
          children: [
            { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-file', data: 'Expenses Document' },
            { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-file', data: 'Resume Document' }
          ]
        },
        { key: '0-1', label: 'Home', data: 'Home Folder', icon: 'pi pi-folder' }
      ]
    }
  ];

  const breadcrumbItems = [
    { label: 'Home' },
    { label: 'Components' },
    { label: 'Catalog' }
  ];

  const breadcrumbHome = { icon: 'pi pi-home', url: '#' };

  const stepItems = [
    { label: 'Personal' },
    { label: 'Address' },
    { label: 'Confirm' }
  ];


  return (
    <PrimeReactProvider>
      <div className="min-h-screen bg-gray-50">
        <Toast ref={toast} />
        <ConfirmDialog />

        <Menubar model={menuItems} end={menubarEnd} className="mb-6" />

        <div className="p-6 max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">PrimeReact Component Catalog</h1>
            <p className="text-gray-600">Catalogo completo dei componenti disponibili nel kit</p>
          </div>

          <div className="flex flex-col gap-6">
            <Card title="Button - Severity">
              <div className="flex flex-wrap gap-3">
                <Button label="Primary" />
                <Button label="Secondary" severity="secondary" />
                <Button label="Success" severity="success" />
                <Button label="Info" severity="info" />
                <Button label="Warning" severity="warning" />
                <Button label="Danger" severity="danger" />
                <Button label="Help" severity="help" />
                <Button label="Contrast" severity="contrast" />
              </div>
            </Card>

            <Card title="Button - Variants">
              <div className="flex flex-wrap gap-3 mb-4">
                <Button label="Default" />
                <Button label="Outlined" outlined />
                <Button label="Text" text />
                <Button label="Raised" raised />
                <Button label="Rounded" rounded />
              </div>
              <Divider />
              <div className="flex flex-wrap gap-3 mb-4">
                <Button label="Small" size="small" />
                <Button label="Normal" />
                <Button label="Large" size="large" />
              </div>
              <Divider />
              <div className="flex flex-wrap gap-3">
                <Button icon="pi pi-check" />
                <Button label="Icon Left" icon="pi pi-star" />
                <Button label="Icon Right" icon="pi pi-arrow-right" iconPos="right" />
                <Button icon="pi pi-check" rounded />
                <Button icon="pi pi-trash" severity="danger" rounded outlined />
                <Button label="Loading" loading />
                <Button label="Disabled" disabled />
              </div>
            </Card>

            <Card title="SplitButton">
              <div className="flex flex-wrap gap-3">
                <SplitButton label="Salva" model={splitButtonItems} onClick={() => toast.current?.show({ severity: 'success', summary: 'Salvato', detail: 'Dati salvati' })} />
                <SplitButton label="Salva" model={splitButtonItems} severity="secondary" outlined />
                <SplitButton label="Salva" model={splitButtonItems} severity="success" raised />
                <SplitButton label="Salva" model={splitButtonItems} severity="warning" text />
                <SplitButton label="Salva" model={splitButtonItems} severity="danger" size="small" />
              </div>
            </Card>

            <Card title="SpeedDial">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative h-64 border-2 border-dashed border-gray-300 rounded-lg">
                  <p className="text-sm text-gray-500 p-4">Linear (bottom-right)</p>
                  <SpeedDial model={speedDialItems} direction="up" style={{ right: '1rem', bottom: '1rem' }} />
                </div>
                <div className="relative h-64 border-2 border-dashed border-gray-300 rounded-lg">
                  <p className="text-sm text-gray-500 p-4">Circular (top-right)</p>
                  <SpeedDial model={speedDialItems} radius={80} type="circle" style={{ top: '1rem', right: '1rem' }} />
                </div>
                <div className="relative h-64 border-2 border-dashed border-gray-300 rounded-lg">
                  <p className="text-sm text-gray-500 p-4">Semi-Circle (top-left)</p>
                  <SpeedDial model={speedDialItems} radius={80} type="semi-circle" direction="down" style={{ top: '1rem', left: '1rem' }} />
                </div>
                <div className="relative h-64 border-2 border-dashed border-gray-300 rounded-lg">
                  <p className="text-sm text-gray-500 p-4">Quarter-Circle (bottom-left)</p>
                  <SpeedDial model={speedDialItems} radius={100} type="quarter-circle" direction="up-right" style={{ bottom: '1rem', left: '1rem' }} />
                </div>
              </div>
            </Card>

            <Card title="Form - Componenti Base">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="inputtext">InputText</label>
                  <InputText id="inputtext" placeholder="Inserisci testo" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="inputnumber">InputNumber</label>
                  <InputNumber id="inputnumber" placeholder="0" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="textarea">InputTextarea</label>
                  <InputTextarea id="textarea" rows={3} placeholder="Inserisci testo lungo" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="password">Password</label>
                  <Password id="password" placeholder="Password" toggleMask />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="inputmask">InputMask</label>
                  <InputMask id="inputmask" mask="99/99/9999" placeholder="gg/mm/aaaa" value={inputMaskValue} onChange={(e) => setInputMaskValue(e.value || '')} />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="inputotp">InputOtp</label>
                  <InputOtp id="inputotp" value={otpValue} onChange={(e) => setOtpValue(e.value || '')} length={6} />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="chips">Chips</label>
                  <Chips id="chips" value={chipsValue} onChange={(e) => setChipsValue(e.value || [])} placeholder="Aggiungi tag" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="colorpicker">ColorPicker</label>
                  <ColorPicker id="colorpicker" value={colorValue} onChange={(e) => setColorValue(e.value || '')} />
                </div>
              </div>
            </Card>

            <Card title="Form - Float Label & Icon Field">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FloatLabel>
                  <InputText id="floatlabel" />
                  <label htmlFor="floatlabel">Float Label</label>
                </FloatLabel>

                <IconField iconPosition="left">
                  <InputIcon className="pi pi-search" />
                  <InputText placeholder="Cerca" />
                </IconField>

                <IconField iconPosition="right">
                  <InputIcon className="pi pi-spin pi-spinner" />
                  <InputText placeholder="Loading..." />
                </IconField>

                <div className="flex flex-col gap-2">
                  <label>Icon Field con icona personalizzata</label>
                  <IconField iconPosition="left">
                    <InputIcon className="pi pi-envelope" />
                    <InputText placeholder="Email" />
                  </IconField>
                </div>
              </div>
            </Card>

            <Card title="Form - Dropdown & Select">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="autocomplete">AutoComplete</label>
                  <AutoComplete id="autocomplete" value={autoValue} suggestions={autoItems} completeMethod={searchAutoComplete} onChange={(e) => setAutoValue(e.value)} placeholder="Cerca framework" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="dropdown">Dropdown</label>
                  <Dropdown id="dropdown" value={selectedCity} options={cities} onChange={(e) => setSelectedCity(e.value)} optionLabel="name" placeholder="Seleziona una città" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="multiselect">MultiSelect</label>
                  <MultiSelect id="multiselect" value={selectedCities} options={cities} onChange={(e) => setSelectedCities(e.value)} optionLabel="name" placeholder="Seleziona città" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="cascadeselect">CascadeSelect</label>
                  <CascadeSelect id="cascadeselect" value={cascadeValue} options={cascadeOptions} optionLabel="name" optionGroupLabel="name" optionGroupChildren={['states', 'cities']} placeholder="Seleziona una località" onChange={(e) => setCascadeValue(e.value)} />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="listbox">ListBox</label>
                  <ListBox id="listbox" value={listboxValue} options={cities} onChange={(e) => setListboxValue(e.value)} optionLabel="name" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="treeselect">TreeSelect</label>
                  <TreeSelect id="treeselect" value={treeSelectValue} options={treeNodes} onChange={(e) => setTreeSelectValue(e.value)} placeholder="Seleziona" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="selectbutton">SelectButton</label>
                  <SelectButton id="selectbutton" value={selectButtonValue} options={selectButtonOptions} onChange={(e) => setSelectButtonValue(e.value)} />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="calendar">Calendar</label>
                  <Calendar id="calendar" value={date} onChange={(e) => setDate(e.value)} placeholder="Seleziona data" showIcon />
                </div>
              </div>
            </Card>

            <Card title="Form - Checkbox & Radio">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <Checkbox inputId="checkbox" checked={checked} onChange={(e) => setChecked(e.checked ?? false)} />
                  <label htmlFor="checkbox">Checkbox</label>
                </div>

                <Divider />

                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <RadioButton inputId="radio1" value="Option1" checked={selectedRadio === 'Option1'} onChange={(e) => setSelectedRadio(e.value)} />
                    <label htmlFor="radio1">Option 1</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioButton inputId="radio2" value="Option2" checked={selectedRadio === 'Option2'} onChange={(e) => setSelectedRadio(e.value)} />
                    <label htmlFor="radio2">Option 2</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioButton inputId="radio3" value="Option3" checked={selectedRadio === 'Option3'} onChange={(e) => setSelectedRadio(e.value)} />
                    <label htmlFor="radio3">Option 3</label>
                  </div>
                </div>

                <Divider />

                <div className="flex items-center gap-2">
                  <MultiStateCheckbox value={multiStateValue} options={multiStateOptions} optionValue="value" onChange={(e) => setMultiStateValue(e.value)} />
                  <label>MultiStateCheckbox: {multiStateValue || 'none'}</label>
                </div>
              </div>
            </Card>

            <Card title="Form - Switch, Slider & Knob">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="inputswitch">InputSwitch</label>
                  <InputSwitch inputId="inputswitch" checked={switchValue} onChange={(e) => setSwitchValue(e.value)} />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="togglebutton">ToggleButton</label>
                  <ToggleButton checked={toggleValue} onChange={(e) => setToggleValue(e.value)} onLabel="On" offLabel="Off" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="slider">Slider: {sliderValue}</label>
                  <Slider id="slider" value={sliderValue} onChange={(e) => setSliderValue(e.value as number)} className="w-full" />
                </div>

                <div className="flex flex-col gap-2 items-center">
                  <label htmlFor="knob">Knob</label>
                  <Knob id="knob" value={knobValue} onChange={(e) => setKnobValue(e.value)} />
                </div>
              </div>
            </Card>
            <Card title="Form - Rating & Mention">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="rating">Rating</label>
                  <Rating id="rating" value={ratingValue} onChange={(e) => setRatingValue(e.value)} />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="mention">Mention (digita @)</label>
                  <Mention id="mention" value={mentionValue} onChange={(e) => setMentionValue(e.target.value)} suggestions={mentionSuggestions} onSearch={onMentionSearch} field="nickname" placeholder="Digita @ per menzionare" rows={3} />
                </div>
              </div>
            </Card>

            <Card title="Form - Editor">
              <div className="flex flex-col gap-2">
                <label htmlFor="editor">Editor</label>
                <Editor id="editor" value={editorValue} onTextChange={(e) => setEditorValue(e.htmlValue || '')} style={{ height: '200px' }} />
              </div>
            </Card>


            <Card title="Data Display">
              <DataTable value={tableData} stripedRows paginator rows={5}>
                <Column field="id" header="ID" sortable />
                <Column field="name" header="Nome" sortable />
                <Column field="email" header="Email" />
                <Column field="role" header="Ruolo" />
                <Column field="status" header="Status" body={(rowData) => (
                  <Tag value={rowData.status} severity={rowData.status === 'Attivo' ? 'success' : 'secondary'} />
                )} />
              </DataTable>
            </Card>


            <Card title="Progress & Loading">
              <div className="flex flex-col gap-4">
                <div>
                  <p className="mb-2">ProgressBar</p>
                  <ProgressBar value={50} />
                </div>
                <div>
                  <p className="mb-2">ProgressBar with Label</p>
                  <ProgressBar value={75} showValue />
                </div>
                <div>
                  <p className="mb-2">ProgressBar Colors</p>
                  <ProgressBar value={100} className="mb-2" />
                  <ProgressBar value={60} severity="success" className="mb-2" />
                  <ProgressBar value={40} severity="warning" className="mb-2" />
                  <ProgressBar value={20} severity="danger" />
                </div>
                <div className="flex gap-4 items-center">
                  <p>ProgressSpinner</p>
                  <ProgressSpinner style={{ width: '50px', height: '50px' }} />
                </div>
              </div>
            </Card>

            <Card title="Tags, Badges, Chips & Avatars">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-2">
                  <Tag value="Primary" severity="primary" />
                  <Tag value="Success" severity="success" />
                  <Tag value="Info" severity="info" />
                  <Tag value="Warning" severity="warning" />
                  <Tag value="Danger" severity="danger" />
                  <Tag icon="pi pi-star" value="Icon" />
                </div>
                <Divider />
                <div className="flex flex-wrap gap-3 items-center">
                  <Badge value="2" />
                  <Badge value="8" severity="success" />
                  <Badge value="!" severity="danger" />
                  <i className="pi pi-bell" style={{ fontSize: '2rem' }}>
                    <Badge value="5" />
                  </i>
                </div>
                <Divider />
                <div className="flex flex-wrap gap-2">
                  <Chip label="Default Chip" />
                  <Chip label="With Icon" icon="pi pi-user" />
                  <Chip label="Removable" removable />
                  <Chip label="Custom" icon="pi pi-star" removable />
                </div>
                <Divider />
                <div className="flex flex-wrap gap-3 items-center">
                  <Avatar label="P" size="large" />
                  <Avatar label="AB" size="large" shape="circle" style={{ backgroundColor: '#2196F3', color: '#fff' }} />
                  <Avatar icon="pi pi-user" size="large" />
                  <Avatar icon="pi pi-user" size="xlarge" shape="circle" />
                  <Avatar image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png" size="xlarge" shape="circle" />
                </div>
              </div>
            </Card>

            <Card title="Timeline">
              <Timeline value={timelineEvents} content={(item) => (
                <div>
                  <p className="font-medium mb-1">{item.status}</p>
                  <p className="text-sm text-gray-500">{item.date}</p>
                </div>
              )} marker={(item) => (
                <span className="flex items-center justify-center w-8 h-8 rounded-full" style={{ backgroundColor: item.color }}>
                  <i className={`${item.icon} text-white`}></i>
                </span>
              )} />
            </Card>

            <Card title="Messages">
              <div className="flex flex-col gap-3">
                <Message severity="success" text="Operazione completata con successo" />
                <Message severity="info" text="Informazione importante" />
                <Message severity="warn" text="Attenzione, verifica i dati" />
                <Message severity="error" text="Errore durante l'operazione" />
              </div>
            </Card>

            <Card title="Dialog">
              <Button label="Apri Dialog" onClick={() => setDialogVisible(true)} />
              <Dialog header="Header Dialog" visible={dialogVisible} style={{ width: '50vw' }} onHide={() => setDialogVisible(false)}>
                <p className="m-0">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </Dialog>
            </Card>

            <Card title="Navigation">
              <div className="flex flex-col gap-4">
                <div>
                  <p className="mb-2 font-medium">BreadCrumb</p>
                  <BreadCrumb model={breadcrumbItems} home={breadcrumbHome} />
                </div>
                <Divider />
                <div>
                  <p className="mb-2 font-medium">Steps</p>
                  <Steps model={stepItems} activeIndex={1} />
                </div>
                <Divider />
                <div>
                  <p className="mb-2 font-medium">Toolbar</p>
                  <Toolbar start={<Button label="Nuovo" icon="pi pi-plus" />} end={<Button label="Salva" icon="pi pi-save" severity="success" />} />
                </div>
              </div>
            </Card>

            <Card title="Tree">
              <Tree value={treeNodes} />
            </Card>

            <Card title="Skeleton">
              <div className="flex flex-col gap-3">
                <Skeleton width="100%" height="2rem" />
                <Skeleton width="75%" height="1.5rem" />
                <Skeleton width="50%" height="1.5rem" />
                <div className="flex gap-3">
                  <Skeleton shape="circle" size="4rem" />
                  <div className="flex-1">
                    <Skeleton width="100%" height="1rem" className="mb-2" />
                    <Skeleton width="75%" height="1rem" />
                  </div>
                </div>
              </div>
            </Card>

            <Card title="Data - DataTable">
              <DataTable value={tableData} stripedRows paginator rows={5} tableStyle={{ minWidth: '50rem' }}>
                <Column field="id" header="ID" sortable />
                <Column field="name" header="Nome" sortable />
                <Column field="email" header="Email" />
                <Column field="role" header="Ruolo" sortable />
                <Column field="salary" header="Stipendio" body={(rowData) => `€${rowData.salary.toLocaleString()}`} sortable />
                <Column field="status" header="Status" body={(rowData) => (
                  <Tag value={rowData.status} severity={rowData.status === 'Attivo' ? 'success' : 'secondary'} />
                )} sortable />
              </DataTable>
            </Card>

            <Card title="Data - DataView">
              <DataView value={products.slice(0, 4)} itemTemplate={(product) => (
                <div className="p-4 border-b">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold mb-1">{product.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                      <Tag value={`${product.quantity} in stock`} severity="info" />
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-600">€{product.price}</p>
                      <Button label="Aggiungi" size="small" className="mt-2" />
                    </div>
                  </div>
                </div>
              )} />
            </Card>

            <Card title="Data - Paginator">
              <Paginator first={first} rows={rows} totalRecords={120} rowsPerPageOptions={[10, 20, 30]} onPageChange={(e) => { setFirst(e.first); setRows(e.rows); }} />
              <p className="mt-3 text-sm text-gray-600">Mostrando items da {first + 1} a {Math.min(first + rows, 120)} di 120</p>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card title="Data - OrderList">
                <OrderList value={orderListValue} onChange={(e) => setOrderListValue(e.value)} itemTemplate={(item) => (
                  <div className="flex justify-between items-center p-2">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.category}</p>
                    </div>
                    <span className="font-semibold">€{item.price}</span>
                  </div>
                )} header="Riordina Prodotti" />
              </Card>

              <Card title="Data - PickList">
                <PickList source={pickListSource} target={pickListTarget} onChange={(e) => { setPickListSource(e.source); setPickListTarget(e.target); }} itemTemplate={(item) => (
                  <div className="p-2">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">{item.category}</p>
                  </div>
                )} sourceHeader="Disponibili" targetHeader="Selezionati" sourceStyle={{ height: '300px' }} targetStyle={{ height: '300px' }} />
              </Card>
            </div>

            <Card title="Data - OrganizationChart">
              <OrganizationChart value={orgChartData} nodeTemplate={(node) => (
                <div className="flex flex-col items-center">
                  <Avatar label={node.data.avatar} size="large" shape="circle" style={{ backgroundColor: '#3B82F6', color: '#fff' }} className="mb-2" />
                  <p className="font-semibold">{node.data.name}</p>
                  <p className="text-sm text-gray-500">{node.label}</p>
                </div>
              )} />
            </Card>

            <Card title="Data - TreeTable">
              <TreeTable value={treeTableNodes} tableStyle={{ minWidth: '50rem' }}>
                <Column field="name" header="Nome" expander />
                <Column field="size" header="Dimensione" />
                <Column field="type" header="Tipo" />
              </TreeTable>
            </Card>

            <Card title="Data - Timeline">
              <Timeline value={timelineEvents} content={(item) => (
                <div>
                  <p className="font-medium mb-1">{item.status}</p>
                  <p className="text-sm text-gray-500">{item.date}</p>
                </div>
              )} marker={(item) => (
                <span className="flex items-center justify-center w-8 h-8 rounded-full" style={{ backgroundColor: item.color }}>
                  <i className={`${item.icon} text-white`}></i>
                </span>
              )} />
            </Card>

            <Card title="Data - Tree">
              <Tree value={treeNodes} className="w-full" />
            </Card>

            <Card title="Data - VirtualScroller">
              <VirtualScroller items={virtualScrollerItems} itemSize={50} itemTemplate={(item) => (
                <div className="p-3 border-b flex justify-between items-center">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">{item.description}</p>
                  </div>
                  <Badge value={item.id} />
                </div>
              )} className="border" style={{ height: '400px' }} />
            </Card>

            <Card title="Data - DataScroller">
              <DataScroller value={products} itemTemplate={(product) => (
                <div className="p-4 border-b">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold">{product.name}</h4>
                      <p className="text-sm text-gray-600">{product.category} - Code: {product.code}</p>
                      <Tag value={`${product.quantity} disponibili`} severity="success" className="mt-2" />
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold">€{product.price}</p>
                      <Button label="Dettagli" size="small" outlined className="mt-2" />
                    </div>
                  </div>
                </div>
              )} rows={3} inline scrollHeight="400px" header="Scorri per vedere altri prodotti" />
            </Card>

            <Card title="Panel - Card">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card title="Card Base">
                  <p className="m-0">Contenuto della card base con testo di esempio.</p>
                </Card>
                <Card title="Card con Header" subTitle="Sottotitolo">
                  <p className="m-0">Card con header e sottotitolo personalizzati.</p>
                </Card>
                <Card title="Card con Footer" footer={<Button label="Azione" />}>
                  <p className="m-0">Card con footer contenente un bottone.</p>
                </Card>
              </div>
            </Card>

            <Card title="Panel - Panel">
              <div className="flex flex-col gap-4">
                <Panel header="Panel Standard">
                  <p className="m-0">Contenuto del panel standard. I panel sono contenitori con header personalizzabili.</p>
                </Panel>
                <Panel header="Panel Espandibile" toggleable>
                  <p className="m-0">Questo panel può essere espanso e collassato cliccando sull'header.</p>
                </Panel>
                <Panel header="Panel Collassato" toggleable collapsed>
                  <p className="m-0">Questo panel parte collassato di default.</p>
                </Panel>
              </div>
            </Card>

            <Card title="Panel - Accordion">
              <Accordion activeIndex={0}>
                <AccordionTab header="Tab 1 - Informazioni">
                  <p className="m-0">Contenuto del primo accordion tab con informazioni dettagliate.</p>
                </AccordionTab>
                <AccordionTab header="Tab 2 - Dettagli">
                  <p className="m-0">Contenuto del secondo tab con maggiori dettagli sull'argomento.</p>
                </AccordionTab>
                <AccordionTab header="Tab 3 - Opzioni">
                  <p className="m-0">Contenuto del terzo tab con opzioni aggiuntive disponibili.</p>
                </AccordionTab>
                <AccordionTab header="Tab 4 - Configurazione">
                  <p className="m-0">Contenuto del quarto tab per la configurazione del sistema.</p>
                </AccordionTab>
              </Accordion>
            </Card>

            <Card title="Panel - TabView">
              <TabView>
                <TabPanel header="Tab 1" leftIcon="pi pi-calendar">
                  <p className="m-0">Contenuto del primo tab con icona calendario.</p>
                </TabPanel>
                <TabPanel header="Tab 2" leftIcon="pi pi-user">
                  <p className="m-0">Contenuto del secondo tab con icona utente.</p>
                </TabPanel>
                <TabPanel header="Tab 3" leftIcon="pi pi-cog">
                  <p className="m-0">Contenuto del terzo tab con icona impostazioni.</p>
                </TabPanel>
              </TabView>
            </Card>

            <Card title="Panel - Fieldset">
              <div className="flex flex-col gap-4">
                <Fieldset legend="Fieldset Standard">
                  <p className="m-0">Il fieldset è un contenitore con una legenda che raggruppa contenuti correlati.</p>
                </Fieldset>
                <Fieldset legend="Fieldset Espandibile" toggleable>
                  <p className="m-0">Questo fieldset può essere espanso e collassato.</p>
                </Fieldset>
                <Fieldset legend="Fieldset Collassato" toggleable collapsed>
                  <p className="m-0">Questo fieldset parte collassato.</p>
                </Fieldset>
              </div>
            </Card>

            <Card title="Panel - Divider">
              <div className="flex flex-col gap-4">
                <p>Divider Orizzontale</p>
                <Divider />
                <p>Divider con Testo al Centro</p>
                <Divider align="center">
                  <span className="px-3 bg-white">OPPURE</span>
                </Divider>
                <p>Divider con Testo a Sinistra</p>
                <Divider align="left">
                  <div className="flex items-center gap-2">
                    <i className="pi pi-user"></i>
                    <span>Badge</span>
                  </div>
                </Divider>
                <div className="flex gap-4">
                  <p>Divider</p>
                  <Divider layout="vertical" />
                  <p>Verticale</p>
                  <Divider layout="vertical" />
                  <p>Esempio</p>
                </div>
              </div>
            </Card>

            <Card title="Panel - Toolbar">
              <div className="flex flex-col gap-4">
                <Toolbar start={<Button label="Nuovo" icon="pi pi-plus" />} end={<Button label="Esporta" icon="pi pi-download" severity="success" />} />
                <Toolbar start={
                  <div className="flex gap-2">
                    <Button icon="pi pi-file" />
                    <Button icon="pi pi-folder-open" />
                    <Button icon="pi pi-save" />
                  </div>
                } center={<span className="font-semibold">Documento.txt</span>} end={
                  <div className="flex gap-2">
                    <Button icon="pi pi-search" outlined />
                    <Button icon="pi pi-print" outlined />
                  </div>
                } />
              </div>
            </Card>

            <Card title="Panel - Splitter">
              <div className="flex flex-col gap-4">
                <div>
                  <p className="mb-2 font-medium">Splitter Orizzontale</p>
                  <Splitter style={{ height: '300px' }}>
                    <SplitterPanel size={30} minSize={10}>
                      <div className="h-full flex items-center justify-center">Panel 1</div>
                    </SplitterPanel>
                    <SplitterPanel size={70}>
                      <div className="h-full flex items-center justify-center">Panel 2</div>
                    </SplitterPanel>
                  </Splitter>
                </div>
                <div>
                  <p className="mb-2 font-medium">Splitter Verticale</p>
                  <Splitter style={{ height: '300px' }} layout="vertical">
                    <SplitterPanel size={50}>
                      <div className="h-full flex items-center justify-center">Panel Superiore</div>
                    </SplitterPanel>
                    <SplitterPanel size={50}>
                      <div className="h-full flex items-center justify-center">Panel Inferiore</div>
                    </SplitterPanel>
                  </Splitter>
                </div>
              </div>
            </Card>

            <Card title="Panel - ScrollPanel">
              <ScrollPanel style={{ width: '100%', height: '200px' }}>
                <div className="p-4">
                  <p className="mb-3">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                  <p className="mb-3">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                  <p className="mb-3">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                  <p className="mb-3">Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                  <p className="mb-3">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.</p>
                  <p className="mb-3">Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.</p>
                  <p className="mb-0">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur.</p>
                </div>
              </ScrollPanel>
            </Card>

            <Card title="Panel - Stepper">
              <Stepper activeStep={activeStepIndex} onChangeStep={(e) => setActiveStepIndex(e.index)}>
                <StepperPanel header="Personale">
                  <div className="flex flex-col gap-3 p-4">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="stepper-name">Nome</label>
                      <InputText id="stepper-name" placeholder="Inserisci il tuo nome" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="stepper-email">Email</label>
                      <InputText id="stepper-email" type="email" placeholder="Inserisci la tua email" />
                    </div>
                    <Button label="Avanti" onClick={() => setActiveStepIndex(1)} />
                  </div>
                </StepperPanel>
                <StepperPanel header="Indirizzo">
                  <div className="flex flex-col gap-3 p-4">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="stepper-address">Indirizzo</label>
                      <InputText id="stepper-address" placeholder="Via, numero civico" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="stepper-city">Città</label>
                      <InputText id="stepper-city" placeholder="Città" />
                    </div>
                    <div className="flex gap-2">
                      <Button label="Indietro" severity="secondary" onClick={() => setActiveStepIndex(0)} />
                      <Button label="Avanti" onClick={() => setActiveStepIndex(2)} />
                    </div>
                  </div>
                </StepperPanel>
                <StepperPanel header="Conferma">
                  <div className="flex flex-col gap-3 p-4">
                    <Message severity="success" text="Tutti i dati sono stati inseriti correttamente!" />
                    <p>Rivedi i tuoi dati e conferma per completare la procedura.</p>
                    <div className="flex gap-2">
                      <Button label="Indietro" severity="secondary" onClick={() => setActiveStepIndex(1)} />
                      <Button label="Conferma" severity="success" onClick={() => toast.current?.show({ severity: 'success', summary: 'Completato', detail: 'Procedura completata con successo' })} />
                    </div>
                  </div>
                </StepperPanel>
              </Stepper>
            </Card>

            <Card title="Panel - DeferredContent">
              <p className="mb-3 text-sm text-gray-600">Il contenuto verrà caricato solo quando diventa visibile (scroll down)</p>
              <div style={{ height: '400px', overflow: 'auto', border: '1px solid #ddd', borderRadius: '4px' }}>
                <div style={{ height: '800px', padding: '1rem' }}>
                  <p>Scorri verso il basso per vedere il contenuto differito...</p>
                  <div style={{ height: '600px' }}></div>
                  <DeferredContent onLoad={() => {
                    setDeferredLoaded(true);
                    toast.current?.show({ severity: 'info', summary: 'Contenuto Caricato', detail: 'Il contenuto differito è stato caricato' });
                  }}>
                    <div className="p-4 bg-blue-50 rounded">
                      <h4 className="font-semibold mb-2">Contenuto Differito Caricato!</h4>
                      <p className="m-0">Questo contenuto è stato caricato solo quando è diventato visibile nello scroll.</p>
                      {deferredLoaded && <Tag value="Caricato" severity="success" className="mt-2" />}
                    </div>
                  </DeferredContent>
                </div>
              </div>
            </Card>

            <Card title="Overlay - Dialog">
              <div className="flex flex-wrap gap-3">
                <Button label="Mostra Dialog" onClick={() => setDialogVisible(true)} />
                <Dialog header="Header Dialog" visible={dialogVisible} style={{ width: '50vw' }} onHide={() => setDialogVisible(false)}>
                  <p className="m-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                </Dialog>
              </div>
            </Card>

            <Card title="Overlay - ConfirmDialog & ConfirmPopup">
              <div className="flex flex-wrap gap-3">
                <Button label="Conferma Dialog" onClick={() => {
                  confirmDialog({
                    message: 'Sei sicuro di voler procedere?',
                    header: 'Conferma',
                    icon: 'pi pi-exclamation-triangle',
                    accept: () => toast.current?.show({ severity: 'success', summary: 'Confermato', detail: 'Hai accettato' }),
                    reject: () => toast.current?.show({ severity: 'error', summary: 'Rifiutato', detail: 'Hai rifiutato' })
                  });
                }} />
                <Button label="Conferma Popup" onClick={(e) => {
                  confirmPopup({
                    target: e.currentTarget,
                    message: 'Vuoi eliminare questo elemento?',
                    icon: 'pi pi-info-circle',
                    accept: () => toast.current?.show({ severity: 'info', summary: 'Confermato', detail: 'Elemento eliminato' }),
                    reject: () => toast.current?.show({ severity: 'warn', summary: 'Rifiutato', detail: 'Operazione annullata' })
                  });
                }} />
              </div>
            </Card>

            <Card title="Overlay - OverlayPanel & Sidebar">
              <div className="flex flex-wrap gap-3">
                <Button label="Toggle OverlayPanel" onClick={(e) => overlayPanel.current?.toggle(e)} />
                <OverlayPanel ref={overlayPanel}>
                  <div className="flex flex-col gap-3 p-3" style={{ width: '300px' }}>
                    <h4 className="font-semibold m-0">Overlay Panel</h4>
                    <p className="m-0">Contenuto dell'overlay panel con informazioni aggiuntive.</p>
                    <Button label="Chiudi" size="small" onClick={() => overlayPanel.current?.hide()} />
                  </div>
                </OverlayPanel>

                <Button label="Apri Sidebar" onClick={() => setSidebarVisible(true)} />
                <Sidebar visible={sidebarVisible} onHide={() => setSidebarVisible(false)}>
                  <h2>Sidebar</h2>
                  <p>Contenuto della sidebar laterale.</p>
                  <Button label="Chiudi" onClick={() => setSidebarVisible(false)} />
                </Sidebar>
              </div>
            </Card>

            <Card title="Overlay - Tooltip">
              <div className="flex flex-wrap gap-3">
                <Button label="Hover me" tooltip="Questo è un tooltip" />
                <Button label="Tooltip sopra" tooltip="Tooltip posizionato sopra" tooltipOptions={{ position: 'top' }} />
                <Button label="Tooltip sotto" tooltip="Tooltip posizionato sotto" tooltipOptions={{ position: 'bottom' }} />
                <Button label="Tooltip sinistra" tooltip="Tooltip a sinistra" tooltipOptions={{ position: 'left' }} />
              </div>
            </Card>

            <Card title="File - FileUpload">
              <FileUpload mode="basic" name="demo" url="/api/upload" accept="image/*" maxFileSize={1000000} onUpload={() => toast.current?.show({ severity: 'success', summary: 'Success', detail: 'File Uploaded' })} />
              <Divider />
              <FileUpload name="demo[]" url="/api/upload" multiple accept="image/*" maxFileSize={1000000} emptyTemplate={<p className="m-0">Trascina i file qui per caricarli.</p>} />
            </Card>

            <Card title="Menu - Menu & ContextMenu">
              <div className="flex flex-wrap gap-3">
                <Menu model={menuModel} />
                <div>
                  <p className="mb-2">Click destro sull'area sotto per il context menu:</p>
                  <div
                    className="p-4 border-2 border-dashed rounded"
                    style={{ width: '300px', height: '200px' }}
                    onContextMenu={(e) => contextMenuRef.current?.show(e)}
                  >
                    <p>Click destro qui</p>
                  </div>
                  <ContextMenu model={menuModel} ref={contextMenuRef} />
                </div>
              </div>
            </Card>

            <Card title="Menu - Menubar">
              <Menubar model={menuModel} end={<Button label="Logout" icon="pi pi-sign-out" />} />
            </Card>

            <Card title="Menu - MegaMenu">
              <MegaMenu model={megaMenuModel} />
            </Card>

            <Card title="Menu - PanelMenu">
              <PanelMenu model={panelMenuModel} />
            </Card>

            <Card title="Menu - TieredMenu">
              <TieredMenu model={menuModel} />
            </Card>

            <Card title="Menu - TabMenu">
              <TabMenu model={tabMenuModel} activeIndex={activeTabIndex} onTabChange={(e) => setActiveTabIndex(e.index)} />
            </Card>

            <Card title="Menu - Dock">
              <div className="flex justify-center">
                <Dock model={dockItems} />
              </div>
            </Card>

            <Card title="Menu - BreadCrumb & Steps">
              <div className="flex flex-col gap-4">
                <div>
                  <p className="mb-2 font-medium">BreadCrumb</p>
                  <BreadCrumb model={breadcrumbItems} home={breadcrumbHome} />
                </div>
                <Divider />
                <div>
                  <p className="mb-2 font-medium">Steps</p>
                  <Steps model={stepItems} activeIndex={1} />
                </div>
              </div>
            </Card>

            <Card title="Messages - Message">
              <div className="flex flex-col gap-3">
                <Message severity="success" text="Operazione completata con successo" />
                <Message severity="info" text="Informazione importante per l'utente" />
                <Message severity="warn" text="Attenzione: verifica i dati inseriti" />
                <Message severity="error" text="Errore durante l'operazione" />
              </div>
            </Card>

            <Card title="Messages - Messages">
              <div className="flex flex-col gap-3">
                <Messages ref={messages} />
                <div className="flex gap-2">
                  <Button label="Success" severity="success" onClick={() => messages.current?.show({ severity: 'success', summary: 'Success', detail: 'Messaggio di successo', sticky: true })} />
                  <Button label="Info" severity="info" onClick={() => messages.current?.show({ severity: 'info', summary: 'Info', detail: 'Messaggio informativo', sticky: true })} />
                  <Button label="Warn" severity="warning" onClick={() => messages.current?.show({ severity: 'warn', summary: 'Warning', detail: 'Messaggio di avviso', sticky: true })} />
                  <Button label="Error" severity="danger" onClick={() => messages.current?.show({ severity: 'error', summary: 'Error', detail: 'Messaggio di errore', sticky: true })} />
                  <Button label="Clear" severity="secondary" onClick={() => messages.current?.clear()} />
                </div>
              </div>
            </Card>

            <Card title="Messages - Toast">
              <div className="flex flex-wrap gap-2">
                <Button label="Success" severity="success" onClick={() => toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Operazione completata' })} />
                <Button label="Info" severity="info" onClick={() => toast.current?.show({ severity: 'info', summary: 'Info', detail: 'Informazione' })} />
                <Button label="Warn" severity="warning" onClick={() => toast.current?.show({ severity: 'warn', summary: 'Warning', detail: 'Attenzione' })} />
                <Button label="Error" severity="danger" onClick={() => toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Errore' })} />
                <Button label="Multiple" onClick={() => {
                  toast.current?.show([
                    { severity: 'success', summary: 'Messaggio 1', detail: 'Primo messaggio' },
                    { severity: 'info', summary: 'Messaggio 2', detail: 'Secondo messaggio' },
                    { severity: 'warn', summary: 'Messaggio 3', detail: 'Terzo messaggio' }
                  ]);
                }} />
              </div>
            </Card>

            <Card title="Media - Carousel">
              <Carousel value={carouselImages} numVisible={3} numScroll={1} itemTemplate={(item) => (
                <div className="p-3">
                  <img src={item.url} alt={item.alt} className="w-full rounded" />
                </div>
              )} />
            </Card>

            <Card title="Media - Galleria">
              <Galleria value={carouselImages} numVisible={5} circular style={{ maxWidth: '640px' }} showThumbnails={false} showIndicators item={(item) => (
                <img src={item.url} alt={item.alt} style={{ width: '100%', display: 'block' }} />
              )} />
            </Card>

            <Card title="Media - Image">
              <div className="flex flex-wrap gap-4">
                <div>
                  <p className="mb-2 font-medium">Immagine Standard</p>
                  <Image src="https://primefaces.org/cdn/primereact/images/galleria/galleria1.jpg" alt="Image" width="250" />
                </div>
                <div>
                  <p className="mb-2 font-medium">Immagine con Preview</p>
                  <Image src="https://primefaces.org/cdn/primereact/images/galleria/galleria2.jpg" alt="Image" width="250" preview />
                </div>
                <div>
                  <p className="mb-2 font-medium">Immagine con Template Preview</p>
                  <Image src="https://primefaces.org/cdn/primereact/images/galleria/galleria3.jpg" alt="Image" width="250" preview downloadable />
                </div>
              </div>
            </Card>

            <Card title="Misc - Avatar">
              <div className="flex flex-wrap gap-3 items-center">
                <Avatar label="P" size="large" />
                <Avatar label="DN" size="large" style={{ backgroundColor: '#2196F3', color: '#fff' }} />
                <Avatar icon="pi pi-user" size="large" />
                <Avatar icon="pi pi-user" size="xlarge" shape="circle" />
                <Avatar image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png" size="xlarge" shape="circle" />
                <Avatar label="A" size="large" shape="circle" style={{ backgroundColor: '#9c27b0', color: '#fff' }}>
                  <Badge value="4" severity="danger" />
                </Avatar>
              </div>
            </Card>

            <Card title="Misc - Badge">
              <div className="flex flex-wrap gap-4 items-center">
                <Badge value="2" />
                <Badge value="8" severity="success" />
                <Badge value="!" severity="danger" />
                <Badge value="New" severity="info" />
                <i className="pi pi-bell text-2xl">
                  <Badge value="5" />
                </i>
                <Button label="Messages" badge="10" />
                <Button label="Notifications" icon="pi pi-bell" badge="3" badgeClassName="p-badge-danger" />
              </div>
            </Card>

            <Card title="Misc - Chip">
              <div className="flex flex-wrap gap-2">
                <Chip label="Default Chip" />
                <Chip label="With Icon" icon="pi pi-user" />
                <Chip label="Removable" removable />
                <Chip label="Custom" icon="pi pi-star" removable style={{ backgroundColor: '#3B82F6', color: '#fff' }} />
                <Chip label="Action" image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png" />
              </div>
            </Card>

            <Card title="Misc - Tag">
              <div className="flex flex-wrap gap-2">
                <Tag value="Primary" severity="primary" />
                <Tag value="Success" severity="success" />
                <Tag value="Info" severity="info" />
                <Tag value="Warning" severity="warning" />
                <Tag value="Danger" severity="danger" />
                <Tag icon="pi pi-star" value="Icon" />
                <Tag icon="pi pi-check" value="Success" severity="success" rounded />
              </div>
            </Card>

            <Card title="Misc - ProgressBar & ProgressSpinner">
              <div className="flex flex-col gap-4">
                <div>
                  <p className="mb-2">ProgressBar - 50%</p>
                  <ProgressBar value={50} />
                </div>
                <div>
                  <p className="mb-2">ProgressBar - 75% Success</p>
                  <ProgressBar value={75} showValue />
                </div>
                <div>
                  <p className="mb-2">ProgressBar - Indeterminate</p>
                  <ProgressBar mode="indeterminate" style={{ height: '6px' }} />
                </div>
                <div className="flex gap-4 items-center">
                  <p>ProgressSpinner</p>
                  <ProgressSpinner style={{ width: '50px', height: '50px' }} />
                  <ProgressSpinner style={{ width: '50px', height: '50px' }} strokeWidth="4" />
                </div>
              </div>
            </Card>

            <Card title="Misc - BlockUI">
              <div className="flex flex-col gap-3">
                <div className="flex gap-2">
                  <Button label="Block" onClick={() => setBlockedPanel(true)} />
                  <Button label="Unblock" severity="secondary" onClick={() => setBlockedPanel(false)} />
                </div>
                <BlockUI blocked={blockedPanel}>
                  <Panel header="Panel Bloccabile">
                    <p className="m-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Questo contenuto può essere bloccato.</p>
                  </Panel>
                </BlockUI>
              </div>
            </Card>

            <Card title="Misc - Inplace">
              <Inplace active={inplaceActive} onToggle={(e) => setInplaceActive(e.value)}>
                <InplaceDisplay>
                  {inplaceActive ? 'Click per chiudere' : 'Click per modificare'}
                </InplaceDisplay>
                <InplaceContent>
                  <InputText autoFocus />
                </InplaceContent>
              </Inplace>
            </Card>

            <Card title="Misc - MeterGroup">
              <MeterGroup values={meterValues} />
              <div className="mt-4">
                <MeterGroup values={meterValues} labelPosition="end" />
              </div>
            </Card>

            <Card title="Misc - Skeleton">
              <div className="flex flex-col gap-3">
                <Skeleton width="100%" height="2rem" />
                <Skeleton width="75%" height="1.5rem" />
                <Skeleton width="50%" height="1.5rem" />
                <div className="flex gap-3">
                  <Skeleton shape="circle" size="4rem" />
                  <div className="flex-1">
                    <Skeleton width="100%" height="1rem" className="mb-2" />
                    <Skeleton width="75%" height="1rem" />
                  </div>
                </div>
              </div>
            </Card>

            <Card title="Misc - ScrollTop">
              <p className="mb-3">Scorri verso il basso per vedere il bottone ScrollTop</p>
              <ScrollTop threshold={200} icon="pi pi-arrow-up" />
              <div style={{ height: '800px', background: 'linear-gradient(to bottom, #f0f0f0, #e0e0e0)' }} className="p-4">
                <p>Contenuto lungo per testare ScrollTop...</p>
                <p className="mt-4">Scorri verso il basso</p>
              </div>
            </Card>

            <Card title="Misc - Terminal">
              <p className="mb-3 text-sm text-gray-600">Comandi disponibili: help, date, greet, clear</p>
              <Terminal welcomeMessage="Benvenuto nel PrimeReact Terminal! Digita 'help' per vedere i comandi disponibili." prompt="$" />
            </Card>
          </div>
        </div>
      </div>
    </PrimeReactProvider>
  );
}