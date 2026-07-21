type PreviewCVProps = {
  foto: string;
  nombre: string;
  profesion: string;
  correo: string;
  telefono: string;
  ciudad: string;
  linkedin: string;
  experiencia: string;
  educacion: string;
  habilidades: string;
};

export default function PreviewCV({
  foto,
  nombre,
  profesion,
  correo,
  telefono,
  ciudad,
  linkedin,
  experiencia,
  educacion,
  habilidades,
}: PreviewCVProps) {
  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border">

      {/* Encabezado */}

      <div className="bg-blue-700 text-white p-8">

        <div className="flex flex-col md:flex-row items-center gap-6">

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

            <p className="text-xl mt-2 opacity-90">
              {profesion || "Profesión"}
            </p>

          </div>

        </div>

      </div>

      {/* Contenido */}

      <div className="p-8 text-black space-y-8">

        <section>

          <h2 className="text-xl font-bold border-b-2 border-blue-600 pb-2 mb-4">
            Información de contacto
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

            <p><strong>Correo:</strong> {correo || "-"}</p>

            <p><strong>Teléfono:</strong> {telefono || "-"}</p>

            <p><strong>Ciudad:</strong> {ciudad || "-"}</p>

            <p><strong>LinkedIn:</strong> {linkedin || "-"}</p>

          </div>

        </section>

        <section>

          <h2 className="text-xl font-bold border-b-2 border-blue-600 pb-2 mb-4">
            Experiencia Profesional
          </h2>

          <p className="leading-7 whitespace-pre-wrap">
            {experiencia || "Describe aquí tu experiencia laboral."}
          </p>

        </section>

        <section>

          <h2 className="text-xl font-bold border-b-2 border-blue-600 pb-2 mb-4">
            Educación
          </h2>

          <p className="leading-7 whitespace-pre-wrap">
            {educacion || "Describe aquí tu formación académica."}
          </p>

        </section>

        <section>

          <h2 className="text-xl font-bold border-b-2 border-blue-600 pb-2 mb-4">
            Habilidades
          </h2>

          <p className="leading-7 whitespace-pre-wrap">
            {habilidades || "Agrega tus habilidades principales."}
          </p>

        </section>

      </div>

    </div>
  );
}