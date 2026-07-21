type TemplateSelectorProps = {
  plantilla: string;
  setPlantilla: (value: string) => void;
};

export default function TemplateSelector({
  plantilla,
  setPlantilla,
}: TemplateSelectorProps) {
  const plantillas = [
    {
      id: "clasica",
      nombre: "📄 Clásica",
      descripcion: "Elegante y tradicional",
    },
    {
      id: "moderna",
      nombre: "💼 Moderna",
      descripcion: "Ideal para empresas tecnológicas",
    },
    {
      id: "minimalista",
      nombre: "✨ Minimalista",
      descripcion: "Limpia y profesional",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">

      <h2 className="text-2xl font-bold text-blue-600 mb-5">
        Elegir plantilla
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {plantillas.map((item) => (

          <button
            key={item.id}
            type="button"
            onClick={() => setPlantilla(item.id)}
            className={`rounded-xl border-2 p-5 transition-all text-left ${
              plantilla === item.id
                ? "border-blue-600 bg-blue-50"
                : "border-gray-300 hover:border-blue-400"
            }`}
          >

            <h3 className="font-bold text-lg text-black">
              {item.nombre}
            </h3>

            <p className="text-gray-600 mt-2 text-sm">
              {item.descripcion}
            </p>

          </button>

        ))}

      </div>

    </div>
  );
}