type MinimalTemplateProps = {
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

export default function MinimalTemplate({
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
}: MinimalTemplateProps) {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-12 text-black">

      <div className="flex flex-col items-center">

        {foto ? (
          <img
            src={foto}
            alt="Foto"
            className="w-32 h-32 rounded-full object-cover"
          />
        ) : (
          <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center">
            FOTO
          </div>
        )}

        <h1 className="text-5xl font-light mt-6 tracking-wide">
          {nombre || "Tu Nombre"}
        </h1>

        <p className="uppercase tracking-[6px] text-gray-500 mt-3">
          {profesion || "Profesión"}
        </p>

      </div>

      <hr className="my-10"/>

      <div className="space-y-10">

        <section>
          <h2 className="uppercase tracking-[4px] text-gray-500 text-sm mb-3">
            Perfil
          </h2>

          <p>{perfil || "-"}</p>
        </section>

        <section>
          <h2 className="uppercase tracking-[4px] text-gray-500 text-sm mb-3">
            Experiencia
          </h2>

          <p className="whitespace-pre-wrap">
            {experiencia || "-"}
          </p>
        </section>

        <section>
          <h2 className="uppercase tracking-[4px] text-gray-500 text-sm mb-3">
            Educación
          </h2>

          <p className="whitespace-pre-wrap">
            {educacion || "-"}
          </p>
        </section>

        <section>
          <h2 className="uppercase tracking-[4px] text-gray-500 text-sm mb-3">
            Habilidades
          </h2>

          <p>{habilidades || "-"}</p>
        </section>

        <section>
          <h2 className="uppercase tracking-[4px] text-gray-500 text-sm mb-3">
            Idiomas
          </h2>

          <p>{idiomas || "-"}</p>
        </section>

        <section>
          <h2 className="uppercase tracking-[4px] text-gray-500 text-sm mb-3">
            Certificaciones
          </h2>

          <p>{certificaciones || "-"}</p>
        </section>

        <section>
          <h2 className="uppercase tracking-[4px] text-gray-500 text-sm mb-3">
            Proyectos
          </h2>

          <p>{proyectos || "-"}</p>
        </section>

      </div>

      <hr className="my-10"/>

      <div className="text-sm text-gray-500 grid md:grid-cols-2 gap-3">

        <p>{correo}</p>

        <p>{telefono}</p>

        <p>{ciudad}</p>

        <p>{linkedin}</p>

      </div>

    </div>
  );
}