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
    <>
      <hr className="my-10" />

      <h2 className="text-3xl font-bold text-blue-600 mb-6">
        Vista previa del CV
      </h2>

      <div className="bg-gray-50 border rounded-xl p-8 text-black">

        <div className="flex flex-col items-center mb-8">

          {foto ? (
            <img
              src={foto}
              alt="Foto de perfil"
              className="w-40 h-40 rounded-full object-cover border-4 border-blue-600"
            />
          ) : (
            <div className="w-40 h-40 rounded-full border-4 border-gray-400 flex items-center justify-center text-gray-500">
              Sin foto
            </div>
          )}

          <h3 className="text-3xl font-bold mt-6">
            {nombre || "Tu nombre"}
          </h3>

          <p className="text-gray-600 text-lg">
            {profesion || "Tu profesión"}
          </p>

        </div>

        <hr className="mb-6"/>

        <div className="space-y-2">

          <p>
            <strong>Correo:</strong> {correo || "-"}
          </p>

          <p>
            <strong>Teléfono:</strong> {telefono || "-"}
          </p>

          <p>
            <strong>Ciudad:</strong> {ciudad || "-"}
          </p>

          <p>
            <strong>LinkedIn:</strong> {linkedin || "-"}
          </p>

        </div>

        <div className="mt-8">

          <h4 className="text-xl font-bold mb-2">
            Experiencia
          </h4>

          <p>
            {experiencia || "No agregada"}
          </p>

        </div>

        <div className="mt-8">

          <h4 className="text-xl font-bold mb-2">
            Educación
          </h4>

          <p>
            {educacion || "No agregada"}
          </p>

        </div>

        <div className="mt-8">

          <h4 className="text-xl font-bold mb-2">
            Habilidades
          </h4>

          <p>
            {habilidades || "No agregadas"}
          </p>

        </div>

      </div>

    </>
  );
}