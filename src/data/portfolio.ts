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
  category: "frontend" | "fullstack" | "tools"
  stack: string[]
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
    id: "edu-mentor",
    title: { es: "EduMentor AI", en: "EduMentor AI" },
    summary: {
      es: "Aulas virtuales con asistencia, evaluaciones y seguimiento del aprendizaje.",
      en: "Virtual classrooms with attendance, assessments and progress tracking.",
    },
    description: {
      es: "EduMentor AI reúne el trabajo de docentes y estudiantes en una misma aula. El docente puede pasar lista, revisar preguntas sugeridas por IA y consultar las notas del grupo. En la demo, cambia a Estudiante para responder el cuestionario de Ciencias y vuelve a Docente para ver el resultado en Calificaciones.",
      en: "EduMentor AI brings teachers and students into the same classroom. Teachers can take attendance, review AI suggestions and track grades. In the Spanish-language demo, switch to Estudiante to take the science quiz, then return to Docente and open Calificaciones to see the result.",
    },
    category: "fullstack",
    stack: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "Tailwind CSS",
    ],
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
      es: "HOME permite elegir sede, combinar servicios y solicitar una cita con un barbero. En el mostrador, el equipo puede consultar el historial del cliente, registrar el cobro y emitir un comprobante. El cliente ve sus próximas citas, sus visitas y los cupones que ha ganado.",
      en: "HOME lets customers choose a branch, combine services and request a time with a barber. The front desk can look up customer history, record a payment and issue a receipt. Customers can see upcoming appointments, past visits and earned coupons.",
    },
    category: "fullstack",
    stack: [
      "React",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Hono",
      "Tailwind CSS",
      "Cloudflare Workers",
    ],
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
      es: "Force Gym reúne en un solo lugar el trabajo de recepción y el seguimiento de los entrenamientos. El personal verifica el acceso por código, consulta pagos y renueva planes individuales, de pareja o grupales. Cada entrenador puede asignar rutinas a sus miembros.",
      en: "Force Gym brings front desk operations and training together. Staff can check members in by code, review payments and renew individual, couple or group plans. Trainers can assign workouts to their members.",
    },
    category: "fullstack",
    stack: [
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Hono",
      "Tailwind CSS",
      "Cloudflare Workers",
    ],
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
    es: "Desarrollo aplicaciones web desde la interfaz hasta la base de datos. En Force Gym conecté el control de acceso de un gimnasio con los pagos y las membresías.",
    en: "I build web applications from the interface to the database. In Force Gym, I connected gym check-ins with payments and memberships.",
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
