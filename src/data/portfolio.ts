/** Edit both language values to keep the portfolio complete in Spanish and English. */
export type Localized = { es: string; en: string }
export type WebpPath = `${string}.webp`

export type ProjectMedia =
  | { type: "image"; src: WebpPath; alt: Localized }
  | { type: "video"; src: string; poster?: WebpPath; alt: Localized }

export type Project = {
  id: string
  title: Localized
  summary: Localized
  description: Localized
  features: { title: Localized; detail: Localized }[]
  category: "frontend" | "fullstack" | "tools"
  stack: [frontend: string, backend: string, database: string]
  year: string
  featured: boolean
  demo: boolean
  interactiveUrl?: string
  image?: WebpPath
  video?: string
  gallery?: ProjectMedia[]
  liveUrl?: string
  repoUrl?: string
  challenge: Localized
  solution: Localized
  learnings: Localized
}

// Keep IDs stable because shared links use /project/:id.
export const projects: Project[] = [
  {
    id: "tico-app",
    title: { es: "TicoApp", en: "TicoApp" },
    summary: {
      es: "Directorio de comercios de Costa Rica con pedidos, citas y chat directo con cada local.",
      en: "A Costa Rican business directory with pickup orders, appointments and direct messaging.",
    },
    description: {
      es: "En TicoApp, una persona puede buscar un producto por su nombre y descubrir qué negocios de la zona lo ofrecen. Al entrar en un local, encuentra su catálogo, los horarios y las formas de contactar al equipo. Cada comercio gestiona su propia oferta y atiende los pedidos desde su panel.",
      en: "TicoApp lets people search for a product by name and find nearby businesses that carry it. Each storefront has its own catalog, hours and contact options. Merchants manage their offerings and handle orders from their dashboard.",
    },
    features: [
      {
        title: { es: "Búsqueda local", en: "Local search" },
        detail: {
          es: "El directorio combina provincia, categoría, etiquetas y texto del catálogo. Al buscar «croissant» aparecen los locales que lo ofrecen, aunque la palabra no figure en su nombre.",
          en: "The directory combines province, category, tags and catalog text. Searching for “croissant” surfaces shops that sell it even when the word is missing from their name.",
        },
      },
      {
        title: { es: "Pedidos y citas", en: "Orders and appointments" },
        detail: {
          es: "El cliente arma un pedido para retirar o solicita una cita. El comercio confirma la solicitud, actualiza el estado y verifica un código de cuatro dígitos al entregar el pedido.",
          en: "Customers place a pickup order or request an appointment. Merchants confirm requests, update progress and verify a four-digit code at pickup.",
        },
      },
      {
        title: { es: "Mensajes y asistencia", en: "Messaging and assistance" },
        detail: {
          es: "El cliente conversa directamente con el negocio o prepara una consulta por WhatsApp. El asistente busca en los catálogos publicados y permite pasar una duda al equipo de soporte.",
          en: "Customers can message a shop directly or draft a WhatsApp inquiry. The assistant searches published catalogs and lets customers pass questions to support staff.",
        },
      },
      {
        title: { es: "Gestión del comercio", en: "Business management" },
        detail: {
          es: "El propietario edita la ficha, administra productos y servicios, asigna permisos al equipo y consulta el historial de ventas y las proyecciones de demanda.",
          en: "Owners edit their listing, manage products and services, assign team permissions and review sales history and demand forecasts.",
        },
      },
    ],
    category: "fullstack",
    stack: ["React", "Hono", "Supabase"],
    year: "2026",
    featured: true,
    demo: false,
    image: "/projects/tico-app/cover.webp",
    interactiveUrl: "/projects/tico-app/index.html",
    liveUrl: "https://tico-app.eduardojzv.workers.dev/",
    challenge: {
      es: "Cuando alguien busca un café frío en San José, el nombre de la cafetería puede dar pocas pistas. ¿Cómo encontrar el local adecuado y dejar que su equipo decida qué productos, precios y servicios publicar?",
      en: "A café’s name rarely tells you whether it serves cold brew. How can someone find the right café in San José while each business decides which products, prices and services to publish?",
    },
    solution: {
      es: "La búsqueda consulta las categorías del directorio y las etiquetas de los artículos disponibles. Devuelve comercios y señala qué coincidió en cada uno. Al abrir una ficha, el carrito, la conversación y el pedido quedan vinculados a ese local.",
      en: "Search checks directory categories and tags on available items. It returns businesses and highlights the match in each one. Once a visitor opens a storefront, the cart, conversation and order belong to that shop.",
    },
    learnings: {
      es: "Una pulpería y una barbería necesitan pasos distintos para confirmar una solicitud. Separar el catálogo de los horarios permite reservar una cita sin obligar a todos los negocios a manejar una agenda.",
      en: "A grocery shop and a barbershop confirm requests differently. Keeping the catalog separate from scheduling lets customers book appointments while other stores handle pickup orders without maintaining a calendar.",
    },
  },
  {
    id: "edu-mentor",
    title: { es: "EduMentor AI", en: "EduMentor AI" },
    summary: {
      es: "Aulas virtuales con asistencia, evaluaciones y seguimiento del aprendizaje.",
      en: "Virtual classrooms with attendance, assessments and progress tracking.",
    },
    description: {
      es: "EduMentor AI permite a los centros educativos gestionar la matrícula y el trabajo en el aula. Cada estudiante tiene un expediente que reúne su historial académico.",
      en: "EduMentor AI helps schools manage enrollment and classroom activities. Each student has a record that brings together their academic history.",
    },
    features: [
      {
        title: { es: "Gestión académica", en: "School administration" },
        detail: {
          es: "Las instituciones organizan materias, grupos y períodos, asignan docentes y tramitan traslados entre secciones.",
          en: "Schools organize subjects, groups and terms, assign teachers and manage transfers between sections.",
        },
      },
      {
        title: { es: "Evaluaciones con IA", en: "AI-assisted assessments" },
        detail: {
          es: "La IA propone preguntas a partir del planeamiento de clase. El docente revisa las respuestas y las fuentes citadas antes de aprobar cada pregunta.",
          en: "AI drafts questions from lesson plans. Teachers review the answers and cited sources before approving each question.",
        },
      },
      {
        title: { es: "Aula virtual", en: "Virtual classroom" },
        detail: {
          es: "Los docentes publican tareas y cuestionarios. Los estudiantes entregan sus respuestas y consultan las notas y los comentarios del docente.",
          en: "Teachers publish assignments and quizzes. Students submit their answers and view grades and teacher feedback.",
        },
      },
      {
        title: { es: "Seguimiento del grupo", en: "Class progress" },
        detail: {
          es: "El docente pasa lista, supervisa exámenes en curso y consulta la distribución de notas para detectar dónde necesita apoyo el grupo.",
          en: "Teachers take attendance, monitor exams in progress and review grade distributions to see where the class needs support.",
        },
      },
    ],
    category: "fullstack",
    stack: ["React", "FastAPI", "PostgreSQL"],
    year: "2026",
    featured: true,
    demo: false,
    image: "/projects/edu-mentor/cover.webp",
    interactiveUrl: "/projects/edu-mentor/index.html",
    challenge: {
      es: "¿Cómo puede el docente comprobar que una pregunta generada con IA corresponde al contenido que enseñó antes de incluirla en una evaluación?",
      en: "How can teachers verify that an AI-generated question covers what they taught before including it in an assessment?",
    },
    solution: {
      es: "El generador usa el planeamiento del aula como fuente. Cada borrador permite revisar el enunciado, las opciones, la respuesta esperada y el fragmento citado antes de guardar la pregunta. La demo reproduce esa revisión con material de ejemplo.",
      en: "The generator draws on the classroom plan. Teachers can review the prompt, options, expected answer and cited passage before saving a question. The demo recreates that review with sample material.",
    },
    learnings: {
      es: "Separar el borrador de la pregunta aprobada permite corregir el contenido antes de publicarlo y conservar la versión que respondió cada estudiante.",
      en: "Keeping drafts separate from approved questions allows edits before publication while preserving the version each student answered.",
    },
  },
  {
    id: "barber-shop",
    title: {
      es: "HOME Barbería",
      en: "HOME Barbershop",
    },
    summary: {
      es: "Reservas, agenda y fidelización para una barbería con varias sedes.",
      en: "Bookings, staff schedules and loyalty rewards for a multi-location barbershop.",
    },
    description: {
      es: "HOME Barbería coordina las citas de varias sedes y ayuda a cada equipo a dar seguimiento a sus clientes entre visitas.",
      en: "HOME Barbershop manages appointments across locations and helps each team follow up with customers between visits.",
    },
    features: [
      {
        title: { es: "Reservas por WhatsApp", en: "WhatsApp bookings" },
        detail: {
          es: "El cliente elige sede, barbero y varios servicios para una misma cita. La agenda suma la duración de los servicios y muestra los horarios disponibles.",
          en: "Customers choose a location and a barber, then combine services in one appointment. The calendar adds up service times to show available slots.",
        },
      },
      {
        title: { es: "Agenda y cobros", en: "Scheduling and payments" },
        detail: {
          es: "El equipo confirma las solicitudes, registra las visitas y emite un comprobante de pago con los servicios realizados.",
          en: "Staff confirm requests, record visits and issue receipts listing the services provided.",
        },
      },
      {
        title: { es: "Seguimiento de clientes", en: "Customer follow-up" },
        detail: {
          es: "Cada sede reúne consultas, visitas y tareas en el CRM, incluso para personas sin cuenta. El personal revisa los mensajes de campaña antes de enviarlos por WhatsApp.",
          en: "Each location tracks inquiries, visits and tasks in the CRM, including for customers without accounts. Staff review campaign messages before sending them via WhatsApp.",
        },
      },
      {
        title: { es: "Fidelización", en: "Loyalty program" },
        detail: {
          es: "Los clientes registrados consultan sus próximas citas, el historial de visitas, los puntos acumulados y los cupones disponibles.",
          en: "Registered customers can see upcoming appointments, past visits, points and available coupons.",
        },
      },
    ],
    category: "fullstack",
    stack: ["React", "Hono", "Supabase"],
    year: "2026",
    featured: true,
    demo: false,
    image: "/projects/barber-shop/cover.webp",
    interactiveUrl: "/projects/barber-shop/index.html",
    liveUrl: "https://home-barbershop-web.pages.dev/",
    challenge: {
      es: "Un corte puede caber en un horario libre y dejar poco tiempo para perfilar la barba. Además, mientras el cliente elige los servicios, otra persona puede confirmar una cita con el mismo barbero.",
      en: "A free slot might fit a haircut but leave too little time for a beard trim. While the customer is choosing services, the same barber can receive another confirmed appointment.",
    },
    solution: {
      es: "La agenda suma los minutos de los servicios elegidos y cruza el horario de la sede con el turno del barbero. Al agregar o quitar un servicio, recalcula las horas disponibles y muestra a qué hora terminaría la visita. El equipo confirma la solicitud desde su agenda.",
      en: "The scheduler adds up service durations and checks them against both branch hours and the barber’s shift. Adding or removing a service updates the available times and the estimated end of the visit. Staff confirm the request from their schedule.",
    },
    learnings: {
      es: "Una solicitud y una cita confirmada tienen efectos distintos en la agenda. Al separar esos estados, el equipo puede responder consultas antes de ocupar un horario y acreditar los puntos cuando termina la visita.",
      en: "A request and a confirmed appointment affect the schedule differently. Tracking each state separately lets staff review requests before blocking time and award points once the visit is complete.",
    },
  },
  {
    id: "force-gym",
    title: {
      es: "Force Gym",
      en: "Force Gym",
    },
    summary: {
      es: "Control de acceso, membresías y pagos para gimnasios.",
      en: "Gym check-ins, memberships and payments.",
    },
    description: {
      es: "Force Gym conecta la recepción del gimnasio con el seguimiento de cada miembro, desde la inscripción y el control de entrada hasta las rutinas de entrenamiento.",
      en: "Force Gym connects front desk operations with each member’s training, from enrollment and check-in to workout routines.",
    },
    features: [
      {
        title: { es: "Control de entrada", en: "Check-in" },
        detail: {
          es: "Cada miembro usa un código de seis dígitos. El sistema verifica la vigencia de la membresía y bloquea el acceso si está vencida o congelada.",
          en: "Members enter a six-digit code. The system checks their membership and denies access if it has expired or is frozen.",
        },
      },
      {
        title: { es: "Membresías y pagos", en: "Memberships and payments" },
        detail: {
          es: "Recepción confirma pagos y renueva planes individuales, de pareja o grupales. Si hay membresías vigentes, el nuevo plan empieza para todos cuando vence la última.",
          en: "Staff confirm payments and renew individual, couple or group plans. Everyone on a shared plan starts together when the last active membership expires.",
        },
      },
      {
        title: { es: "Congelamientos", en: "Membership freezes" },
        detail: {
          es: "El personal puede pausar y reactivar una membresía. Los días de pausa se suman a la fecha de vencimiento de todos los integrantes del plan.",
          en: "Staff can freeze and reactivate a membership. The expiration date moves forward by the number of days frozen for everyone on the plan.",
        },
      },
      {
        title: {
          es: "Rutinas y seguimiento",
          en: "Training and member records",
        },
        detail: {
          es: "Los entrenadores asignan ejercicios con series y repeticiones. En la ficha de cada miembro, recepción consulta pagos, entradas y notas de seguimiento.",
          en: "Trainers assign exercises with sets and repetitions. Front desk staff can review payments, check-ins and follow-up notes on each member’s profile.",
        },
      },
    ],
    category: "fullstack",
    stack: ["React", "Hono", "Supabase"],
    year: "2026",
    featured: true,
    demo: false,
    image: "/projects/force-gym/check-in.webp",
    interactiveUrl: "/projects/force-gym/index.html",
    liveUrl: "https://force-gym.eduardojzv.workers.dev/",
    challenge: {
      es: "Dos personas quieren renovar juntas, pero sus planes vencen en fechas distintas. Si el nuevo plan empieza al cobrarlo, una de ellas pierde días que ya pagó.",
      en: "Two members want to renew together, but their plans expire on different dates. Starting the shared plan at checkout would cost one of them days they already paid for.",
    },
    solution: {
      es: "El sistema limita la selección al cupo del plan y muestra la fecha de inicio antes de confirmar el pago. La nueva membresía empieza para todos al vencer el último plan vigente. Hasta entonces, cada persona conserva el acceso que ya tenía.",
      en: "The system limits enrollment to the plan capacity and shows the start date before payment. The shared membership starts when the last current plan expires. Until then, each person keeps their existing access.",
    },
    learnings: {
      es: "Separar la fecha de pago de la fecha de activación permite renovar por adelantado. Esta distinción también ayuda a explicar en recepción por qué un pago registrado hoy puede dar acceso más adelante.",
      en: "Separating the payment date from the activation date makes early renewals possible. It also helps staff explain why a payment recorded today can grant access later.",
    },
  },
]

