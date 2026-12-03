import { github } from "./site";

export const publicWork = [
  {
    id: "zentrapi",
    name: "Zentrapi",
    source: github + "/Zentrapi",
    evidence:
      github +
      "/Zentrapi/blob/355be2b8ace31bf699c85484bd86de8ed59b488b/backend/tests/test_billing.py",
    area: { es: "Licencias por organización", en: "Multi-tenant licensing" },
    decision: {
      es: "¿Qué ocurre si Stripe entrega el mismo evento dos veces?",
      en: "What happens if Stripe delivers the same event twice?",
    },
    answer: {
      es: "La API identifica el evento ya procesado. La prueba comprueba que la segunda entrega conserva el estado de la suscripción. Emitir una licencia es una operación independiente.",
      en: "The API recognizes an event it has already processed. The test checks that a second delivery preserves the subscription state. Issuing a license is a separate operation.",
    },
    proofLabel: {
      es: "Ver prueba de facturación",
      en: "Inspect the billing test",
    },
  },
  {
    id: "recon",
    name: "Recon ASM",
    source:
      github +
      "/recon-asm/blob/29b3b5f4e4d05bf69ff55fc8e05cf0b25cea9212/src/recon_asm/db.py#L376-L429",
    evidence:
      github +
      "/recon-asm/blob/29b3b5f4e4d05bf69ff55fc8e05cf0b25cea9212/tests/test_job_leases.py#L38-L57",
    area: { es: "Inventario de activos", en: "Asset inventory" },
    decision: {
      es: "¿Qué ocurre si un proceso termina después de perder su tarea?",
      en: "What happens if a worker finishes after losing its job lease?",
    },
    answer: {
      es: "La operación de cierre comprueba el propietario y el intento vigente en PostgreSQL. Un proceso atrasado no puede sobrescribir el resultado de quien recibió la tarea.",
      en: "Completion checks the owner and current attempt in PostgreSQL. A late worker cannot overwrite the result of the worker that took over.",
    },
    proofLabel: {
      es: "Ver prueba de concurrencia",
      en: "Inspect the concurrency test",
    },
  },
] as const;

export type PublicWork = (typeof publicWork)[number];
