type ModernTemplateProps = {
  foto: string;
  nombre: string;
  profesion: string;
  correo: string;
  telefono: string;
  ciudad: string;
  linkedin: string;
  perfil: string;
  experiencia: string;
  educacion: string;
  habilidades: string;
  idiomas: string;
  certificaciones: string;
  proyectos: string;
};

export default function ModernTemplate({
  foto,
  nombre,
  profesion,
  correo,
  telefono,
  ciudad,
  linkedin,
  perfil,
  experiencia,
  educacion,
  habilidades,
  idiomas,
  certificaciones,
  proyectos,
}: ModernTemplateProps) {
  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">

      <div className="grid md:grid-cols-[260px_1fr]">

        <aside className="bg-slate-800 text-white p-8">

          <div className="flex flex-col items-center">

            {foto ? (
              <img
                src={foto}
                alt="Foto"
                className="w-36 h-36 rounded-full object-cover border-4 border-white"
              />
            ) : (
              <div className="w-36 h-36 rounded-full bg-white text-slate-800 flex items-center justify-center font-bold">
                FOTO
              </div>
            )}

            <h1 className="text-2xl font-bold mt-6 text-center">
              {nombre || "Tu Nombre"}
            </h1>

            <p className="text-slate-300 text-center mt-2">
              {profesion || "Profesión"}
            </p>

          </div>

          <div className="mt-10 space-y-6">

            <div>
              <h3 className="font-bold border-b border-slate-500 pb-2">
                Contacto
              </h3>

              <p className="mt-3 text-sm">{correo || "-"}</p>
              <p className="text-sm">{telefono || "-"}</p>
              <p className="text-sm">{ciudad || "-"}</p>
              <p className="text-sm">{linkedin || "-"}</p>
            </div>

            <div>
              <h3 className="font-bold border-b border-slate-500 pb-2">
                Habilidades
              </h3>

              <p className="mt-3 whitespace-pre-wrap">
                {habilidades || "-"}
              </p>
            </div>

            <div>
              <h3 className="font-bold border-b border-slate-500 pb-2">
                Idiomas
              </h3>

              <p className="mt-3 whitespace-pre-wrap">
                {idiomas || "-"}
              </p>
            </div>

          </div>

        </aside>

        <main className="p-10 space-y-8 text-black">

          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-3">
              Perfil Profesional
            </h2>

            <p>{perfil || "Describe tu perfil profesional."}</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-3">
              Experiencia
            </h2>

            <p className="whitespace-pre-wrap">
              {experiencia || "-"}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-3">
              Educación
            </h2>

            <p className="whitespace-pre-wrap">
              {educacion || "-"}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-3">
              Certificaciones
            </h2>

            <p className="whitespace-pre-wrap">
              {certificaciones || "-"}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-3">
              Proyectos
            </h2>

            <p className="whitespace-pre-wrap">
              {proyectos || "-"}
            </p>
          </section>

        </main>

      </div>

    </div>
  );
}