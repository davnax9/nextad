import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Desarrollo de software",
    description:
      "Creamos soluciones a la medida que se adaptan a las necesidades reales de tu negocio.",
    icon: "💻",
  },
  {
    title: "Páginas web y apps",
    description:
      "Diseñamos experiencias web modernas, rápidas, profesionales y fáciles de utilizar.",
    icon: "🌐",
  },
  {
    title: "Automatización",
    description:
      "Optimizamos tareas repetitivas para que puedas ahorrar tiempo y mejorar tus procesos.",
    icon: "⚙️",
  },
  {
    title: "Digitalización",
    description:
      "Transformamos procesos realizados manualmente en soluciones digitales más eficientes.",
    icon: "🚀",
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* NAVBAR */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-10 w-10">
              <Image src="/logo.jpeg" alt="NextAD Solutions" fill className="object-contain" priority/>
            </div>

            <div>
              <p className="text-lg font-bold tracking-tight">NextAD <span className="text-cyan-400"> Solutions</span></p>
              <p className="text-[10px] uppercase tracking-[0.25em] text-slate-400">Tecnología para crecer</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link href="#inicio" className="text-sm text-slate-300 transition hover:text-cyan-400">Inicio</Link>
            <Link href="#servicios" className="text-sm text-slate-300 transition hover:text-cyan-400">Servicios</Link>
            <Link
              href="#nosotros"
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              Nosotros
            </Link>

            <Link
              href="#contacto"
              className="rounded-full bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Contacto
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section
        id="inicio"
        className="relative overflow-hidden pt-32"
      >
        {/* Background effects */}
        <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute right-0 top-40 -z-10 h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
          {/* Text */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />

              <span className="text-sm font-medium text-cyan-300">
                Transformación digital para tu negocio
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              Impulsamos tu negocio
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                con tecnología.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
              En NextAD Solutions desarrollamos soluciones digitales que
              ayudan a las empresas a optimizar sus procesos, ahorrar tiempo
              y trabajar de una manera más inteligente.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#contacto"
                className="rounded-xl bg-cyan-500 px-7 py-3.5 text-center font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:bg-cyan-400"
              >
                Hablemos de tu proyecto
              </Link>

              <Link
                href="#servicios"
                className="rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 text-center font-semibold text-white transition hover:bg-white/10"
              >
                Conoce nuestros servicios
              </Link>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-cyan-500/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl backdrop-blur">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    Transformación digital
                  </p>

                  <p className="mt-1 text-2xl font-bold">
                    Lleva tu negocio
                    <span className="text-cyan-400"> al siguiente nivel.</span>
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl">
                  ⚡
                </div>
              </div>

              {/* Fake dashboard */}
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">
                      Procesos optimizados
                    </span>

                    <span className="text-sm font-semibold text-cyan-400">
                      +87%
                    </span>
                  </div>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[87%] rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                    <p className="text-sm text-slate-400">
                      Tiempo ahorrado
                    </p>

                    <p className="mt-2 text-3xl font-bold">
                      60<span className="text-cyan-400">%</span>
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                    <p className="text-sm text-slate-400">
                      Productividad
                    </p>

                    <p className="mt-2 text-3xl font-bold">
                      2.4<span className="text-cyan-400">x</span>
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-cyan-400/10 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10">
                      🚀
                    </div>

                    <div>
                      <p className="font-semibold">
                        Tu negocio puede crecer más
                      </p>

                      <p className="mt-1 text-sm text-slate-400">
                        Nosotros te ayudamos a lograrlo.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicios" className="border-t border-white/5 bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Lo que hacemos
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight">
              Tecnología que trabaja
              <span className="text-cyan-400"> para ti.</span>
            </h2>

            <p className="mt-5 text-slate-400">
              Creamos soluciones pensadas para resolver problemas reales y
              hacer que tu negocio sea más eficiente.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.05]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl transition group-hover:bg-cyan-400/20">
                  {service.icon}
                </div>

                <h3 className="mt-6 text-lg font-semibold">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="nosotros">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
                ¿Qué buscamos?
              </p>

              <h2 className="mt-4 text-4xl font-bold leading-tight">
                Ayudarte a dejar atrás los procesos que
                <span className="text-cyan-400">
                  {" "}
                  frenan tu negocio.
                </span>
              </h2>

              <p className="mt-6 leading-8 text-slate-400">
                Sabemos que muchas empresas todavía dependen de libretas,
                hojas de Excel, procesos manuales o sistemas que ya no se
                adaptan a sus necesidades.
              </p>

              <p className="mt-4 leading-8 text-slate-400">
                Nosotros transformamos esas necesidades en herramientas
                digitales simples, prácticas y diseñadas específicamente
                para cada negocio.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-3xl font-bold text-cyan-400">01</p>
                  <p className="mt-2 text-sm text-slate-400">
                    Analizamos tu proceso
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-cyan-400">02</p>
                  <p className="mt-2 text-sm text-slate-400">
                    Diseñamos la solución
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-cyan-400">03</p>
                  <p className="mt-2 text-sm text-slate-400">
                    Desarrollamos
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-cyan-400">04</p>
                  <p className="mt-2 text-sm text-slate-400">
                    Mejoramos contigo
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-cyan-500/10 blur-3xl" />

              <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-blue-500/5 p-10">
                <div className="text-6xl">💡</div>

                <h3 className="mt-8 text-2xl font-bold">
                  No necesitas una solución complicada.
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  Necesitas una herramienta que realmente resuelva el
                  problema que tienes hoy.
                </p>

                <div className="mt-8 h-px bg-gradient-to-r from-cyan-400/50 to-transparent" />

                <p className="mt-6 text-lg font-medium">
                  Tecnología sencilla.
                  <span className="text-cyan-400">
                    {" "}
                    Resultados reales.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contacto" className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 px-6 py-16 text-center sm:px-12">
            <div className="absolute left-1/2 top-0 h-40 w-96 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
                ¿Tienes un proyecto?
              </p>

              <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-bold">
                Cuéntanos qué necesitas y encontremos juntos una solución.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-slate-400">
                Desde automatizar un proceso hasta desarrollar una aplicación
                completa para tu negocio.
              </p>

              <Link
                href="mailto:contacto@nextadsolutions.com"
                className="mt-8 inline-flex rounded-xl bg-cyan-500 px-7 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Contactarnos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} NextAD Solutions. Todos los derechos
            reservados.
          </p>

          <p>
            Tecnología para hacer crecer tu negocio.
          </p>
        </div>
      </footer>
    </main>
  );
}
