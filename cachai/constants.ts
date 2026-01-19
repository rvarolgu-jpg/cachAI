
import { Product, Category } from './types';

// ==========================================
// IMÁGENES DE STOCK (Unsplash IDs)
// ==========================================
const IMAGES = {
  // TECH - PHONES
  IPHONE_NEW: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=400&q=80', 
  IPHONE_STD: 'https://images.unsplash.com/photo-1592750475338-74b7b2191392?auto=format&fit=crop&w=400&q=80', 
  ANDROID_FLAGSHIP: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=400&q=80', 
  ANDROID_MID: 'https://images.unsplash.com/photo-1598327105666-5b89351aff23?auto=format&fit=crop&w=400&q=80',
  SENIOR_PHONE: 'https://images.unsplash.com/photo-1580910051074-3eb6948d3ea4?auto=format&fit=crop&w=400&q=80', 
  
  // TECH - COMPUTING
  LAPTOP_GAMER: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=400&q=80',
  LAPTOP_OFFICE: 'https://images.unsplash.com/photo-1531297461136-8208631433e7?auto=format&fit=crop&w=400&q=80',
  MACBOOK: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&w=400&q=80',
  SSD: 'https://images.unsplash.com/photo-1688578735492-491950e32b0a?auto=format&fit=crop&w=400&q=80', 
  PENDRIVE: 'https://images.unsplash.com/photo-1620402488771-3652c7104ac7?auto=format&fit=crop&w=400&q=80',
  AIO: 'https://images.unsplash.com/photo-1547082299-bb768498f1d2?auto=format&fit=crop&w=400&q=80',

  // TECH - ACCESSORIES
  CHARGER: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80', 
  HEADPHONES_GAMER: 'https://images.unsplash.com/photo-1612444530582-fc66183b16f7?auto=format&fit=crop&w=400&q=80',
  HEADPHONES_EARBUDS: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80',
  MOUSE: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=400&q=80',
  
  // TECH - GAMING
  PS5: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=400&q=80',
  SWITCH: 'https://images.unsplash.com/photo-1578303512597-8198dd382374?auto=format&fit=crop&w=400&q=80',
  GAME_DISC: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=400&q=80',
  CONTROLLER: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=400&q=80',

  // HOME & SUPERMARKET
  DETERGENT: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=400&q=80',
  PAPER: 'https://images.unsplash.com/photo-1584556812952-54161f677dad?auto=format&fit=crop&w=400&q=80',
  POOL: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=400&q=80',
  CHAIR: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=400&q=80',
  LIGHT: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=400&q=80',
  SECURITY_CAM: 'https://images.unsplash.com/photo-1557324232-b8917d3c3d63?auto=format&fit=crop&w=400&q=80',
  COFFEE: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80',

  // TOOLS
  DRILL: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=400&q=80',
  CHAINSAW: 'https://images.unsplash.com/photo-1589943022137-c793ba9b015a?auto=format&fit=crop&w=400&q=80',
  
  // MUSIC
  GUITAR: 'https://images.unsplash.com/photo-1550291652-6ea9114a47b1?auto=format&fit=crop&w=400&q=80',
  
  // GENERIC
  BOX: 'https://images.unsplash.com/photo-1595079676614-889689436153?auto=format&fit=crop&w=400&q=80'
};

// ==========================================
// PRECIOS MAESTROS (PRECIOS DE FUTUROS)
// ==========================================
const PRICE_MAP: Record<string, number> = {
  // CELULARES FUTUROS O RECIENTES SIN STOCK CLARO
  "iphone 17 pro max": 1699990,
  "iphone 17 pro": 1499990,
  "iphone 17": 1199990,
  "iphone 16e": 899990,
  "samsung galaxy s25 ultra": 1499990,
  "samsung galaxy s25": 999990,
  "samsung galaxy a26": 289990,
  "samsung galaxy a17": 199990,
  "samsung galaxy a56": 399990,
  "samsung galaxy a36": 329990,
  
  // CONSOLAS FUTURAS
  "nintendo switch 2": 449990, 
  "nintendo switch 2 system": 449990,
  "ea sports fc 26": 59990,
};

// ==========================================
// REGLAS DE CATEGORIZACIÓN E IMAGEN
// ==========================================
const CATEGORY_RULES = [
  { terms: ['iphone', 'samsung', 'xiaomi', 'celular', 'smartphone', 'telefono', 'redmi', 'poco'], cat: Category.TECNOLOGIA, img: IMAGES.IPHONE_NEW },
  { terms: ['notebook', 'laptop', 'macbook', 'pc', 'computador', 'vivobook', 'ideapad', 'acer', 'hp', 'lenovo', 'asus'], cat: Category.TECNOLOGIA, img: IMAGES.LAPTOP_OFFICE },
  { terms: ['all in one', 'aio', 'all-in-one'], cat: Category.TECNOLOGIA, img: IMAGES.AIO },
  { terms: ['gamer', 'gaming', 'ps5', 'switch', 'playstation', 'nintendo', 'juego', 'console', 'mando', 'joystick', 'astro bot'], cat: Category.TECNOLOGIA, img: IMAGES.PS5 },
  { terms: ['audifono', 'audífono', 'headphone', 'earbuds', 'sony', 'razer'], cat: Category.TECNOLOGIA, img: IMAGES.HEADPHONES_GAMER },
  { terms: ['mouse', 'teclado', 'pendrive', 'ssd', 'disco', 'cargador', 'cable', 'monitor'], cat: Category.TECNOLOGIA, img: IMAGES.CHARGER },
  
  { terms: ['detergente', 'lavaloza', 'papel', 'confort', 'raid', 'cloro', 'limpieza', 'toalla'], cat: Category.SUPERMERCADO, img: IMAGES.DETERGENT },
  
  { terms: ['foco', 'led', 'luz', 'ampolleta', 'solar', 'guirnalda'], cat: Category.HOGAR, img: IMAGES.LIGHT },
  { terms: ['silla', 'mueble', 'escritorio'], cat: Category.HOGAR, img: IMAGES.CHAIR },
  { terms: ['camara', 'seguridad', 'vigilancia', 'alarma'], cat: Category.HOGAR, img: IMAGES.SECURITY_CAM },
  
  { terms: ['motosierra', 'taladro', 'desmalezadora', 'herramienta', 'llave de impacto', 'soplador', 'rasuradora', 'oneblade'], cat: Category.HERRAMIENTAS, img: IMAGES.DRILL },
  { terms: ['guitarra', 'instrumento', 'musical', 'atril', 'cuerdas', 'amplificador', 'uñetas'], cat: Category.OTROS, img: IMAGES.GUITAR },
];

