import React, { useState } from 'react';
import { CheckCircle2, Rocket, Snowflake, ArrowRight } from 'lucide-react';
import Countdown from '../Countdown/Countdown';
import {
  REGISTER_URL, WHATSAPP_URL, PERIODS, OFFER, PRICE_FIRST, PRICE_NEXT, PRICE_LIST, DISCOUNT_PERCENT,
  PROMO_END_LABEL, TRIAL_DAYS, brl, quote,
} from '../../config/promo';
import styles from './Pricing.module.css';

const BENEFITS = [
  { text: 'Processos e clientes ilimitados' },
  { text: 'Agenda com Google Calendar sync' },
  { text: 'Dashboard financeiro completo' },
  { text: 'Documentos, modelos e procurações' },
  { text: 'Importação e exportação via Excel' },
  { text: 'Organização em pastas e kanban' },
  { text: 'Publicações por OAB, 24h, sem custo extra', bold: true },
  { text: 'Armazenamento ilimitado na nuvem', bold: true },
  { text: 'Suporte VIP prioritário', bold: true },
  { text: 'Modo Imobiliário incluso', bold: true },
];

const FIRST_WHOLE = String(Math.floor(OFFER.first / 100));
const FIRST_CENTS = `,${String(OFFER.first % 100).padStart(2, '0')}`;

const Pricing: React.FC = () => {
  const [months, setMonths] = useState(12);
  const period = PERIODS.find((p) => p.months === months) ?? PERIODS[PERIODS.length - 1];
  const q = quote(months);
  const hasCash = months > 1;

  return (
    <section id="preco" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header} data-reveal="up">
          <p className={styles.tagline}><Snowflake size={14} aria-hidden="true" /> Oferta de Natal</p>
          <h2 className={styles.title}>
            Escolha o período.<br /><em>Pague menos</em> neste Natal.
          </h2>
          <p className={styles.description}>
            Um plano completo, com todos os módulos liberados desde o primeiro dia e sem taxa de adesão.
            Comece com {TRIAL_DAYS} dias grátis.
          </p>
        </div>

        <div className={styles.timerRow} data-reveal="up" data-reveal-delay={0.1}>
          <span>A oferta acaba em</span>
          <Countdown size="compact" />
          <span className={styles.until}>Válida até {PROMO_END_LABEL}</span>
        </div>

        {/* abas de período */}
        <div className={styles.tabsWrap} data-reveal="up" data-reveal-delay={0.15}>
          <div className={styles.tabs} role="tablist" aria-label="Período do plano">
            {PERIODS.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={p.months === months}
                aria-controls="plano-painel"
                className={`${styles.tab} ${p.months === months ? styles.tabOn : ''}`}
                onClick={() => setMonths(p.months)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className={styles.tabsNote}>
            {hasCash
              ? `Contrato de ${months} meses, pago mês a mês no Pix ou boleto. À vista no Pix, ${OFFER.pixDiscount}% de desconto.`
              : 'Sem fidelidade: pague mês a mês e cancele quando quiser.'}
          </p>
        </div>

        <div className={`${styles.card} on-dark`} id="plano-painel" role="tabpanel" aria-labelledby={`tab-${period.id}`} data-reveal="up" data-reveal-delay={0.2}>
          {period.popular && <span className={styles.popular}>Mais popular</span>}
          <div className={styles.glow} aria-hidden="true" />

          <div className={styles.left}>
            <h3 className={styles.planName}>Completo</h3>
            <p className={styles.planSub}>Tudo do GestProTech, para o seu escritório todo.</p>

            <div className={styles.priceBlock} key={months}>
              <div className={styles.oldRow}>
                <s>{PRICE_LIST}</s>
                <span className={styles.off}>-{DISCOUNT_PERCENT}%</span>
              </div>
              <div className={styles.priceRow}>
                <span className={styles.currency}>R$</span>
                <span className={styles.amount}>{FIRST_WHOLE}</span>
                <span className={styles.cents}>{FIRST_CENTS}</span>
              </div>
              <p className={styles.firstLabel}>na 1ª mensalidade</p>
              <p className={styles.after}>Depois <strong>{PRICE_NEXT}/mês</strong></p>

              {hasCash && (
                <div className={styles.cash}>
                  <span className={styles.cashLabel}>Ou à vista no Pix</span>
                  <span className={styles.cashValue}>{brl(q.cash)}</span>
                  <span className={styles.save}>economize {brl(q.saving)}</span>
                  <small>
                    Soma das {months} mensalidades ({PRICE_FIRST} + {months - 1} x {PRICE_NEXT}) = {brl(q.sum)},
                    menos {OFFER.pixDiscount}%.
                  </small>
                </div>
              )}
            </div>

            <a href={REGISTER_URL} className={styles.cta}>
              <Rocket size={17} aria-hidden="true" /> Garantir oferta · {TRIAL_DAYS} dias grátis
            </a>
            <p className={styles.foot}>Sem cartão para ativar. Oferta válida até {PROMO_END_LABEL}.</p>
          </div>

          <div className={styles.right}>
            <h3 className={styles.listTitle}>Incluído no plano</h3>
            <ul className={styles.list}>
              {BENEFITS.map((b) => (
                <li key={b.text} className={b.bold ? styles.listBold : ''}>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{b.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.contact} data-reveal="up">
          <div>
            <h3 className={styles.contactTitle}>Ficou com alguma dúvida?</h3>
            <p>Fale com a gente pelo WhatsApp. Tiramos suas dúvidas sobre os planos e mostramos o sistema funcionando.</p>
          </div>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.contactBtn}>
            Falar no WhatsApp <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <p className={styles.note}>Quem já é cliente mantém o valor atual do plano.</p>
      </div>
    </section>
  );
};

export default Pricing;
