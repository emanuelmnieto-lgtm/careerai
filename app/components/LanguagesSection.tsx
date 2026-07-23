type LanguagesSectionProps = {
  idiomas: string;
  setIdiomas: (value: string) => void;
};

export default function LanguagesSection({
  idiomas,
  setIdiomas,
}: LanguagesSectionProps) {
  return (
    <div>
      <label className="block font-semibold mb-2 text-black">
        Idiomas
      </label>

      <textarea
        value={idiomas}
        onChange={(e) => setIdiomas(e.target.value)}
        placeholder="Ejemplo:
• Español - Nativo
• Inglés - B2
• Francés - Básico"
        className="w-full h-28 p-3 border rounded-lg text-black"
      />

      <p className="text-sm text-gray-500 mt-2">
        Escribe un idioma por línea indicando tu nivel.
      </p>
    </div>
  );
}