import { SITE } from '@/config/site';
import type { Locale } from '@/i18n';

export const PRIVACY_PATHS: Record<Locale, string> = { es: 'privacidad', en: 'privacy' };

interface Block {
  /** Anchor, used for direct links (Meta asks for the data deletion URL). */
  id: string;
  title: string;
  paragraphs: string[];
  items?: string[];
}

interface Policy {
  title: string;
  description: string;
  updated: string;
  intro: string;
  blocks: Block[];
}

const phone = `+${SITE.whatsappNumber}`;

export const PRIVACY: Record<Locale, Policy> = {
  es: {
    title: 'Política de privacidad',
    description: 'Qué datos trato en mis sitios y en el software que construyo, para qué y cómo pedir que se eliminen.',
    updated: 'Actualizada el 24 de diciembre de 2026',
    intro: `Esta política explica qué datos trata ${SITE.legalName} («yo») en este sitio y en el software de atención por WhatsApp que construyo y mantengo para empresas.`,
    blocks: [
      {
        id: 'responsable',
        title: 'Quién responde por los datos',
        paragraphs: [
          `${SITE.legalName}, desarrollador de software, ${SITE.legalLocation}. Correo: ${SITE.email}. Teléfono: ${phone}.`,
          'Cuando una empresa usa mi software para hablar con sus clientes, esa empresa decide qué datos se usan y para qué. Yo los trato por encargo de ella y siguiendo sus instrucciones.',
        ],
      },
      {
        id: 'datos',
        title: 'Qué datos se tratan',
        paragraphs: ['Este sitio no pide registro ni usa herramientas de análisis o publicidad. Si me escribes, recibo lo que me envíes y tus datos de contacto.', 'En el software de atención por WhatsApp se tratan:'],
        items: [
          'Nombre y número de teléfono de quien escribe a la empresa.',
          'Mensajes, fotos, audios y documentos de la conversación.',
          'Datos de la relación comercial que ya tiene la empresa, como compras y saldos.',
          'Datos de la cuenta de WhatsApp Business de la empresa: números conectados, plantillas y estado de los envíos.',
        ],
      },
      {
        id: 'uso',
        title: 'Para qué se usan',
        paragraphs: ['Solo para prestar el servicio a la empresa:'],
        items: [
          'Recibir y responder los mensajes de sus clientes.',
          'Enviar mensajes con plantillas aprobadas por WhatsApp.',
          'Organizar las conversaciones y el seguimiento de ventas y cobros.',
          'Clasificar conversaciones y proponer o enviar respuestas con ayuda de inteligencia artificial.',
        ],
      },
      {
        id: 'terceros',
        title: 'Con quién se comparten',
        paragraphs: [
          'No vendo datos ni los uso para publicidad propia. Los datos de una empresa no se comparten con otra.',
          'Para funcionar, el software usa proveedores que tratan datos solo para ese fin: Meta (WhatsApp), servicios de alojamiento de servidores y archivos, y proveedores de inteligencia artificial que procesan el texto, los audios o las fotos de una conversación. Algunos están fuera de Ecuador.',
        ],
      },
      {
        id: 'conservacion',
        title: 'Cuánto tiempo se guardan',
        paragraphs: ['Mientras la empresa use el servicio, o hasta que ella o la persona pidan eliminarlos, salvo lo que la ley obligue a conservar.'],
      },
      {
        id: 'seguridad',
        title: 'Cómo se protegen',
        paragraphs: ['Las conexiones van cifradas, el acceso requiere usuario y contraseña, y cada persona ve solo lo que su empresa le permite.'],
      },
      {
        id: 'eliminar-datos',
        title: 'Cómo pedir que se eliminen tus datos',
        paragraphs: [
          `Escribe a ${SITE.email} con el asunto «Eliminar mis datos» e indica el número de teléfono con el que escribiste y a qué empresa. Confirmaré la solicitud y eliminaré los datos en un máximo de 30 días. Si la empresa debe conservar algo por ley, te lo diré.`,
          'Una empresa también puede quitar el acceso a su cuenta de WhatsApp Business en cualquier momento desde la configuración de su negocio en Meta.',
          'Además puedes pedir acceso a tus datos, corregirlos u oponerte a su uso, como reconoce la Ley Orgánica de Protección de Datos Personales de Ecuador.',
        ],
      },
      {
        id: 'cambios',
        title: 'Cambios',
        paragraphs: ['Si esta política cambia, publicaré aquí la nueva versión con su fecha.'],
      },
    ],
  },
  en: {
    title: 'Privacy policy',
    description: 'What data I process on my sites and in the software I build, why, and how to ask for its deletion.',
    updated: 'Last updated December 24, 2026',
    intro: `This policy explains what data ${SITE.legalName} (“I”) processes on this site and in the WhatsApp customer service software I build and maintain for businesses.`,
    blocks: [
      {
        id: 'controller',
        title: 'Who is responsible',
        paragraphs: [
          `${SITE.legalName}, software developer, ${SITE.legalLocation}. Email: ${SITE.email}. Phone: ${phone}.`,
          'When a business uses my software to talk to its customers, that business decides which data is used and why. I process it on its behalf and following its instructions.',
        ],
      },
      {
        id: 'data',
        title: 'What data is processed',
        paragraphs: ['This site has no sign-up and uses no analytics or advertising tools. If you write to me, I receive what you send and your contact details.', 'The WhatsApp customer service software processes:'],
        items: [
          'Name and phone number of the person writing to the business.',
          'Messages, photos, voice notes and documents in the conversation.',
          'Commercial data the business already holds, such as purchases and balances.',
          'Data from the business’s WhatsApp Business account: connected numbers, templates and delivery status.',
        ],
      },
      {
        id: 'use',
        title: 'What it is used for',
        paragraphs: ['Only to provide the service to the business:'],
        items: [
          'Receive and answer messages from its customers.',
          'Send messages using templates approved by WhatsApp.',
          'Organize conversations and follow up on sales and collections.',
          'Classify conversations and suggest or send replies with the help of artificial intelligence.',
        ],
      },
      {
        id: 'sharing',
        title: 'Who it is shared with',
        paragraphs: [
          'I do not sell data or use it for my own advertising. One business’s data is never shared with another.',
          'To work, the software relies on providers that process data only for that purpose: Meta (WhatsApp), server and file hosting services, and artificial intelligence providers that process the text, voice notes or photos of a conversation. Some are located outside Ecuador.',
        ],
      },
      {
        id: 'retention',
        title: 'How long it is kept',
        paragraphs: ['For as long as the business uses the service, or until the business or the person asks for its deletion, except where the law requires it to be kept.'],
      },
      {
        id: 'security',
        title: 'How it is protected',
        paragraphs: ['Connections are encrypted, access requires a username and password, and each person only sees what their business allows.'],
      },
      {
        id: 'delete-data',
        title: 'How to request deletion of your data',
        paragraphs: [
          `Write to ${SITE.email} with the subject “Delete my data”, and include the phone number you wrote from and the business you contacted. I will confirm the request and delete the data within 30 days. If the business must keep anything by law, I will tell you.`,
          'A business can also remove access to its WhatsApp Business account at any time from its business settings in Meta.',
          'You can also ask to access or correct your data, or object to its use, as recognized by Ecuador’s Organic Law on Personal Data Protection.',
        ],
      },
      {
        id: 'changes',
        title: 'Changes',
        paragraphs: ['If this policy changes, I will publish the new version here with its date.'],
      },
    ],
  },
};
