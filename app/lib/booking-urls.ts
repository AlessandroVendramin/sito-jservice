/**
 * URL di fallback: landing azienda su halomora (tutti i servizi).
 * Usato quando il link diretto al booking flow non è raggiungibile.
 */
export const HALOMORA_LANDING_URL = 'https://halomora.com/c/JService';

/**
 * Link diretti all'inizio del booking flow per ogni servizio.
 * Chiavi usate solo per riferimento; i valori sono gli URL completi.
 */
export const BOOKING_URLS = {
  ripassoControllo:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/d79a959a-ddcc-4738-a3f3-18e8e1bc77d6',
  puliziaFondoMonolocale:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/ddfb096c-af88-41a8-8f37-101b51567e96',
  puliziaCambioMonolocale:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/4525e382-2ecf-416e-a342-e6f9de48e4ea',
  puliziaFondoBilocale:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/b66b98ba-1239-4ed0-b668-8f655101d261',
  puliziaCambioBilocale:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/08b60c68-13c2-4b10-b5ec-1fa30fea1b31',
  puliziaFondoTrilocale:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/ac07c96a-7061-4410-b2d6-094fd69eb62f',
  puliziaCambioTrilocale:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/a91092ee-9ef0-489d-ba49-b36390e86ab3',
  puliziaFondoQuadrilocale:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/68c78f28-ed2d-4e6a-b738-f9058aba5dc3',
  puliziaCambioQuadrilocale:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/fda3ef54-202f-49aa-9a11-7af446509ab0',
  puliziaFondoPentalocale:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/cb5e3943-6d65-4c4d-9369-07ce641f4525',
  puliziaCambioPentalocale:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/2ae9e6d7-7c41-4397-9a9b-e781359fea9d',
  pulizieStraordinarieVarie:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/60f19d3a-df95-40ea-a763-819668147603',
  kitBiancheriaMatrimoniale:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/0ff73b23-4d68-4b27-8f3c-1b456e2e2e86',
  kitBiancheriaSingolo:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/300fc512-8de8-48e4-b34e-0f245d4a8c8b',
  lavaggiEsterniIdropulitrice:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/d5e04050-d126-4a7a-b0ba-9df202bea921',
  puliziaMonospazzola:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/1f93d0de-1bf8-4af2-8921-096b6809e38f',
  sanificazioniManuali:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/cc1e63c1-5007-4d3a-9e25-2a284422994d',
  sanificazioneOzono:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/c9eb5104-d3b2-4b34-b318-47cc8eec5a01',
  // Servizi su preventivo (su Halomora: richiesta preventivo, non prenotazione diretta)
  giardinaggio:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/0a8db65e-8dce-4b42-8937-52967f634d4f',
  lavaggiPiattaformaAerea:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/40d8bbdb-bf68-4131-8d31-966067ad4aef',
  lavaggioPannelliFotovoltaici:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/f7520403-2ee9-4782-9f4c-f4c8a781a761',
  piccoleManutenzioni:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/c16429ba-2058-459c-b290-78a9cd7b24bb',
  portieratoDiurno:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/94ce4a1d-50bf-499e-b5cb-4f2fcd590652',
  tinteggiaturaCartongesso:
    'https://halomora.com/booking/ed671b0b-9a12-4883-83f2-95c25abb4e5b/0414272a-2d8d-45a6-b8c2-a7f37cddb284',
} as const;

export type BookingServiceKey = keyof typeof BOOKING_URLS;
