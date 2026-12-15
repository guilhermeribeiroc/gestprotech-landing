/**
 * Configuração da campanha de Natal.
 * Para mudar a oferta ou o prazo, edite só este arquivo.
 */

// Fim da campanha (horário de Brasília). Depois dessa data o contador zera.
export const PROMO_END = '2026-12-25T23:59:59-03:00';
export const PROMO_END_LABEL = '25/12';

export const REGISTER_URL = 'https://gestprotech.com.br/registrar/';
export const WHATSAPP_URL =
  'https://wa.me/5588993699357?text=Ol%C3%A1!%20Quero%20saber%20mais%20da%20oferta%20de%20Natal%20do%20GestProTech.';

export const TRIAL_DAYS = 7;

/** Valores em centavos, para a conta não sofrer com arredondamento de ponto flutuante. */
export const OFFER = {
  list: 14990, // preço "de"
  first: 9990, // 1ª mensalidade
  next: 12990, // demais mensalidades
  pixDiscount: 15, // % de desconto no Pix à vista sobre a soma das mensalidades
};

const NBSP = ' ';

/** 9990 -> "R$ 99,90" (com espaço sem quebra) */
export function brl(cents: number): string {
  const reais = Math.floor(cents / 100);
  const cent = String(cents % 100).padStart(2, '0');
  const milhar = String(reais).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `R$${NBSP}${milhar},${cent}`;
}

export const PRICE_FIRST = brl(OFFER.first); // R$ 99,90
export const PRICE_NEXT = brl(OFFER.next); // R$ 129,90
export const PRICE_LIST = brl(OFFER.list); // R$ 149,90
export const DISCOUNT_PERCENT = Math.round(((OFFER.list - OFFER.first) / OFFER.list) * 100); // 33

export interface Period {
  id: 'mensal' | 'trimestral' | 'semestral' | 'anual';
  label: string;
  months: number;
  popular?: boolean;
}

export const PERIODS: Period[] = [
  { id: 'mensal', label: 'Mensal', months: 1 },
  { id: 'trimestral', label: '3 meses', months: 3 },
  { id: 'semestral', label: '6 meses', months: 6 },
  { id: 'anual', label: '12 meses', months: 12, popular: true },
];

export interface Quote {
  months: number;
  sum: number; // soma das mensalidades (1ª promocional + demais)
  listTotal: number; // mesmo período no preço "de"
  cash: number; // Pix à vista: soma - 15%
  saving: number; // economia do Pix à vista sobre o preço "de"
}

/** Pix à vista = soma das mensalidades do período - 15%. */
export function quote(months: number): Quote {
  const sum = OFFER.first + (months - 1) * OFFER.next;
  const listTotal = OFFER.list * months;
  const cash = Math.round((sum * (100 - OFFER.pixDiscount)) / 100);
  return { months, sum, listTotal, cash, saving: listTotal - cash };
}
