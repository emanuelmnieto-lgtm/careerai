type ProjectsSectionProps = {
  proyectos: string;
  setProyectos: (value: string) => void;
};

export default function ProjectsSection({
  proyectos,
  setProyectos,
}: ProjectsSectionProps) {
  return (
    <div>
      <label className="block font-semibold mb-2 text-black">
        Proyectos
      </label>

      <textarea
        value={proyectos}
        onChange={(e) => setProyectos(e.target.value)}
        placeholder="Ejemplo:
• Página web para una empresa.
• Sistema de inventario.
• Aplicación móvil.
• Tienda online."
        className="w-full h-32 p-3 border rounded-lg text-black"
      />

      <p className="text-sm text-gray-500 mt-2">
        Agrega los proyectos más importantes que hayas realizado.
      </p>
    </div>
  );
}