export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  purchasePrice?: number;
  image: string;
  category: 'licencias' | 'accesorios' | 'almacenamiento' | 'combos' | 'cuentas';
  rating: number;
  featured?: boolean;
  stock: number;
  details?: string[];
}

export interface Course {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  duration: string;
  lessons: number;
  level: 'Básico' | 'Intermedio' | 'Avanzado';
  featured?: boolean;
  teacher: string;
  curriculum: string[];
}

export interface CartItem {
  id: string; // matches product dynamic ID or course ID
  name: string;
  price: number;
  image: string;
  quantity: number;
  type: 'product' | 'course';
}

export interface Service {
  id: string;
  name: string;
  description: string;
  iconName: string;
  priceLabel: string;
  badge?: string;
  features: string[];
}

// Admin Panel Extensions
export type TabName = 'inicio' | 'nosotros' | 'servicios' | 'tienda' | 'curso' | 'contacto' | 'admin';

export interface CRMContact {
  id: string;
  name: string;
  phone: string;
  email: string;
  interest: string;
  status: 'Nuevo' | 'En Proceso' | 'Completado' | 'Cancelado';
  createdAt: string;
  notes: string;
  rucOrDni?: string;
  address?: string;
  clientType?: 'Natural' | 'Jurídico';
  serviceStartDate?: string; // Fecha de inicio del servicio SaaS (YYYY-MM-DD)
  serviceEndDate?: string;   // Fecha de vencimiento del servicio SaaS (YYYY-MM-DD)
  saasMonthlyPrice?: number; // Tarifa recurrente de servicio
}

export interface QuotationDocument {
  id: string;
  quoteNumber: string;
  customerName: string;
  customerRucOrDni: string;
  customerPhone: string;
  customerEmail: string;
  address: string;
  date: string;
  validDays: number;
  items: { name: string; quantity: number; price: number; discount: number }[];
  notes: string;
  status: 'Borrador' | 'Enviado' | 'Aprobado' | 'Rechazado';
  subtotal: number;
  discountTotal: number;
  igv: number;
  total: number;
}

export interface KardexEntry {
  id: string;
  productId: string;
  productName: string;
  type: 'IN' | 'OUT'; // Stock added vs sold/withdrawn
  quantity: number;
  reason: string;
  date: string;
  originalStock: number;
  newStock: number;
}

export interface InvoiceDocument {
  id: string;
  docType: 'Factura' | 'Boleta' | 'Guía de Remisión';
  docNumber: string;
  customerName: string;
  customerRucOrDni: string;
  address: string;
  date: string;
  items: { name: string; quantity: number; price: number }[];
  taxRate: number; // 18% IGV etc
  subtotal: number;
  tax: number;
  total: number;
  carrierPlate?: string; // only for Guía de Remisión
  driverLicense?: string; // only for Guía de Remisión
}

export interface SaleRecord {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  date: string;
  items: CartItem[];
  total: number;
  paymentMethod: 'Yape / Plin' | 'Transferencia' | 'PayPal' | 'Tarjeta de Crédito';
  status: 'Aprobado' | 'Pendiente' | 'Entregado';
}

export interface WebSettings {
  logoText: string;
  primaryColor: string;
  headlineTitle: string;
  headlineSubtitle: string;
  whatsappNumber: string;
  supportEmail: string;
}

export type CurrencyCode = 'PEN' | 'USD' | 'EUR' | 'CLP' | 'COP' | 'MXN';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  flag: string;
  name: string;
  rateFromUSD: number; // exchange rate relative to the base price in the DB
}

export const CURRENCIES: CurrencyConfig[] = [
  { code: 'PEN', symbol: 'S/.', flag: '🇵🇪', name: 'Perú (Sol)', rateFromUSD: 3.75 },
  { code: 'USD', symbol: '$', flag: '🇺🇸', name: 'USA (Dólar)', rateFromUSD: 1.0 },
  { code: 'EUR', symbol: '€', flag: '🇪🇺', name: 'Europa (Euro)', rateFromUSD: 0.92 },
  { code: 'COP', symbol: 'COP$', flag: '🇨🇴', name: 'Colombia (Peso)', rateFromUSD: 4100 },
  { code: 'CLP', symbol: 'CLP$', flag: '🇨🇱', name: 'Chile (Peso)', rateFromUSD: 930 },
  { code: 'MXN', symbol: 'MXN$', flag: '🇲🇽', name: 'México (Peso)', rateFromUSD: 18.0 },
];


