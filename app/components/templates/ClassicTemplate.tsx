type ClassicTemplateProps = {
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

export default function ClassicTemplate({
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
}: ClassicTemplateProps) {
  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border">

      <div className="bg-blue-700 text-white p-8">

        <div className="flex items-center gap-6">

          {foto ? (
            <img
              src={foto}
              alt="Foto"
              className="w-36 h-36 rounded-full object-cover border-4 border-white"
            />
          ) : (
            <div className="w-36 h-36 rounded-full bg-white text-blue-700 flex items-center justify-center font-bold">
              FOTO
            </div>
          )}

          <div>
            <h1 className="text-4xl font-bold">
              {nombre || "Tu Nombre"}
            </h1>

            <p className="text-xl mt-2">
              {profesion || "Profesión"}
            </p>
          </div>

        </div>

      </div>

      <div className="p-8 space-y-8 text-black">

        <section>
          <h2 className="font-bold text-xl border-b-2 border-blue-600 mb-3 pb-2">
            Perfil Profesional
          </h2>

          <p>{perfil || "Describe tu perfil profesional."}</p>
        </section>

        <section>
          <h2 className="font-bold text-xl border-b-2 border-blue-600 mb-3 pb-2">
            Contacto
          </h2>

          <p><strong>Correo:</strong> {correo}</p>
          <p><strong>Teléfono:</strong> {telefono}</p>
          <p><strong>Ciudad:</strong> {ciudad}</p>
          <p><strong>LinkedIn:</strong> {linkedin}</p>
        </section>

        <section>
          <h2 className="font-bold text-xl border-b-2 border-blue-600 mb-3 pb-2">
            Experiencia
          </h2>

          <p>{experiencia}</p>
        </section>

        <section>
          <h2 className="font-bold text-xl border-b-2 border-blue-600 mb-3 pb-2">
            Educación
          </h2>

          <p>{educacion}</p>
        </section>

        <section>
          <h2 className="font-bold text-xl border-b-2 border-blue-600 mb-3 pb-2">
            Habilidades
          </h2>

          <p>{habilidades}</p>
        </section>

        <section>
          <h2 className="font-bold text-xl border-b-2 border-blue-600 mb-3 pb-2">
            Idiomas
          </h2>

          <p>{idiomas}</p>
        </section>

        <section>
          <h2 className="font-bold text-xl border-b-2 border-blue-600 mb-3 pb-2">
            Certificaciones
          </h2>

          <p>{certificaciones}</p>
        </section>

        <section>
          <h2 className="font-bold text-xl border-b-2 border-blue-600 mb-3 pb-2">
            Proyectos
          </h2>

          <p>{proyectos}</p>
        </section>

      </div>

    </div>
  );
}