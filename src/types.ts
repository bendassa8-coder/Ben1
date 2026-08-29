export type Category =
  | "overview"
  | "treatments"
  | "oils"
  | "about"
  | "gallery"
  | "philosophy"
  | "booking"
  | "contact"
  | "giftcards";

export interface TreatmentOption {
  duration: string;
  price: string;
  numericPrice: number;
  badge?: string;
}

export interface Treatment {
  name: string;
  shortDesc: string;
  image: string;
  description: string;
  options: TreatmentOption[];
  duration: string;
  price: string;
}

export interface OilItem {
  name: string;
  subtitle?: string;
  benefits: string;
  image: string;
  colorTheme: string;
  tag: string;
  scentNote: string;
}

export interface BookingData {
  name: string;
  phone: string;
  email: string;
  treatmentName: string;
  duration: string;
  price: string;
  numericPrice: number;
  oil?: string;
  date: string;
  time: string;
  notes: string;
  paymentMethod: "online" | "venue";
  onlinePaymentType?: "card" | "mobilepay" | "applepay";
  cardNumber?: string;
  cardExpiry?: string;
  cardCvc?: string;
  cardName?: string;
}

export interface ConfirmedBookingReceipt extends BookingData {
  referenceId: string;
  paymentStatus: "Paid Online" | "Payment at Venue";
  confirmedAt: string;
}
