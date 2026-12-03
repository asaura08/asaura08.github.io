export type Lang = "es" | "en";
export const projectCatalog = [
  {
    id: "hosting",
    areas: [0, 1],
    stack: "Python · Frappe Press · Agent · Docker · Nginx",
    status: ["Operado en producción", "Previously in production"],
  },
  {
    id: "galera",
    areas: [1],
    stack: "MariaDB Galera · MaxScale · Kubernetes · Longhorn",
    status: ["Implementado y probado", "Implemented and tested"],
  },
  {
    id: "open-source",
    areas: [4],
    stack: "Python · JavaScript · Git",
    status: ["Contribuciones fusionadas", "Merged contributions"],
  },
  {
    id: "gitops",
    areas: [1, 3],
    stack: "K3s · Rancher · Argo CD · Kargo · Helm · Grafana",
    status: ["Infraestructura operada", "Previously operated infrastructure"],
  },
  {
    id: "clinics",
    areas: [0, 2],
    stack: "Frappe · MariaDB · REST · RBAC",
    status: [
      "Producto desarrollado, sin comercializar",
      "Developed, pre-commercial product",
    ],
  },
  {
    id: "disclosure",
    areas: [2],
    stack: "Product Security · INCIBE-CERT",
    status: ["Reportado y escalado", "Reported and escalated"],
  },
  {
    id: "zentrapi",
    areas: [0, 2],
    stack: "FastAPI · PostgreSQL · Vue · TypeScript · Redis · Stripe",
    status: ["Edición pública de referencia", "Public reference edition"],
  },
  {
    id: "recon",
    areas: [0, 2],
    stack: "FastAPI · React · PostgreSQL",
    status: ["Herramienta propia", "Personal engineering project"],
  },
  {
    id: "marketplace",
    areas: [0],
    stack: "B2B · SaaS",
    status: ["Participación en desarrollo", "Development contribution"],
  },
  {
    id: "invoices",
    areas: [3],
    stack: "Stalwart · IMAP · Invoice Ninja",
    status: ["Flujo implementado", "Implemented workflow"],
  },
  {
    id: "crm",
    areas: [3],
    stack: "n8n · Frappe CRM",
    status: ["Integración interna", "Internal integration"],
  },
  {
    id: "mail",
    areas: [1],
    stack: "Stalwart · Frappe Mail",
    status: ["Servicio operado", "Previously operated service"],
  },
  {
    id: "elk",
    areas: [2, 1],
    stack: "Elastic Stack · Suricata",
    status: ["Laboratorio reproducible", "Reproducible lab"],
  },
  {
    id: "dns",
    areas: [2],
    stack: "Python · DNS",
    status: ["Herramienta pública", "Public utility"],
  },
  {
    id: "vision",
    areas: [3],
    stack: "Computer Vision · NVIDIA Tesla P4",
    status: ["Experimento local", "Local experiment"],
  },
  {
    id: "xss",
    areas: [2],
    stack: "PHP · Web Security",
    status: ["Laboratorio didáctico", "Teaching lab"],
  },
  {
    id: "patas",
    areas: [0],
    stack: "Nuxt · PostgreSQL · SSE",
    status: ["En desarrollo", "In development"],
  },
];
export const navigation = {
  es: ["Inicio", "Proyectos", "Open Source", "Sobre mí", "Contacto"],
  en: ["Home", "Projects", "Open Source", "About", "Contact"],
};
export const sections = ["home", "projects", "open-source", "about", "contact"];
export const areas = [
  "Backend / SaaS",
  "Platform / DevOps",
  "Security",
  "Automation",
  "Open Source",
];
export const github = "https://github.com/asaura08";
export const linkedin = "https://www.linkedin.com/in/alfonso-s-0585b2176";
export const htbLabs = "https://app.hackthebox.com/public/users/297526";
export const cwesCertificate =
  "https://profile.hackthebox.com/profile/019dba2b-0e3c-7166-a99d-f867d0e219a4/certificate/HTBCERT-AAFE49B023";
export const prs = [
  [
    "press",
    2693,
    "Compatibilidad de imports",
    "Import compatibility",
    "Corregí la importación de _check_multicommand.",
    "Fixed the import of _check_multicommand.",
  ],
  [
    "press",
    2613,
    "Registro de deadlocks",
    "Deadlock logging",
    "Corregí una referencia incorrecta a private_ip.",
    "Corrected an invalid private_ip reference.",
  ],
  [
    "agent",
    198,
    "Inicialización del proxy",
    "Proxy initialization",
    "Corregí el acceso a _config_file_lock durante la inicialización.",
    "Fixed access to _config_file_lock during initialization.",
  ],
  [
    "builder",
    507,
    "Sincronización de archivos",
    "File synchronization",
    "Sincronicé los archivos al renombrar o eliminar páginas y scripts.",
    "Kept source files in sync when pages or scripts are renamed or deleted.",
  ],
  [
    "frappe",
    36938,
    "Actualización de la API de resaltado",
    "Highlighting API update",
    "Sustituí la llamada obsoleta a initHighlighting.",
    "Replaced the deprecated initHighlighting call.",
  ],
  [
    "mail",
    340,
    "Configuración de Redis",
    "Redis configuration",
    "Corregí el host de Redis en el script de inicialización.",
    "Corrected the Redis host in the initialization script.",
  ],
  [
    "helpdesk",
    2842,
    "Sincronización de correo",
    "Email synchronization",
    "Corregí el campo usado para recuperar mensajes entrantes.",
    "Corrected the field used to retrieve incoming messages.",
  ],
] as const;
export function segment(id: string, l: Lang) {
  const pages: Record<string, string> = {
    home: "",
    projects: l === "es" ? "proyectos" : "projects",
    about: l === "es" ? "sobre-mi" : "about",
    contact: l === "es" ? "contacto" : "contact",
    "open-source": "open-source",
  };
  return pages[id] ?? pages.projects + "/" + id;
}
export const pages = [
  ...new Set([
    ...sections.filter((id) => id !== "contact"),
    ...projectCatalog.map((p) => p.id),
  ]),
];