export const profile = {
  name: "Eduardo Josue Zamora Valverde",
  role: {
    es: "Desarrollador full stack",
    en: "Full-stack developer",
  } satisfies Localized,
  bio: {
    es: "Soy desarrollador web full stack. Trabajo con React y TypeScript para crear interfaces que se adaptan a distintas pantallas. También desarrollo APIs con NestJS y Python y diseño bases de datos relacionales.",
    en: "I’m a full-stack web developer. I use React and TypeScript to build interfaces that adapt to different screen sizes. I also develop APIs with NestJS and Python and design relational databases.",
  } satisfies Localized,
  location: "",
  email: "eduardojzv@gmail.com",
  github: "",
  linkedin:
    "https://www.linkedin.com/in/eduardo-josue-zamora-valverde-716b141b9/",
  avatar: "",
  cvUrl: "/cv.pdf",
  isPlaceholder: false,
}

export const technologyGroups = [
  {
    category: { es: "Frontend", en: "Frontend" },
    items: ["React", "Next.js", "HTML", "CSS", "JavaScript", "TypeScript"],
  },
  {
    category: { es: "Backend", en: "Backend" },
    items: ["NestJS", "Node.js", "Python"],
  },
  {
    category: { es: "Bases de datos", en: "Databases" },
    items: ["SQL Server", "MySQL", "PostgreSQL", "Supabase"],
  },
  {
    category: { es: "Infraestructura", en: "Infrastructure" },
    items: ["Docker"],
  },
] satisfies { category: Localized; items: string[] }[]

export type Credential = {
  id: string
  title: Localized
  issuer: Localized
  date: string
  type: "degree" | "certificate"
  demo?: boolean
  url?: string
  file?: string
}

// Use url for verification or file for a PDF in public/.
export const credentials: Credential[] = []