export const enrichProduct = (name: string) => {
  const n = name.toLowerCase();
  
  // 1. Busqueda de precio exacto en PRICE_MAP
  let exactPrice = 0;
  // Buscamos si alguna clave del mapa está contenida en el nombre del producto
  const priceKey = Object.keys(PRICE_MAP).find(key => n.includes(key));
  if (priceKey) {
      exactPrice = PRICE_MAP[priceKey];
  }

  // 2. Busqueda de categoría e imagen
  const rule = CATEGORY_RULES.find(r => r.terms.some(term => n.includes(term)));

  return {
    price: exactPrice || 29990, // Fallback si no está en el mapa
    imageUrl: rule ? rule.img : IMAGES.BOX,
    category: rule ? rule.cat : Category.OTROS
  };
};

// LISTA OFICIAL DE PRODUCTOS (Respaldo Local Actualizado)
const rawData = [
  { name: "Quix Lavaloza Limón Con Bio Activos Concentrado 1.5l", url: "https://mercadolibre.com/sec/2f98AsR", image: "https://http2.mlstatic.com/D_NQ_NP_2X_995770-MLA99442302438_112025-F.webp" },
  { name: "Pack 12 Tabletas Recargas Raid Eléctrico Zancudos", url: "https://mercadolibre.com/sec/179yMhu", image: "https://http2.mlstatic.com/D_Q_NP_952640-MLC95958056042_102025-F.webp" },
  { name: "Omo Matic Ultra Power para Preparar 500ml", url: "https://mercadolibre.com/sec/29Timop", image: "https://http2.mlstatic.com/D_Q_NP_770538-MLA99441978888_112025-F.webp" },
  { name: "Papel Higiénico Elite Ultra Doble Hoja - 4 Unid. 50 Mts C/u", url: "https://mercadolibre.com/sec/2xZRtF6", image: "https://http2.mlstatic.com/D_Q_NP_924398-MLA99411253796_112025-F.webp" },
  { name: "Foco LED Solar 400W EOLAND Exterior con Sensor Movimiento y Control Remoto", url: "https://mercadolibre.com/sec/2Uc5Yfa", image: "https://http2.mlstatic.com/D_Q_NP_899630-MLA99916451389_112025-F.webp" },
  { name: "Soplador USB Portátil Mohits 200W 130000rpm 5000mAh 3 Velocidades Recargable", url: "https://mercadolibre.com/sec/1bhBoaA", image: "https://http2.mlstatic.com/D_Q_NP_634927-MLA95693174716_102025-F.webp" },
  { name: "Toalla De Papel Abolengo Xl Rollo Gigante 1 Un 100 Mt", url: "https://mercadolibre.com/sec/1FDMrZE", image: "https://http2.mlstatic.com/D_Q_NP_832832-MLA99821750601_112025-F.webp" },
  { name: "Desmalezadora Orilladora Desbrozadora A Gasolina Daewoo 52cc", url: "https://mercadolibre.com/sec/25BQQs6", image: "https://http2.mlstatic.com/D_Q_NP_816955-MLA99872573817_112025-F.webp" },
  { name: "Clorogel Igenix 900ml Lavanda", url: "https://mercadolibre.com/sec/1HhUDJW", image: "https://http2.mlstatic.com/D_Q_NP_961592-MLA100113274107_122025-F.webp" },
  { name: "Molinillo Electrico De Café Sindelen 12 Tazas Color Negro", url: "https://mercadolibre.com/sec/1r5cDKP", image: "https://http2.mlstatic.com/D_Q_NP_883257-MLA99938861389_112025-F.webp" },
  { name: "Cloro Para Piscina Granulado 25kg", url: "https://mercadolibre.com/sec/1vaVNNj", image: "https://http2.mlstatic.com/D_Q_NP_604714-MLA95683267632_102025-F.webp" },
  { name: "Silla de escritorio BJ Hogas ergonómica negra con tapizado de mesh y tela", url: "https://mercadolibre.com/sec/1VpxDMu", image: "https://http2.mlstatic.com/D_Q_NP_984015-MLA99543620622_122025-F.webp" },
  { name: "Control Remoto Portón Motor Veloti 4 Botones", url: "https://mercadolibre.com/sec/1qYi7rF", image: "https://http2.mlstatic.com/D_Q_NP_636519-MLC79654769444_102024-F.webp" },
  { name: "Guirnalda Luces Led Ampolletas E27 Incluidas 10m Decorativas Luces Cálida", url: "https://mercadolibre.com/sec/1HZx1jv", image: "https://http2.mlstatic.com/D_Q_NP_816212-MLA99958878275_112025-F.webp" },
  { name: "Anran N30W1548 cámara de seguridad wifi ip exterior 5G 2.4G alarma PTZ visión nocturna 3MP blanco", url: "https://mercadolibre.com/sec/1g9iRFd", image: "https://http2.mlstatic.com/D_Q_NP_684912-MLA99477555778_112025-F.webp" },
  { name: "Apple iPhone 17 Pro Max (256 GB) - Color plata - Distribuidor Autorizado", url: "https://mercadolibre.com/sec/1hhJmWS", image: "https://http2.mlstatic.com/D_Q_NP_738936-MLA95243709089_102025-F.webp" },
  { name: "Apple iPhone 16 (128 GB) - Negro - Distribuidor Autorizado", url: "https://mercadolibre.com/sec/2d1m3a7", image: "https://http2.mlstatic.com/D_Q_NP_947613-MLA99905261285_112025-F.webp" },
  { name: "Apple iPhone 17 Pro (256 GB) - Azul profundo - Distribuidor Autorizado", url: "https://mercadolibre.com/sec/2yGQwcn", image: "https://http2.mlstatic.com/D_Q_NP_635168-MLA97351397451_112025-F.webp" },
  { name: "Xiaomi Poco X7 5g Dual Sim 512gb Negro 12ram 50mpx", url: "https://mercadolibre.com/sec/1c3vebZ", image: "https://http2.mlstatic.com/D_Q_NP_992498-MLA95523219176_102025-F.webp" },
  { name: "iPhone 16e (128 Gb) - Negro - Distribuidor Autorizado", url: "https://mercadolibre.com/sec/2ENNbQu", image: "https://http2.mlstatic.com/D_Q_NP_849542-MLA96637552398_112025-F.webp" },
  { name: "Apple iPhone 17 (256 GB) - Salvia - Distribuidor Autorizado", url: "https://mercadolibre.com/sec/25nQwz8", image: "https://http2.mlstatic.com/D_Q_NP_852947-MLA91746540798_092025-F.webp" },
  { name: "Apple iPhone 17 (256 GB) - Blanco - Distribuidor Autorizado", url: "https://mercadolibre.com/sec/1iHJDFn", image: "https://http2.mlstatic.com/D_Q_NP_824078-MLA95408186800_102025-F.webp" },
  { name: "Apple iPhone 17 Pro (256 GB) - Color plata - Distribuidor Autorizado", url: "https://mercadolibre.com/sec/2fjte9v", image: "https://http2.mlstatic.com/D_Q_NP_635168-MLA97351397451_112025-F.webp" },
  { name: "Apple iPhone 17 Pro Max (256 GB) - Naranja cósmico - Distribuidor Autorizado", url: "https://mercadolibre.com/sec/2dpzq1y", image: "https://http2.mlstatic.com/D_Q_NP_708812-MLA95362199587_102025-F.webp" },
  { name: "Celular Xiaomi Redmi Note 14 Pro 5G Negro 8 GB RAM 256 GB ROM", url: "https://mercadolibre.com/sec/1j16p59", image: "https://http2.mlstatic.com/D_Q_NP_719077-MLA100031542371_122025-F.webp" },
  { name: "Telefono Celular Senior Adulto Mayor Azul + Chip Entel / K Color Azul", url: "https://mercadolibre.com/sec/2mXN5w1", image: "https://http2.mlstatic.com/D_Q_NP_988936-MLA99590221546_122025-F.webp" },
  { name: "Telefono Senior Phone 2/4g Bt Dsim 48/128mb Fiddler Fd-d117 Azul Oscuro", url: "https://mercadolibre.com/sec/18nUVcg", image: "https://http2.mlstatic.com/D_Q_NP_681660-MLC93970227913_102025-F.webp" },
  { name: "Tecnolab Senior Phone TL038 Dual SIM 128 MB rojo 64 MB RAM", url: "https://mercadolibre.com/sec/16HZGAa", image: "https://http2.mlstatic.com/D_Q_NP_693553-MLA99980009105_112025-F.webp" },
  { name: "Apple iPhone 17 Pro (512 GB) - Azul profundo - Distribuidor Autorizado", url: "https://mercadolibre.com/sec/2n3MGW9", image: "https://http2.mlstatic.com/D_Q_NP_926565-MLA91747296620_092025-F.webp" },
  { name: "Apple iPhone 17 Pro Max (256 GB) - Azul profundo - Distribuidor Autorizado", url: "https://mercadolibre.com/sec/1GJHL6n", image: "https://http2.mlstatic.com/D_Q_NP_702442-MLA95961301337_102025-F.webp" },
  { name: "Audífono Bluetooth Hoco W35 Air 45hrs Para iPhone O Android Color Negro Luz B", url: "https://mercadolibre.com/sec/2U3fS4Q", image: "https://http2.mlstatic.com/D_Q_NP_789785-MLA99956777649_112025-F.webp" },
  { name: "Telefono Senior 4g 2.8/1.77 Simdual Tipo-c Tecnolab Tl705bk Negro", url: "https://mercadolibre.com/sec/1Zw6JVE", image: "https://http2.mlstatic.com/D_Q_NP_981179-MLA99533174776_122025-F.webp" },
  { name: "Cargador Inalámbrico Carga Rápida 15w Compatible Con iPhone 11 E Inferior/ Samsung/ Xiaomi", url: "https://mercadolibre.com/sec/2LJXziE", image: "https://http2.mlstatic.com/D_Q_NP_784086-MLA100104352973_122025-F.webp" },
  { name: "Foco Reflector Solar Led 1500w Control Remoto Ip68 Carcasa Negro", url: "https://mercadolibre.com/sec/2PiNXrG", image: "https://http2.mlstatic.com/D_Q_NP_833607-MLA101402519876_122025-F.webp" },
  { name: "Teléfono Celular Green-e Nonno Phone 3.0 1gb Ram Negro", url: "https://mercadolibre.com/sec/2Bzb5yD", image: "https://http2.mlstatic.com/D_Q_NP_888914-MLC93548868010_102025-F.webp" },
  { name: "Cargador Para iPhone 8 X Xr 11 12 13 14 Pro Max Con Cable 60w Alta Velocidad Carga Rápida y la Mejor Calida Milk white", url: "https://mercadolibre.com/sec/1zKcsSS", image: "https://http2.mlstatic.com/D_Q_NP_617990-MLA95400772068_102025-F.webp" },
  { name: "Teléfono Celular Adulto Mayor Ipro 4g Tercera Edad Nuevos Negro", url: "https://mercadolibre.com/sec/1KPCCiL", image: "https://http2.mlstatic.com/D_Q_NP_668868-MLC92696490742_092025-F.webp" },
  { name: "Telefono Celular Ipro 4g Adulto Mayor Tercera Edad Nuevos Negro", url: "https://mercadolibre.com/sec/2A4fhgr", image: "https://http2.mlstatic.com/D_Q_NP_668868-MLC92696490742_092025-F.webp" },
  { name: "Teléfono Senior Tecnolab 4g Adulto Mayor Almej Azul Tl456bl Azul", url: "https://mercadolibre.com/sec/1MYSBTV", image: "https://http2.mlstatic.com/D_Q_NP_693553-MLA99980009105_112025-F.webp" },
  { name: "Cargador Pd Para iPhone 20w Hoco + Cable Lightning Color Blanco", url: "https://mercadolibre.com/sec/2LvL91U", image: "https://http2.mlstatic.com/D_Q_NP_767756-MLA99597169152_122025-F.webp" },
  { name: "Celular Senior Adulto Mayor Mlab 4g-3g Sos 2,8 Shell Negro", url: "https://mercadolibre.com/sec/1n8z6AP", image: "https://http2.mlstatic.com/D_Q_NP_644495-MLA99454392956_112025-F.webp" },
  { name: "Cargador y Cable Para iPhone Lightning Color Blanco", url: "https://mercadolibre.com/sec/1tgZnXn", image: "https://http2.mlstatic.com/D_Q_NP_613694-MLA99931971703_112025-F.webp" },
  { name: "Cargador 20w Compatible iPhone 8 X Xr 11 12 13 14 Pro Max Color Blanco", url: "https://mercadolibre.com/sec/2v4N4yh", image: "https://http2.mlstatic.com/D_Q_NP_600739-MLA92036750829_092025-F.webp" },
  { name: "Teléfono Celular Senior Adulto Mayor 4g Ipro 3ra Edad Nuevo Negro", url: "https://mercadolibre.com/sec/1qLKczs", image: "https://http2.mlstatic.com/D_Q_NP_668868-MLC92696490742_092025-F.webp" },
  { name: "Cargador Rápido Mohits 20W USB-C a Manzana para iPhone 11 12 13 14", url: "https://mercadolibre.com/sec/2yczN3a", image: "https://http2.mlstatic.com/D_Q_NP_664768-MLA100043100831_122025-F.webp" },
  { name: "Mini Celular 4000mah Android 11.0 3.75 Pulgadas 4gb Ram 64gb", url: "https://mercadolibre.com/sec/1p7d1Ub", image: "https://http2.mlstatic.com/D_Q_NP_892760-CBT98504288123_112025-F-mini-celular-4000mah-android-110-375-pulgadas-4gb-ram-64gb.webp" },
  { name: "Teléfono celular Samsung Galaxy A26 5G 256 GB, 8 GB de RAM, cámara de 50 MP, Ip67, pantalla Super Amoled 6.7, NFC - Verde", url: "https://mercadolibre.com/sec/16MQzBr", image: "https://http2.mlstatic.com/D_Q_NP_602561-MLA99447952850_112025-F.webp" },
  { name: "Teléfono móvil Samsung Galaxy A17 5G con IA, 128 GB, 4 GB de RAM, cámara de 50 MP, pantalla 6.7, NFC, IP54, negro", url: "https://mercadolibre.com/sec/2nzCKBE", image: "https://http2.mlstatic.com/D_Q_NP_701623-MLA99954077071_112025-F.webp" },
  { name: "Samsung Galaxy S25 Ultra 512G Negro Titanio", url: "https://mercadolibre.com/sec/26cFcrD", image: "https://http2.mlstatic.com/D_Q_NP_768651-MLA101555655641_122025-F.webp" },
  { name: "Galaxy A17 128 Negro Lte Negro", url: "https://mercadolibre.com/sec/2Kjkvta", image: "https://http2.mlstatic.com/D_Q_NP_768651-MLA101555655641_122025-F.webp" },
  { name: "Samsung Galaxy A26 256 Gb 8 Gb Ram 5g 6,7 Cámara 50mpx - Negro", url: "https://mercadolibre.com/sec/2Ehy84w", image: "https://http2.mlstatic.com/D_Q_NP_602561-MLA99447952850_112025-F.webp" },
  { name: "Samsung Galaxy S25 Ultra 256gb Titanium Black", url: "https://mercadolibre.com/sec/1HoLqrV", image: "https://http2.mlstatic.com/D_Q_NP_681687-MLA94806643694_102025-F.webp" },
  { name: "Samsung Galaxy A05 Dual SIM 128 GB negro 4 GB RAM", url: "https://mercadolibre.com/sec/2cW4bCZ", image: "https://http2.mlstatic.com/D_Q_NP_956483-MLA100007118273_122025-F.webp" },
  { name: "Teléfono celular Samsung Galaxy A16 128 GB 4 GB de RAM Cámara de 50 MP Pantalla 6.7 NFC Negro", url: "https://mercadolibre.com/sec/2sTXzwq", image: "https://http2.mlstatic.com/D_Q_NP_651595-MLA100027797093_122025-F.webp" },
  { name: "Samsung Galaxy A56 5G 128 GB 8 GB RAM Negro", url: "https://mercadolibre.com/sec/1xApez9", image: "https://http2.mlstatic.com/D_Q_NP_780820-MLA96865364413_102025-F.webp" },
  { name: "Teléfono celular Samsung Galaxy A26 5G 256 GB, 8 GB de RAM, cámara de 50 MP, Ip67, pantalla Super Amoled 6.7, NFC - negro", url: "https://mercadolibre.com/sec/2daffNG", image: "https://http2.mlstatic.com/D_Q_NP_602561-MLA99447952850_112025-F.webp" },
  { name: "Samsung Galaxy A36 5G 256GB", url: "https://mercadolibre.com/sec/1BLQeoW", image: "https://http2.mlstatic.com/D_Q_NP_808403-MLA99701003442_122025-F.webp" },
  { name: "Playstation Astro Bot Gran Turismo 7 Digital Playstation 5 Slim Cfi-2115b01x 825gb Playstation 5 Digital Blanco", url: "https://mercadolibre.com/sec/2Ay4Bgp", image: "https://http2.mlstatic.com/D_Q_NP_762299-MLA96673496657_102025-F.webp" },
  { name: "Sony PlayStation DualSens Joystick inalámbrico black CFI-ZCT1W", url: "https://mercadolibre.com/sec/2vaEid1", image: "https://http2.mlstatic.com/D_Q_NP_686134-MLA96100254831_102025-F.webp" },
  { name: "Controlador Rgb Inalámbrico Para Nintendo Switch Android Ios Negro", url: "https://mercadolibre.com/sec/2r2Gi1w", image: "https://http2.mlstatic.com/D_Q_NP_998632-MLA99992012601_112025-F.webp" },
  { name: "Nintendo Switch 2 System", url: "https://mercadolibre.com/sec/1UB4ccT", image: "https://http2.mlstatic.com/D_Q_NP_995762-MLA99505882400_112025-F.webp" },
  { name: "Mando Inalámbrico Nintendo Switch 2 Pro Controller Negro", url: "https://mercadolibre.com/sec/1TKirrb", image: "https://http2.mlstatic.com/D_Q_NP_940084-MLA93774062027_092025-F.webp" },
  { name: "Nintendo Switch 2 + Mario Kart World Bundle", url: "https://mercadolibre.com/sec/1WL1fCS", image: "https://http2.mlstatic.com/D_Q_NP_874894-MLA99480979830_112025-F.webp" },
  { name: "Sony Joystick DualSense PlayStation 5 Blanco", url: "https://mercadolibre.com/sec/2PsiUgW", image: "https://http2.mlstatic.com/D_Q_NP_686134-MLA96100254831_102025-F.webp" },
  { name: "Audífonos in-ear KZ EDX Pro Con micrófono blanco crista", url: "https://mercadolibre.com/sec/2uu6WPv", image: "https://http2.mlstatic.com/D_Q_NP_768721-MLA99555152096_122025-F.webp" },
  { name: "Audífonos True Wireless Bluetooth Wf-c510 Sony", url: "https://mercadolibre.com/sec/2oUN7uL", image: "https://http2.mlstatic.com/D_Q_NP_717221-MLA95691976684_102025-F.webp" },
  { name: "Audifono Razer Blackshark V2 X Black, Color Classic black", url: "https://mercadolibre.com/sec/2CXZJVo", image: "https://http2.mlstatic.com/D_Q_NP_894936-MLA99954162573_112025-F.webp" },
  { name: "Audífonos Headband Inalámbricos Bluetooth Philips Tah1108 Plegables 15hrs de reproducción", url: "https://mercadolibre.com/sec/28ToCia", image: "https://http2.mlstatic.com/D_Q_NP_960768-MLC92292974184_092025-F.webp" },
  { name: "Audifonos Hyperx Cloudx Stinger 2 Core Negro Game", url: "https://mercadolibre.com/sec/2iGixhu", image: "https://http2.mlstatic.com/D_Q_NP_709405-MLA100056359245_122025-F.webp" },
  { name: "Audifono Gamer Monster Throb Rgb Ps4/ X-one/ Switch Color Negro", url: "https://mercadolibre.com/sec/1Xbz6vx", image: "https://http2.mlstatic.com/D_Q_NP_621863-MLA99899821807_112025-F.webp" },
  { name: "Audifonos Gamer Razer Blackshark V2 X Blanco 7.1 Sorround", url: "https://mercadolibre.com/sec/1mbW18v", image: "https://http2.mlstatic.com/D_Q_NP_733296-MLA99460446274_112025-F.webp" },
  { name: "VideoJuego Switch Mario Kart 8 Deluxe Nintendo", url: "https://mercadolibre.com/sec/2f1Jb9K", image: "https://http2.mlstatic.com/D_Q_NP_678771-MLA99466153730_112025-F.webp" },
  { name: "Ea Sports Fc 26 Ps5 Físico", url: "https://mercadolibre.com/sec/1BfneeR", image: "https://http2.mlstatic.com/D_Q_NP_619159-MLA99878939535_112025-F.webp" },
  { name: "Pendrive Kingston Usb 3.2 128gb Exodia M Color Rojo", url: "https://mercadolibre.com/sec/1ikSqDH", image: "https://http2.mlstatic.com/D_Q_NP_782786-MLA99992361925_112025-F.webp" },
  { name: "Mouse Pad Gamer Mapa De Mundo 90x40cm Color Negro Diseño impreso Mapa mund", url: "https://mercadolibre.com/sec/1yeVuJo", image: "https://http2.mlstatic.com/D_Q_NP_821061-MLA100076587199_122025-F.webp" },
  { name: "Mouse Inalámbrico Recargable Audeos Dual Bluetooth USB RGB 1600dpi Negro", url: "https://mercadolibre.com/sec/1Rkzbav", image: "https://http2.mlstatic.com/D_Q_NP_664745-MLA100036816849_122025-F.webp" },
  { name: "Mouse Gamer Logitech New G203 Lightsync Rgb Color Negro", url: "https://mercadolibre.com/sec/1UAa4R1", image: "https://http2.mlstatic.com/D_Q_NP_988010-MLA96155464299_102025-F.webp" },
  { name: "Mouse Gamer Logitech G203 New Rgb Lightsync White", url: "https://mercadolibre.com/sec/2WDgPr8", image: "https://http2.mlstatic.com/D_Q_NP_879893-MLA96099187357_102025-F.webp" },
  { name: "Ratón Vertical Inalámbrico 2.4g Recargable X Usb Ergonómico Color Negro", url: "https://mercadolibre.com/sec/1xHDdsH", image: "https://http2.mlstatic.com/D_Q_NP_804303-MLA92712380013_092025-F.webp" },
  { name: "Mouse Inalambrico Logitech M280 Negro", url: "https://mercadolibre.com/sec/2qbBE6k", image: "https://http2.mlstatic.com/D_Q_NP_900121-MLA99460176746_112025-F.webp" },
  { name: "Notebook Gamer Legion 7i Intel Core Ultra 9 32gb 2tb Rtx5070 Blanco", url: "https://mercadolibre.com/sec/1DrpagP", image: "https://http2.mlstatic.com/D_Q_NP_946169-MLC90454178189_082025-F.webp" },
  { name: "Notebook HP Omen 16-wd0013la Intel Core i7 16GB RAM NVIDIA GeForce RTX4060 1TB SSD 16.1\"", url: "https://mercadolibre.com/sec/1vtG6gN", image: "https://http2.mlstatic.com/D_Q_NP_608247-MLA99455818710_112025-F.webp" },
  { name: "Notebook Gamer Legion 5i Intel Core Ultra 9 32gb 1tb Rtx5070 Negro", url: "https://mercadolibre.com/sec/1U5NjS6", image: "https://http2.mlstatic.com/D_Q_NP_708233-MLC88017250254_072025-F.webp" },
  { name: "Notebook Gamer Legion Pro 5 Amd Ryzen 7 32gb 1tb Rtx 5060 16", url: "https://mercadolibre.com/sec/1LsU3Cb", image: "https://http2.mlstatic.com/D_Q_NP_802446-MLC91544285444_092025-F.webp" },
  { name: "Notebook Gamer Loq Intel Core I5 16gb Ram 512gb Ssd Rtx 4050", url: "https://mercadolibre.com/sec/1BFNQMk", image: "https://http2.mlstatic.com/D_Q_NP_750649-MLC91656393121_092025-F.webp" },
  { name: "Notebook Asus TUF Fx507 Intel Core I7 16gb Ram 512gb Ssd Rtx 4060 15,6\"", url: "https://mercadolibre.com/sec/1iiPkKL", image: "https://http2.mlstatic.com/D_Q_NP_851472-MLA99504187976_112025-F.webp" },
  { name: "Notebook Ideapad Slim 5i Intel Core I7 16gb Ram 1tb Ssd 14'' Gris", url: "https://mercadolibre.com/sec/1gDzXP5", image: "https://http2.mlstatic.com/D_Q_NP_716906-MLA95700975674_102025-F.webp" },
  { name: "Gigabyte G440e500g M2 500gb Ssd Nvme Color Azul Marino", url: "https://mercadolibre.com/sec/1jwt3ja", image: "https://http2.mlstatic.com/D_Q_NP_875658-MLA99983545647_112025-F.webp" },
  { name: "interno KingSpec P3-256 Sata 3 256GB negro", url: "https://mercadolibre.com/sec/1eXgjBN", image: "https://http2.mlstatic.com/D_Q_NP_691973-MLA99412788388_112025-F.webp" },
  { name: "Adata Ssd Su650 480gb Sata Nand 3d Color Negro", url: "https://mercadolibre.com/sec/31YyrWo", image: "https://http2.mlstatic.com/D_Q_NP_750829-MLA99484847952_112025-F.webp" },
  { name: "Ssd M.2 1tb Western Digital Pc Laptop Pcie Gen3 2400mb/s Color Verde", url: "https://mercadolibre.com/sec/2ZUXSNH", image: "https://http2.mlstatic.com/D_Q_NP_911697-MLA99925307029_112025-F.webp" },
  { name: "interno Crucial CT500BX500SSD1 500GB negro", url: "https://mercadolibre.com/sec/13k1suo", image: "https://http2.mlstatic.com/D_Q_NP_757414-MLA99575028626_122025-F.webp" },
  { name: "Disco sólido SSD interno Western Digital WD Green 480GB", url: "https://mercadolibre.com/sec/1JBm9ps", image: "https://http2.mlstatic.com/D_Q_NP_859633-MLA100005480687_122025-F.webp" },
  { name: "externo Kingston SXS1000 1TB negro", url: "https://mercadolibre.com/sec/1vEhf7X", image: "https://http2.mlstatic.com/D_Q_NP_869637-MLA100008507685_122025-F.webp" },
  { name: "interno Gigabyte GP-GSTFS31480GNTD 480GB negro", url: "https://mercadolibre.com/sec/2kvxuRs", image: "https://http2.mlstatic.com/D_Q_NP_852577-MLA99469455992_112025-F.webp" },
  { name: "Macbookair 13 M4 Cpu 10 Gpu 8 16gb Ssd 256gb Azul Cielo - Distribuidor Autorizado", url: "https://mercadolibre.com/sec/2VzcCsn", image: "https://http2.mlstatic.com/D_Q_NP_691699-MLA86282185131_062025-F.webp" },
  { name: "Notebook Acer AL15-41P-R0ZY-1 32gb 512gb Ssd 15.6 Pulgadas Color Gris", url: "https://mercadolibre.com/sec/2UHHk4t", image: "https://http2.mlstatic.com/D_Q_NP_766900-MLA81367748537_122024-F.webp" },
  { name: "Disco Sólido SSD Interno Kingspec P3-512 512GB Negro", url: "https://mercadolibre.com/sec/24p55Fi", image: "https://http2.mlstatic.com/D_Q_NP_962593-MLA99451429582_112025-F.webp" },
  { name: "interno Western Digital WD Green WDS240G3G0A 240GB verde", url: "https://mercadolibre.com/sec/2D1kS9w", image: "https://http2.mlstatic.com/D_Q_NP_812392-MLA99480451358_112025-F.webp" },
  { name: "Notebook Hp 15-fc0043la Amd Ryzen 3 8gb Ram 512gb Ssd Windows 11 Home", url: "https://mercadolibre.com/sec/1CNxDLG", image: "https://http2.mlstatic.com/D_Q_NP_766401-MLA103889060963_012026-F.webp" },
  { name: "Notebook Hp 15-fd0059la Intel Core i5 16GB RAM 512GB SSD 15.6\"", url: "https://mercadolibre.com/sec/1SaZ8BZ", image: "https://http2.mlstatic.com/D_Q_NP_874415-MLA98633766890_112025-F.webp" },
  { name: "Apple MacBook Air 13'' Chip M1 - 8 Gb - Apple Color Gris espacial", url: "https://mercadolibre.com/sec/1w86kBc", image: "https://http2.mlstatic.com/D_Q_NP_802310-MLA99851324511_112025-F.webp" },
  { name: "Asus Vivobook Go 14 E1404ga-nk322w I3-n305, 8gb, 512gb, 14 Mixed Black", url: "https://mercadolibre.com/sec/2X63gS7", image: "https://http2.mlstatic.com/D_Q_NP_716645-MLA99855657271_112025-F.webp" },
  { name: "Notebook Hp Pavilion 15-eg2502la Intel Core i5 8GB 512GB SSD 15.6\"", url: "https://mercadolibre.com/sec/2d368NU", image: "https://http2.mlstatic.com/D_Q_NP_998599-MLA103888802257_012026-F.webp" },
  { name: "Notebook HP Omen 16-wd0013la Intel Core i7 16GB RAM NVIDIA GeForce RTX4060 1TB SSD 16.1\"", url: "https://mercadolibre.com/sec/1vtG6gN", image: "https://http2.mlstatic.com/D_Q_NP_608247-MLA99455818710_112025-F.webp" },
  { name: "Notebook Hp Pavilion X360 14-ek0009la Intel Core i5 8GB 512GB SSD 14\"", url: "https://mercadolibre.com/sec/2bcPnZq", image: "https://http2.mlstatic.com/D_Q_NP_773475-MLA103370675284_012026-F.webp" },
  { name: "Consola CFI-2115A01X 5 Standard Con Disco + Astro Bot PlayStation", url: "https://mercadolibre.com/sec/1nYmpoV", image: "https://http2.mlstatic.com/D_Q_NP_644747-MLA96608379719_102025-F.webp" },
  { name: "Notebook Hp 250 G10 Intel Core I3 8gb Ram 512gb Ssd Windows 11 Home", url: "https://mercadolibre.com/sec/2ckg94f", image: "https://http2.mlstatic.com/D_Q_NP_927355-MLA101577648389_122025-F.webp" },
  { name: "Notebook Gamer Loq Intel Core I5 16gb Ram 512gb Ssd Rtx 4050", url: "https://mercadolibre.com/sec/1BFNQMk", image: "https://http2.mlstatic.com/D_Q_NP_750649-MLC91656393121_092025-F.webp" },
  { name: "Notebook Hp 245 G10 Amd Ryzen 3 8gb Ram 256gb Ssd Window 11 Home", url: "https://mercadolibre.com/sec/19snotJ", image: "https://http2.mlstatic.com/D_Q_NP_690988-MLA100016335701_122025-F.webp" },
  { name: "All in one Lenovo IdeaCentre AIO 3 24IAP7 23.8\" 8GB de Ram - 256GB SSD", url: "https://mercadolibre.com/sec/1LgitPi", image: "https://http2.mlstatic.com/D_Q_NP_953142-MLA100069871129_122025-F.webp" },
  { name: "Notebook Hp Pavilion X360 14-ek1011la Intel Core i5 8gb Ram 512gb Ssd Windows 11 Home", url: "https://mercadolibre.com/sec/31dxdV6", image: "https://http2.mlstatic.com/D_Q_NP_872321-MLA85973756230_062025-F.webp" },
  { name: "Portatil Ideapad Slim 3 Gen 8 R5 7520u + Bolso Negro Lenovo", url: "https://mercadolibre.com/sec/1gPbk9K", image: "https://http2.mlstatic.com/D_Q_NP_979213-MLA98888118773_112025-F.webp" },
  { name: "Notebook Asus Vivobook Go E1404 Intel Core I3 8gb Ram 256gb Ssd", url: "https://mercadolibre.com/sec/2WXReH4", image: "https://http2.mlstatic.com/D_Q_NP_695307-MLA99583656126_122025-F.webp" },
  { name: "Notebook Asus TUF Fx507 Intel Core I7 16gb Ram 512gb Ssd Rtx 4060 15,6\"", url: "https://mercadolibre.com/sec/2dBhHe6", image: "https://http2.mlstatic.com/D_Q_NP_851472-MLA99504187976_112025-F.webp" },
  { name: "Notebook Hp Intel N150 4gb 128gb 14' Hd Win11 Rosa Rosa", url: "https://mercadolibre.com/sec/2GECvz7", image: "https://http2.mlstatic.com/D_Q_NP_745787-MLC98474539460_112025-F.webp" },
  { name: "Notebook Ideapad Slim 3 Gen 8 Amd 16gb Ram 1tb Ssd 14", url: "https://mercadolibre.com/sec/1qmWzfr", image: "https://http2.mlstatic.com/D_Q_NP_745787-MLC98474539460_112025-F.webp" },
  { name: "Notebook Gamer Legion Pro 5 Amd Ryzen 7 32gb 1tb Rtx 5060 16", url: "https://mercadolibre.com/sec/1LsU3Cb", image: "https://http2.mlstatic.com/D_Q_NP_802446-MLC91544285444_092025-F.webp" },
  { name: "Notebook Ideapad Slim 5i Intel Core I7 16gb Ram 1tb Ssd 14'' Gris", url: "https://mercadolibre.com/sec/1gDzXP5", image: "https://http2.mlstatic.com/D_Q_NP_716906-MLA95700975674_102025-F.webp" },
  { name: "Notebook Samsung Galaxy Book 4 15,6 I5 512gb Ssd 8gb Ram Plateado", url: "https://mercadolibre.com/sec/13F96iE", image: "https://http2.mlstatic.com/D_Q_NP_625090-MLA99575320824_122025-F.webp" },
  { name: "All In One 23,8'' Intel Core I5-3470 16gb 256gb Ssd Modelo Z Blanco", url: "https://mercadolibre.com/sec/2hu6eMT", image: "https://http2.mlstatic.com/D_Q_NP_616607-MLA103871255229_012026-F.webp" },
  { name: "Notebook Hp 240 G9 Intel Celeron N4500 8gb Ram 256gb Ssd Negro", url: "https://mercadolibre.com/sec/18L6SA2", image: "https://http2.mlstatic.com/D_Q_NP_933056-MLC103736096984_012026-F.webp" },
  { name: "Notebook Hp 14-ep1000la Intel Core Ultra 5 16GB RAM 512GB SSD 14\"", url: "https://mercadolibre.com/sec/2tySBhg", image: "https://http2.mlstatic.com/D_Q_NP_946931-MLA96768030743_102025-F.webp" },
  { name: "Notebook Aspire Al14-31p-31th-1 Core I3 16gb 512gb Ssd 14 Wuxga Acer", url: "https://mercadolibre.com/sec/2TCrYhd", image: "https://http2.mlstatic.com/D_Q_NP_799027-MLA99892786845_112025-F.webp" },
  { name: "Notebook Hp 15-fd0063la Intel Core I7 16gb Ram 512gb Ssd", url: "https://mercadolibre.com/sec/2S1gjTs", image: "https://http2.mlstatic.com/D_Q_NP_687433-MLA99123436382_112025-F.webp" },
  { name: "Notebook Lenovo Ideapad Slim 3 Intel Core i3 8G RAM 512G SSD 15.6\" FHD", url: "https://mercadolibre.com/sec/1omtVVM", image: "https://http2.mlstatic.com/D_Q_NP_721532-MLA100001222573_112025-F.webp" },
  { name: "Notebook Acer 16' Intel Core I5 16 Gb Ram 512 Gb Ssd Color Gris", url: "https://mercadolibre.com/sec/2116pu5", image: "https://http2.mlstatic.com/D_Q_NP_681125-MLA101184435515_122025-F.webp" },
  { name: "Notebook Samsung Galaxy Book4 15,6 I7 512gb Ssd 16gb Ram Color Plateado", url: "https://mercadolibre.com/sec/1dp2ax3", image: "https://http2.mlstatic.com/D_Q_NP_615597-MLA99926916283_112025-F.webp" },
  { name: "All In One 23,8'' Intel Core I5-3470 16gb 256gb Ssd Modelo A", url: "https://mercadolibre.com/sec/1TpERUv", image: "https://http2.mlstatic.com/D_Q_NP_878824-MLC93038077348_092025-F.webp" },
  { name: "All In One Computador 24 Intel Core I7-2630 16gb 512gb Ssd Blanco", url: "https://mercadolibre.com/sec/2tqnofn", image: "https://http2.mlstatic.com/D_Q_NP_637797-MLC81597677618_012025-F.webp" },
  { name: "Notebook Gamer Legion 5i Intel Core Ultra 9 32gb 1tb Rtx5070 Negro", url: "https://mercadolibre.com/sec/1U5NjS6", image: "https://http2.mlstatic.com/D_Q_NP_708233-MLC88017250254_072025-F.webp" },
  { name: "Playstation Astro Bot Gran Turismo 7 Digital Playstation 5 Slim Cfi-2115b01x 825gb Playstation 5 Digital Blanco", url: "https://mercadolibre.com/sec/2Ay4Bgp", image: "https://http2.mlstatic.com/D_Q_NP_762299-MLA96673496657_102025-F.webp" },
  { name: "Notebook Gamer Legion 7i Intel Core Ultra 9 32gb 2tb Rtx5070 Blanco", url: "https://mercadolibre.com/sec/1DrpagP", image: "https://http2.mlstatic.com/D_Q_NP_946169-MLC90454178189_082025-F.webp" },
  { name: "Notebook Asus Vivobook Go 14 AMD Ryzen 5 16GB RAM 512GB SSD Mixed Black", url: "https://mercadolibre.com/sec/2oNM91R", image: "https://http2.mlstatic.com/D_Q_NP_812721-MLA99547998234_122025-F.webp" },
  { name: "Mini PC Beelink E Series S12 Pro Intel Celeron N5095 8GB de RAM 256gb SSD", url: "https://mercadolibre.com/sec/2Bo9Zua", image: "https://http2.mlstatic.com/D_Q_NP_620404-MLA100064870271_122025-F.webp" },
  { name: "Notebook Legion Pro 7i Intel Core Ultra 9 32gb Ram 2tb Ssd", url: "https://mercadolibre.com/sec/1a9G5de", image: "https://http2.mlstatic.com/D_Q_NP_983021-MLC85973036102_062025-F.webp" },
  { name: "Guitarra Acústica Clásica Ibrah 39 Pulgadas Colores + Funda Color Negro", url: "https://mercadolibre.com/sec/2yJLQeM", image: "https://http2.mlstatic.com/D_Q_NP_801189-MLA97094424176_112025-F.webp" },
  { name: "Pack Guitarra Acustica Vizcaya Funda+atril+afinador+correa", url: "https://mercadolibre.com/sec/2jZnCUd", image: "https://http2.mlstatic.com/D_Q_NP_939438-MLC101173365214_122025-F.webp" },
  { name: "Kit De Accesorios Para Guitarra Acustica Cuerdas 66 Unidades", url: "https://mercadolibre.com/sec/1ViJq2P", image: "https://http2.mlstatic.com/D_Q_NP_857720-MLA100074771749_122025-F.webp" },
  { name: "Guitarra Electrica Con Amplificador Audiotek Color Negro Diestro Negro 7502281456802", url: "https://mercadolibre.com/sec/1QU1ngi", image: "https://http2.mlstatic.com/D_Q_NP_773637-MLC101756338097_122025-F.webp" },
  { name: "Atril Soporte De Guitarra Acústica, Clásica, Eléctrica, Bajo", url: "https://mercadolibre.com/sec/2Xpbsh4", image: "https://http2.mlstatic.com/D_Q_NP_619482-MLA99599452390_122025-F.webp" },
  { name: "Irig Adaptador Interfaz De Audio Guitarra Ik Multimedia Ios", url: "https://mercadolibre.com/sec/34dbZ2n", image: "https://http2.mlstatic.com/D_Q_NP_772577-MLA99599425706_122025-F.webp" },
  { name: "Amplificador Xgtr De Guitarra Eléctrica 15w G-15 Color Negro", url: "https://mercadolibre.com/sec/1sD2YgQ", image: "https://http2.mlstatic.com/D_Q_NP_989671-MLA100024437821_122025-F.webp" },
  { name: "Atril Soporte Triple Para Guitarra Y Bajo Portatil", url: "https://mercadolibre.com/sec/2Vwea3u", image: "https://http2.mlstatic.com/D_Q_NP_808380-MLC98789212401_112025-F.webp" },
  { name: "Set De 50 Uñetas Para Guitarra Acústica Accesorios Guitarra Color Multicolo", url: "https://mercadolibre.com/sec/25anLte", image: "https://http2.mlstatic.com/D_Q_NP_619701-MLA95249839919_102025-F.webp" },
  { name: "Soporte Atril Guitarra Y Bajo Plegable Color Negro - 225025", url: "https://mercadolibre.com/sec/2BEiwrK", image: "https://http2.mlstatic.com/D_Q_NP_965114-MLA99594394862_122025-F.webp" },
  { name: "Guitarra Acústica Negra De 38 Pulgadas", url: "https://mercadolibre.com/sec/2JQDB4G", image: "https://http2.mlstatic.com/D_Q_NP_884136-MLC94369583667_102025-F.webp" },
  { name: "Cuerdas de guitarra D'Addario Classic Nylon Student EJ27N", url: "https://mercadolibre.com/sec/273PPsT", image: "https://http2.mlstatic.com/D_Q_NP_705116-MLA99446187208_112025-F.webp" },
  { name: "Funda De Guitarra De Tela Oxford Impermeable 38-41in +correa", url: "https://mercadolibre.com/sec/23DhR6y", image: "https://http2.mlstatic.com/D_Q_NP_657216-MLC92248484076_092025-F.webp" },
  { name: "Soporte Para Guitara, Bajo, Ukelele, Cuatro De Muro O Pared Color Negro", url: "https://mercadolibre.com/sec/1Ajjjkh", image: "https://http2.mlstatic.com/D_Q_NP_647254-CBT86376893396_062025-F-soporte-para-guitara-bajo-ukelele-cuatro-de-muro-o-pared.webp" },
  { name: "Oneblade Philips Qp2724/10 Recorta Perfila Afeita", url: "https://mercadolibre.com/sec/2vKEPCi", image: "https://http2.mlstatic.com/D_Q_NP_825009-MLA99548306492_122025-F.webp" },
  { name: "Baterias 12v 12ah Bicicletas / Motos Eléctricas ( 6-dzf-12)", url: "https://mercadolibre.com/sec/1onpe7U", image: "https://http2.mlstatic.com/D_Q_NP_770896-MLC88731254810_072025-F-bateria-12v-12ah-bicicletas-motos-electricas-6-dzf-12.webp" },
  { name: "Rasuradora Electrica Mycocos® 3.0 Pro Corporal Inalambrica Color Negro", url: "https://mercadolibre.com/sec/2LiMRcP", image: "https://http2.mlstatic.com/D_Q_NP_832764-MLA99518309000_112025-F.webp" },
  { name: "Rasuradora Eléctrica Corporal Masculina Mycocos 4.0 Color Negro", url: "https://mercadolibre.com/sec/1FXhmw7", image: "https://http2.mlstatic.com/D_Q_NP_917239-MLA99522512538_122025-F.webp" },
  { name: "Llave de impacto profesional sin escobillas de 990 nm | 2 baterías de iones de litio de 5 Ah, cargador y funda", url: "https://mercadolibre.com/sec/2j2qXwh", image: "https://http2.mlstatic.com/D_Q_NP_845553-MLA99562237276_122025-F.webp" },
  { name: "Kit Taladro Destornillador Inalámbrico Lernen 21v + 2 Baterías Color Gris", url: "https://mercadolibre.com/sec/1JYPom4", image: "https://http2.mlstatic.com/D_Q_NP_891210-MLA99993530548_122025-F.webp" },
  { name: "Alarma Inalámbrica FeelSales con Botón de Pánico y Batería de Respaldo 12V 118 dB", url: "https://mercadolibre.com/sec/26ztCJ3", image: "https://http2.mlstatic.com/D_Q_NP_913680-MLA100065635763_122025-F.webp" },
  { name: "Motosierra Electrica Milstone Inalámbrica 2 Baterias y Accesorios Color Celeste", url: "https://mercadolibre.com/sec/1L6ATLM", image: "https://http2.mlstatic.com/D_Q_NP_825944-MLA100057774225_122025-F.webp" },
  { name: "Ursus Trotter Aspiradora Ciclónica Zyklon1402 Filtro Dual", url: "https://mercadolibre.com/sec/2QTReHS", image: "https://http2.mlstatic.com/D_Q_NP_603682-MLA99509645606_112025-F.webp" },
  { name: "Taladro Percutor Destornillador Inalámbrico 21v y 2 Baterías Color Rojo Frecuencia 50Hz Lernen TIK2BR", url: "https://mercadolibre.com/sec/2qeb5vo", image: "https://http2.mlstatic.com/D_Q_NP_603893-MLA102474215394_122025-F.webp" },
  { name: "Taladro Atornillador Inalambrico Brooklyn 20v + 2 Baterías", url: "https://mercadolibre.com/sec/2bTjVce", image: "https://http2.mlstatic.com/D_Q_NP_792529-MLA99581913038_122025-F.webp" },
  { name: "Soplador USB Portátil Mohits 200W 130000rpm 5000mAh 3 Velocidades Recargable", url: "https://mercadolibre.com/sec/1bhBoaA", image: "https://http2.mlstatic.com/D_Q_NP_634927-MLA95693174716_102025-F.webp" },
  { name: "Kit Taladro Percutor 1/2\" 20V MAX DEWALT DCD7781D2-B2", url: "https://mercadolibre.com/sec/2eQ9ZLV", image: "https://http2.mlstatic.com/D_Q_NP_968964-MLA79669592303_092024-F.webp" },
  { name: "Monitor de Bebé Inalámbrico Baby Monitor ABM600 Cámara Visión Nocturna 3.5\"", url: "https://mercadolibre.com/sec/2LKyi7d", image: "https://http2.mlstatic.com/D_Q_NP_808695-MLA99502661422_112025-F.webp" },
  { name: "Hecelo Llave De Impacto Alto Torque 2 Batteries 1/2 Great Capacity | ¡incluye Kit De Enchufes De Regalo Y Maletín Plástico", url: "https://mercadolibre.com/sec/1fDHG5U", image: "https://http2.mlstatic.com/D_Q_NP_910317-MLA89879623381_082025-F.webp" },
  { name: "Motosierra Podadora Eléctrica MZ2BAT6 6 Pulgadas incluye 2 Baterías Color Negro", url: "https://mercadolibre.com/sec/1NvKmRD", image: "https://http2.mlstatic.com/D_Q_NP_798692-MLA99987722685_112025-F.webp" },
  { name: "Taladro Inalámbrico 68vf 2 Baterías Destornillador + Brocas + Dados + Puntas Perforación Doble Impacto Eshopangie", url: "https://mercadolibre.com/sec/2gbfD8J", image: "https://http2.mlstatic.com/D_Q_NP_875130-MLA99468653624_112025-F.webp" }
];

export const PRODUCT_DB: Product[] = rawData.map((item, index) => {
  const details = enrichProduct(item.name);
  return {
    id: `local-${index}`,
    name: item.name,
    url: item.url,
    price: details.price,
    category: details.category,
    // PRIORIDAD: Si el item trae imagen explícita, úsala. Si no, usa la de enrichProduct.
    imageUrl: item.image || details.imageUrl, 
    specs: {
      shipping: Math.random() > 0.3 ? 'Envío Gratis' : 'Por pagar',
      condition: 'Nuevo',
      warranty: Math.random() > 0.5 ? '12 meses' : '6 meses'
    }
  };
});
