import fs from "node:fs"
import path from "node:path"
// The output is public. Only use the three files containing synthetic demo users.
// node scripts/export-demo-accounts.mjs <demo-accounts-gym.txt> <demo-accounts.txt> <cuentas-demo.md>
const [gymFile, homeFile, eduFile] = process.argv.slice(2)
if (!gymFile || !homeFile || !eduFile)
  throw Error(
    "Indica los archivos demo de Force Gym, HOME y EduMentor, en ese orden."
  )
function read(file) {
  return fs
    .readFileSync(file, "utf8")
    .replace(/^\uFEFF/, "")
    .replaceAll("\r", "")
}
const gym = read(gymFile),
  home = read(homeFile),
  edu = read(eduFile)
const homeGuide = read(
  path.join(path.dirname(homeFile), "docs/clientes-demo.md")
)
const rows = (s) =>
  s
    .split("\n")
    .filter((line) => line.startsWith("|") && line.includes("@"))
    .map((line) =>
      line
        .split("|")
        .slice(1, -1)
        .map((v) => v.trim().replaceAll("`", ""))
    )
const shared = (line) => line?.match(/`([^`]+)`/)?.[1]
const barberPassword = shared(
  homeGuide.split("\n").find((line) => /contraseña compartida/i.test(line))
)
const eduPassword = shared(
  edu.split("\n").find((line) => /contraseña compartida/i.test(line))
)
const homeRows = Array.from(
  new Map(
    rows(home).map(([email, role]) => {
      if (!homeGuide.includes(email))
        throw Error("Cliente de HOME fuera del conjunto de pruebas")
      return [email, { role, email, password: barberPassword }]
    })
  ).values()
)
const gymRows = gym
  .split(/\n(?=ADMINISTRADOR|EMPLEADO|GUARDA|ENTRENADOR|MIEMBRO)/)
  .slice(1)
  .map((block) => {
    const [role] = block.split("\n")
    return {
      role: role
        .trim()
        .replace(/^[A-Z]+/, (s) => s[0] + s.slice(1).toLowerCase()),
      email: block.match(/^Correo:\s*(\S+)/m)?.[1],
      password: block.match(/^Contraseña:[ \t]*(\S+)/m)?.[1],
      code: block.match(/^Código de entrada: (\d{6})/m)?.[1],
    }
  })
const schools = edu.split(/^## /m).slice(1)
const eduRows = schools.flatMap((section) =>
  rows(section).map(([role, , email]) => ({
    role,
    email,
    password: eduPassword,
    group: section.split("\n")[0].trim(),
  }))
)
const data = {
  "edu-mentor": eduRows,
  "barber-shop": homeRows,
  "force-gym": gymRows,
}
for (const [id, accounts] of Object.entries(data)) {
  const domains =
    id === "edu-mentor"
      ? /^[\w.+-]+@edumentor\.example\.test$/i
      : /^[\w.+-]+@example\.com$/i
  const valid = accounts.every(
    ({ role, email, password }) =>
      role && domains.test(email) && password && password.length >= 6
  )
  console.log(
    id,
    accounts.length,
    "correos válidos",
    accounts.filter((a) => domains.test(a.email)).length,
    "contraseñas",
    accounts.filter((a) => a.password).length
  )
  if (
    !valid ||
    accounts.length !==
      { "edu-mentor": 28, "barber-shop": 6, "force-gym": 10 }[id] ||
    new Set(accounts.map((a) => a.email)).size !== accounts.length
  )
    throw Error("Revisar " + id)
}
if (gymRows.filter((row) => row.code).length !== 6)
  throw Error("Códigos de acceso incompletos")
const dir = "public/demo-credentials"
fs.mkdirSync(dir, { recursive: true })
for (const [id, accounts] of Object.entries(data))
  fs.writeFileSync(
    path.join(dir, id + ".json"),
    JSON.stringify(accounts) + "\n",
    { mode: 0o600 }
  )
