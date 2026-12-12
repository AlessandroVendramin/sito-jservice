import Image from 'next/image';
import type { Metadata } from 'next';
import { BOOKING_URLS } from '../lib/booking-urls';

type PricedService = {
  title: string;
  price: string;
  text: string;
  image: string;
  bookingUrl: string;
};

const BIANCHERIA: PricedService[] = [
  {
    title: 'Kit Biancheria Matrimoniale',
    price: '18,00 € + IVA (a kit)',
    text: 'Fornitura e cambio di lenzuola e asciugamani per letto matrimoniale, puliti e pronti per l\'arrivo degli ospiti.',
    image: '/assets-photos/servizi/kit-biancheria-matrimoniale.jpg',
    bookingUrl: BOOKING_URLS.kitBiancheriaMatrimoniale,
  },
  {
    title: 'Kit Biancheria Singolo',
    price: '13,00 € + IVA (a kit)',
    text: 'Fornitura e cambio di lenzuola e asciugamani per letto singolo, da abbinare alla pulizia di cambio.',
    image: '/assets-photos/servizi/kit-biancheria-singolo.jpg',
    bookingUrl: BOOKING_URLS.kitBiancheriaSingolo,
  },
];

const LAVAGGI: PricedService[] = [
  {
    title: 'Lavaggi Esterni con Idropulitrice',
    price: '40,00 € / ora + IVA',
    text: 'Lavaggio ad alta pressione di tende, pavimentazioni esterne, terrazze e piscine.',
    image: '/assets-photos/servizi/idropulitrice.jpg',
    bookingUrl: BOOKING_URLS.lavaggiEsterniIdropulitrice,
  },
  {
    title: 'Pulizia con Monospazzola',
    price: '40,00 € / ora + IVA',
    text: 'Pulizia profonda di pavimenti, moquette e tappeti con monospazzola professionale.',
    image: '/assets-photos/servizi/monospazzola.jpg',
    bookingUrl: BOOKING_URLS.puliziaMonospazzola,
  },
];

const SANIFICAZIONI: PricedService[] = [
  {
    title: 'Sanificazioni Manuali',
    price: '35,00 € / ora + IVA',
    text: 'Sanificazione manuale di appartamenti dal monolocale al pentalocale, con prodotti specifici su superfici e punti di contatto.',
    image: '/assets-photos/servizi/sanificazione-manuale.jpg',
    bookingUrl: BOOKING_URLS.sanificazioniManuali,
  },
  {
    title: 'Sanificazione con Ozono / Perossido',
    price: '2,50 € / m² + IVA (minimo 50 m²)',
    text: 'Sanificazione professionale degli ambienti mediante macchina a ozono e atomizzatore a perossido.',
    image: '/assets-photos/servizi/sanificazione-ozono.jpg',
    bookingUrl: BOOKING_URLS.sanificazioneOzono,
  },
];

type QuoteService = { title: string; text: string; image: string; bookingUrl: string };

const SU_PREVENTIVO: QuoteService[] = [
  {
    title: 'Piccole Manutenzioni',
    text: 'Riparazione persiane e piccoli interventi idraulici ed elettrici negli appartamenti, dal lunedì al venerdì nel periodo estivo.',
    image: '/assets-photos/servizi/piccole-manutenzioni.jpg',
    bookingUrl: BOOKING_URLS.piccoleManutenzioni,
  },
  {
    title: 'Portierato Diurno',
    text: 'Servizio di portierato diurno per residence e condomini.',
    image: '/assets-photos/servizi/portierato.jpg',
    bookingUrl: BOOKING_URLS.portieratoDiurno,
  },
  {
    title: 'Tinteggiatura e Cartongesso',
    text: 'Lavori di tinteggiatura interna e realizzazione di opere in cartongesso.',
    image: '/assets-photos/servizi/tinteggiatura-cartongesso.jpg',
    bookingUrl: BOOKING_URLS.tinteggiaturaCartongesso,
  },
  {
    title: 'Lavaggio Pannelli Fotovoltaici',
    text: 'Pulizia dei pannelli fotovoltaici con acqua deionizzata, senza residui e senza danneggiare le superfici.',
    image: '/assets-photos/servizi/pannelli-fotovoltaici.jpg',
    bookingUrl: BOOKING_URLS.lavaggioPannelliFotovoltaici,
  },
  {
    title: 'Lavaggi Esterni con Piattaforma Aerea',
    text: 'Lavaggio di facciate, vetrate e superfici esterne in quota con piattaforma aerea.',
    image: '/assets-photos/servizi/piattaforma-aerea.jpg',
    bookingUrl: BOOKING_URLS.lavaggiPiattaformaAerea,
  },
  {
    title: 'Giardinaggio e Manutenzione del Verde',
    text: 'Realizzazione di giardini, mantenimento del verde, sfalcio prati e potature.',
    image: '/assets-photos/servizi/giardinaggio.jpg',
    bookingUrl: BOOKING_URLS.giardinaggio,
  },
];

