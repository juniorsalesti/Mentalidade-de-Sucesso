export interface CheckoutState {
  isOpen: boolean;
  productName: string;
  price: number;
  hasOrderBump: boolean;
  orderBumpPrice: number;
}

export interface UserFormData {
  name: string;
  email: string;
  phone: string;
  paymentMethod: 'pix' | 'card';
  cardName?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ModuleItem {
  id: number;
  title: string;
  description: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  text: string;
  avatar: string;
}
