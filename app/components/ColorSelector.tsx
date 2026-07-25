type ColorSelectorProps = {
  color: string;
  setColor: (value: string) => void;
};

const colores = [
  { nombre: "Azul", valor: "blue" },
  { nombre: "Verde", valor: "green" },
  { nombre: "Morado", valor: "purple" },
  { nombre: "Rojo", valor: "red" },
  { nombre: "Gris", valor: "gray" },
];

export default function ColorSelector({
  color,
  setColor,
}: ColorSelectorProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">

      <h2 className="text-2xl font-bold text-blue-600 mb-5">
        Color del CV
      </h2>

      <div className="flex flex-wrap gap-3">

        {colores.map((item) => (

          <button
            key={item.valor}
            type="button"
            onClick={() => setColor(item.valor)}
            className={`px-5 py-3 rounded-lg border transition ${
              color === item.valor
                ? "border-blue-600 bg-blue-50"
                : "border-gray-300"
            }`}
          >
            {item.nombre}
          </button>

        ))}

      </div>

    </div>
  );
}