function PricedCard({ service }: { service: PricedService }) {
  return (
    <div className="card">
      <div className="card-media">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
          style={{ objectFit: 'cover' }}
        />
      </div>
      <h3>{service.title}</h3>
      <p>
        <strong>Prezzo:</strong> {service.price}
      </p>
      <p className="muted">{service.text}</p>
      <div className="actions">
        <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={service.bookingUrl}>
          Richiedi preventivo
        </a>
      </div>
    </div>
  );
}

function QuoteCard({ service }: { service: QuoteService }) {
  return (
    <div className="card">
      <div className="card-media">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
          style={{ objectFit: 'cover' }}
        />
      </div>
      <h3>{service.title}</h3>
      <p>
        <strong>Prezzo:</strong> su preventivo
      </p>
      <p className="muted">{service.text}</p>
      <div className="actions">
        <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={service.bookingUrl}>
          Richiedi preventivo
        </a>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: 'Servizi di Pulizia Professionali',
  description: 'Servizi di pulizia professionali a Jesolo: pulizia di cambio e di fondo per appartamenti vacanze, kit biancheria, sanificazioni, lavaggi esterni, piccole manutenzioni e giardinaggio. Prezzi trasparenti e preventivi gratuiti.',
  keywords: ['servizi pulizia jesolo', 'pulizia cambio appartamenti', 'pulizia fondo jesolo', 'pulizie straordinarie jesolo', 'ripasso controllo pulizia', 'kit biancheria jesolo', 'sanificazione ozono jesolo', 'lavaggio pannelli fotovoltaici jesolo', 'manutenzione appartamenti jesolo'],
  openGraph: {
    title: 'Servizi di Pulizia Professionali a Jesolo | JService',
    description: 'Servizi di pulizia professionali a Jesolo: pulizia di cambio, pulizia di fondo, ripasso e pulizie straordinarie. Preventivi gratuiti.',
  },
};

export default function ServiziPage() {
  return (
    <>
      <section className="section hero-with-photo" style={{ paddingTop: 72, paddingBottom: 72 }}>
        <div className="photo-layer" aria-hidden="true">
          <Image
            src="/assets-photos/pexels-liliana-drew-9462663.jpg"
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: 'cover', filter: 'grayscale(10%) saturate(0.95)' }}
          />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="page-title">I Nostri Servizi</h1>
          <p className="muted">
            Pulizie professionali con un approccio essenziale e affidabile. Interventi pianificati in base
            agli spazi e agli standard richiesti, con checklist chiare e controllo qualità.
          </p>
          <p className="muted" style={{ marginTop: 12 }}>
            <strong>Tutti i prezzi indicati sono IVA esclusa.</strong>
          </p>
        </div>
      </section>

      <section className="section" id="ripasso-controllo">
        <div className="container">
          <p className="muted" style={{ letterSpacing: '0.04em', textTransform: 'uppercase', fontSize: 12 }}>
            Servizi di Pulizia
          </p>
          <p className="muted">01.</p>
          <h2>Ripasso e Controllo</h2>
          <p className="muted">
            Intervento leggero di verifica generale dell'appartamento, ideale come controllo qualità tra una pulizia e l'altra.
            Include il riordino degli ambienti, la rimozione di polvere superficiale e il controllo dello stato generale di
            pulizia, offrendo una garanzia aggiuntiva di ordine e presentabilità dell'immobile.
          </p>

          <div className="card" style={{ marginTop: 24 }}>
            <div className="card-media">
              <Image
                src="/assets-photos/pexels-matilda-wormwood-4098576.jpg"
                alt="Ripasso e controllo"
                fill
                sizes="(max-width: 900px) 100vw, 100%"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <h3>Ripasso e Controllo</h3>
            <p><strong>Durata:</strong> 60 min</p>
            <p><strong>Prezzo:</strong> 50,00 € + IVA (fisso)</p>
            <p className="muted">
              Intervento leggero di verifica generale dell'appartamento, ideale come controllo qualità tra una pulizia e
              l'altra. Include il riordino degli ambienti, la rimozione di polvere superficiale e il controllo dello stato
              generale di pulizia.
            </p>
            <div className="actions">
              <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={BOOKING_URLS.ripassoControllo}>
                Richiedi preventivo
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="line-above" style={{ marginTop: 40 }} />

      <section className="section" id="pulizia-cambio">
        <div className="container">
          <p className="muted" style={{ marginTop: 24 }}>02.</p>
          <h2>Pulizia di Cambio</h2>
          <p className="muted">
            Servizio pensato per il <strong>cambio ospite / cambio inquilino</strong>, focalizzato su igiene, ordine e
            ripristino rapido degli spazi. Include la gestione dei materiali tessili e di consumo (se previsti) e si integra
            perfettamente con la pulizia ordinaria.
          </p>

          <div className="grid-2" style={{ marginTop: 24 }}>
            <div className="card">
              <div className="card-media">
                <Image
                  src="/assets-photos/pexels-matilda-wormwood-4098000.jpg"
                  alt="Pulizia di cambio monolocale"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3>Monolocale</h3>
              <p>
                <strong>Durata:</strong> 45 min
                <br />
                <strong>Prezzo:</strong> 80,00 € + IVA (fisso)
              </p>
              <p className="muted">
                Pulizia completa degli ambienti principali e del bagno, con particolare attenzione alle superfici di contatto e
                al riordino generale.
              </p>
              <div className="actions">
                <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={BOOKING_URLS.puliziaCambioMonolocale}>
                  Richiedi preventivo
                </a>
              </div>
            </div>

            <div className="card">
              <div className="card-media">
                <Image
                  src="/assets-photos/pexels-tima-miroshnichenko-6196228.jpg"
                  alt="Pulizia di cambio bilocale"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3>Bilocale</h3>
              <p>
                <strong>Durata:</strong> 60 min
                <br />
                <strong>Prezzo:</strong> 100,00 € + IVA (fisso)
              </p>
              <p className="muted">
                Intervento mirato su zona giorno, camera, bagno e cucina, per garantire un ambiente pulito e pronto
                all'utilizzo.
              </p>
              <div className="actions">
                <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={BOOKING_URLS.puliziaCambioBilocale}>
                  Richiedi preventivo
                </a>
              </div>
            </div>

            <div className="card">
              <div className="card-media">
                <Image
                  src="/assets-photos/pexels-towfiqu-barbhuiya-3440682-10941389.jpg"
                  alt="Pulizia di cambio trilocale"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3>Trilocale</h3>
              <p>
                <strong>Durata:</strong> 75 min
                <br />
                <strong>Prezzo:</strong> 120,00 € + IVA (fisso)
              </p>
              <p className="muted">
                Pulizia accurata di tutti gli ambienti, ideale per appartamenti di medie dimensioni con più stanze.
              </p>
              <div className="actions">
                <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={BOOKING_URLS.puliziaCambioTrilocale}>
                  Richiedi preventivo
                </a>
              </div>
            </div>

            <div className="card">
              <div className="card-media">
                <Image
                  src="/assets-photos/pexels-pavel-danilyuk-7108400.jpg"
                  alt="Pulizia di cambio quadrilocale"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3>Quadrilocale</h3>
              <p>
                <strong>Durata:</strong> 180 min
                <br />
                <strong>Prezzo:</strong> 150,00 € + IVA (fisso)
              </p>
              <p className="muted">
                Servizio completo pensato per abitazioni ampie, con più camere e bagni, per assicurare continuità operativa e
                standard elevati.
              </p>
              <div className="actions">
                <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={BOOKING_URLS.puliziaCambioQuadrilocale}>
                  Richiedi preventivo
                </a>
              </div>
            </div>

            <div className="card">
              <div className="card-media">
                <Image
                  src="/assets-photos/pexels-boom-12585524.jpg"
                  alt="Pulizia di cambio pentalocale"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3>Pentalocale</h3>
              <p>
                <strong>Durata:</strong> 190 min
                <br />
                <strong>Prezzo:</strong> 180,00 € + IVA (fisso)
              </p>
              <p className="muted">
                Pulizia di cambio approfondita per grandi appartamenti, con intervento strutturato su tutti gli ambienti.
              </p>
              <div className="actions">
                <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={BOOKING_URLS.puliziaCambioPentalocale}>
                  Richiedi preventivo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="line-above" style={{ marginTop: 40 }} />

      <section className="section" id="pulizia-fondo">
        <div className="container">
          <p className="muted" style={{ marginTop: 24 }}>03.</p>
          <h2>Pulizia di Fondo</h2>
          <p className="muted">
            Intervento <strong>straordinario e approfondito</strong>, indicato quando è necessario un ripristino completo degli
            ambienti. Comprende la pulizia dettagliata di superfici, angoli, arredi e aree normalmente escluse dalla pulizia
            ordinaria.
          </p>

          <div className="grid-2" style={{ marginTop: 24 }}>
            <div className="card">
              <div className="card-media">
                <Image
                  src="/assets-photos/pexels-ellie-burgin-1661546-3177257.jpg"
                  alt="Pulizia di fondo monolocale"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3>Monolocale</h3>
              <p>
                <strong>Durata:</strong> 120 min
                <br />
                <strong>Prezzo:</strong> 180,00 € + IVA (fisso)
              </p>
              <p className="muted">
                Pulizia intensiva di ogni area, ideale dopo lunghi periodi di inutilizzo o prima di una nuova occupazione.
              </p>
              <div className="actions">
                <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={BOOKING_URLS.puliziaFondoMonolocale}>
                  Richiedi preventivo
                </a>
              </div>
            </div>

            <div className="card">
              <div className="card-media">
                <Image
                  src="/assets-photos/pexels-uniqueton-4021256.jpg"
                  alt="Pulizia di fondo bilocale"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3>Bilocale</h3>
              <p>
                <strong>Durata:</strong> 150 min
                <br />
                <strong>Prezzo:</strong> 250,00 € + IVA (fisso)
              </p>
              <p className="muted">
                Intervento completo su tutti gli ambienti, con particolare attenzione a cucina e bagno.
              </p>
              <div className="actions">
                <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={BOOKING_URLS.puliziaFondoBilocale}>
                  Richiedi preventivo
                </a>
              </div>
            </div>

            <div className="card">
              <div className="card-media">
                <Image
                  src="/assets-photos/pexels-shvetsa-5217919.jpg"
                  alt="Pulizia di fondo trilocale"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3>Trilocale</h3>
              <p>
                <strong>Durata:</strong> 180 min
                <br />
                <strong>Prezzo:</strong> 300,00 € + IVA (fisso)
              </p>
              <p className="muted">
                Pulizia profonda e dettagliata per appartamenti di dimensioni medio-grandi.
              </p>
              <div className="actions">
                <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={BOOKING_URLS.puliziaFondoTrilocale}>
                  Richiedi preventivo
                </a>
              </div>
            </div>

            <div className="card">
              <div className="card-media">
                <Image
                  src="/assets-photos/pexels-rdne-5591963.jpg"
                  alt="Pulizia di fondo quadrilocale"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3>Quadrilocale</h3>
              <p>
                <strong>Durata:</strong> 210 min
                <br />
                <strong>Prezzo:</strong> 350,00 € + IVA (fisso)
              </p>
              <p className="muted">
                Servizio di alto livello per abitazioni ampie, ideale per riportare l'immobile a uno stato ottimale.
              </p>
              <div className="actions">
                <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={BOOKING_URLS.puliziaFondoQuadrilocale}>
                  Richiedi preventivo
                </a>
              </div>
            </div>

            <div className="card">
              <div className="card-media">
                <Image
                  src="/assets-photos/pexels-liliana-drew-9462732.jpg"
                  alt="Pulizia di fondo pentalocale"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3>Pentalocale</h3>
              <p>
                <strong>Durata:</strong> 240 min
                <br />
                <strong>Prezzo:</strong> 400,00 € + IVA (fisso)
              </p>
              <p className="muted">
                Pulizia di fondo completa e strutturata per grandi superfici, con standard professionali elevati.
              </p>
              <div className="actions">
                <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={BOOKING_URLS.puliziaFondoPentalocale}>
                  Richiedi preventivo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="line-above" style={{ marginTop: 40 }} />

      <section className="section" id="pulizie-straordinarie">
        <div className="container">
          <p className="muted" style={{ marginTop: 24 }}>04.</p>
          <h2>Pulizie Straordinarie Varie</h2>
          <p className="muted">
            Servizi personalizzati per esigenze specifiche (es. pulizie mirate, interventi post-lavori, trattamenti
            particolari). Utilizziamo macchinari professionali e prodotti specifici per garantire risultati superiori rispetto
            alla pulizia ordinaria.
          </p>

          <div className="card" style={{ marginTop: 24 }}>
            <div className="card-media">
              <Image
                src="/assets-photos/pexels-liliana-drew-9462131.jpg"
                alt="Pulizie straordinarie"
                fill
                sizes="(max-width: 900px) 100vw, 100%"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <h3>Pulizie Straordinarie Varie</h3>
            <p>
              <strong>Durata:</strong> 60 min
              <br />
              <strong>Prezzo:</strong> 30,00 € / ora + IVA
            </p>
            <p className="muted">
              Servizi personalizzati per esigenze specifiche (es. pulizie mirate, interventi post-lavori, trattamenti
              particolari). Utilizziamo macchinari professionali e prodotti specifici per garantire risultati superiori
              rispetto alla pulizia ordinaria.
            </p>
            <div className="actions">
              <a className="button button-secondary" href="#" data-open-drawer="preventivo" data-booking-url={BOOKING_URLS.pulizieStraordinarieVarie}>
                Richiedi preventivo
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="line-above" style={{ marginTop: 40 }} />

      <section className="section" id="biancheria">
        <div className="container">
          <p className="muted" style={{ marginTop: 24 }}>05.</p>
          <h2>Servizio Biancheria</h2>
          <p className="muted">
            Fornitura di kit biancheria (lenzuola e asciugamani) per appartamenti e case vacanza, da abbinare alla
            pulizia di cambio.
          </p>
          <div className="grid-2" style={{ marginTop: 24 }}>
            {BIANCHERIA.map((service) => (
              <PricedCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <div className="line-above" style={{ marginTop: 40 }} />

      <section className="section" id="lavaggi-speciali">
        <div className="container">
          <p className="muted" style={{ marginTop: 24 }}>06.</p>
          <h2>Lavaggi Esterni e Pavimenti</h2>
          <p className="muted">
            Interventi con macchinari professionali per esterni, tende, piscine, pavimenti, moquette e tappeti.
          </p>
          <div className="grid-2" style={{ marginTop: 24 }}>
            {LAVAGGI.map((service) => (
              <PricedCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <div className="line-above" style={{ marginTop: 40 }} />

      <section className="section" id="sanificazioni">
        <div className="container">
          <p className="muted" style={{ marginTop: 24 }}>07.</p>
          <h2>Sanificazioni</h2>
          <p className="muted">
            Sanificazione degli ambienti con metodo manuale oppure con macchina a ozono e atomizzatore a perossido.
          </p>
          <div className="grid-2" style={{ marginTop: 24 }}>
            {SANIFICAZIONI.map((service) => (
              <PricedCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <div className="line-above" style={{ marginTop: 40 }} />

      <section className="section" id="altri-servizi">
        <div className="container">
          <p className="muted" style={{ marginTop: 24 }}>08.</p>
          <h2>Manutenzioni e Altri Servizi</h2>
          <p className="muted">
            Oltre alle pulizie, offriamo servizi di manutenzione e cura delle strutture. Prezzo su preventivo in base
            all&apos;intervento: richiedilo e ti rispondiamo entro 24 ore.
          </p>
          <div className="grid-2" style={{ marginTop: 24 }}>
            {SU_PREVENTIVO.map((service) => (
              <QuoteCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container centered">
          <p className="muted">
            Tutti i servizi possono essere adattati in base alle esigenze specifiche dell'immobile e del cliente.
          </p>
          <p className="muted" style={{ marginTop: 12, fontSize: 14 }}>
            I prezzi si intendono al netto dell&apos;IVA di legge e comprendono materiali di consumo, attrezzature e
            dispositivi di protezione individuale. Sono esclusi gli eventuali oneri per la sicurezza (Piano Operativo
            di Sicurezza), se richiesto.
          </p>
        </div>
      </section>
    </>
  );
}
