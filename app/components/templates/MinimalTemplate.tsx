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
  nombre,
}: MinimalTemplateProps) {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-10">

      <h1 className="text-4xl font-bold text-gray-800">
        Plantilla Minimalista
      </h1>

      <p className="mt-6 text-2xl">
        {nombre || "Tu Nombre"}
      </p>

      <p className="mt-10 text-gray-500">
        Esta plantilla la construiremos en el siguiente paso.
      </p>

    </div>
  );
}