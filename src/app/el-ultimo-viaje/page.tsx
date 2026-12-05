import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "El último viaje | XOLOLEGEND",
  description: "Una reflexión cultural sobre el xoloitzcuintle, el Mictlán y la memoria compartida, sin sacrificio animal."
};

const principles = [
  ["La vida es primero", "Ningún animal debe morir ni ver comprometido su bienestar por un propósito ritual. La propuesta parte de una vida plenamente vivida."],
  ["Un vínculo verdadero", "El sentido del acompañamiento nace de la convivencia y el cuidado, no de poseer un ejemplar ni de su valor económico."],
  ["Memoria y consentimiento", "Preservar los restos, una imagen o una representación simbólica es una decisión libre. Toda disposición futura requiere la voluntad de la persona y el respeto a quienes sobreviven."],
  ["Respeto y responsabilidad", "La conservación física y cualquier sepultura conjunta dependen de evaluación profesional, requisitos sanitarios, normas funerarias y autorización del recinto correspondiente."]
];

export default function ElUltimoViajePage() {
  return (
    <article className="mx-auto max-w-4xl space-y-10">
      <Link href="/" className="text-sm text-jade hover:underline">Volver a XOLOLEGEND</Link>
      <header className="relative overflow-hidden rounded-3xl border border-white/10 bg-obsidian-900/60 px-6 py-14 shadow-glow md:px-12 md:py-20">
        <div aria-hidden="true" className="absolute inset-0 bg-hero-glow opacity-80" />
        <div className="relative space-y-5">
          <p className="text-xs uppercase tracking-[0.4em] text-jade">Memoria · Tradición · Vida</p>
          <h1 className="text-4xl font-semibold text-white md:text-6xl">El último viaje</h1>
          <p className="text-xl text-white/80 md:text-2xl">El guardián eterno del Mictlán</p>
          <p className="max-w-2xl text-white/70">Dos vidas. Un vínculo. Un último viaje juntos.</p>
          <p className="text-sm text-white/60">Una propuesta cultural contemporánea de XOLOLEGEND.</p>
        </div>
      </header>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">El origen de la leyenda</h2>
        <p className="leading-relaxed text-white/80">En ciertas tradiciones funerarias mesoamericanas, el perro acompañaba a los difuntos en su tránsito al mundo de los muertos. En la cosmovisión nahua, se le asociaba con el cruce del río hacia el Mictlán. La arqueología y las fuentes históricas documentan prácticas diversas, entre ellas entierros de perros y representaciones en figurillas.</p>
        <p className="leading-relaxed text-white/80">Estas tradiciones no fueron uniformes. Su significado espiritual nos invita a reflexionar sobre una relación que se construye a lo largo de la vida.</p>
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Una reinterpretación sin sacrificio</h2>
        <p className="leading-relaxed text-white/80">¿Y si el xoloitzcuintle pudiera seguir acompañando simbólicamente a la persona con quien compartió su vida, incluso después de su propia muerte?</p>
        <p className="leading-relaxed text-white/80">Imaginamos una práctica voluntaria en la que, tras el fallecimiento del animal y sin provocar su muerte por motivos rituales, sus restos pudieran conservarse mediante técnicas profesionales de preservación, incluida la taxidermia cuando fuera adecuada. Su compañero humano podría expresar en vida el deseo de que ambos descansen juntos algún día, únicamente cuando sea legal y materialmente viable.</p>
        <p className="leading-relaxed text-white/80">También podrían acompañarlo una figura de barro, una urna, una huella o un objeto conmemorativo. El valor del vínculo no depende de conservar un cuerpo. Enterrar o cremar a un compañero son igualmente formas legítimas de honrar su memoria.</p>
        <p className="leading-relaxed text-white/80">No proponemos reconstruir un rito prehispánico exacto ni afirmar que esta forma de preservación se practicara entonces: es una reflexión actual inspirada en su significado cultural.</p>
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Principios</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {principles.map(([title, description]) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-obsidian-900/60 p-5">
              <h3 className="font-semibold text-jade">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{description}</p>
            </div>
          ))}
        </div>
      </section>
      <blockquote className="rounded-3xl border border-jade/40 bg-jade/10 p-6 text-xl leading-relaxed text-white md:p-10 md:text-2xl">
        Que ningún xolo tenga que morir para acompañar a un ser humano en su viaje al Mictlán, sino que pueda hacerlo después de haber vivido plenamente a su lado.
      </blockquote>
      <section className="space-y-3 border-t border-white/10 pt-6">
        <h2 className="text-xl font-semibold text-white">Fuentes para explorar</h2>
        <ul className="space-y-3 text-sm text-jade">
          <li><a className="underline" href="https://www.inah.gob.mx/foto-del-dia/xoloitzcuintle-companero-en-el-viaje-al-mictlan">INAH — Xoloitzcuintle: compañero en el viaje al Mictlán</a></li>
          <li><a className="underline" href="https://www.inah.gob.mx/index.php/foto-del-dia/ritos-y-costumbres-funerarias-en-mesoamerica">INAH — Ritos y costumbres funerarias en Mesoamérica</a></li>
          <li><a className="underline" href="https://unamglobal.unam.mx/global_revista/la-antigua-leyenda-del-xoloitzcuintle/">UNAM Global — La antigua leyenda del xoloitzcuintle</a></li>
        </ul>
        <p className="text-sm leading-relaxed text-white/60">Esta página es un ensayo cultural, no una oferta de taxidermia, embalsamamiento ni servicios funerarios. XOLOLEGEND no recibe restos ni realiza trámites de sepultura. No existe un programa operativo de preservación asociado a esta propuesta.</p>
      </section>
    </article>
  );
}
