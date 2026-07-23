type ProfileSectionProps = {
  perfil: string;
  setPerfil: (value: string) => void;
};

export default function ProfileSection({
  perfil,
  setPerfil,
}: ProfileSectionProps) {
  return (
    <div>
      <label className="block font-semibold mb-2 text-black">
        Perfil profesional
      </label>

      <textarea
        value={perfil}
        onChange={(e) => setPerfil(e.target.value)}
        placeholder="Cuéntanos quién eres profesionalmente..."
        className="w-full h-32 p-3 border rounded-lg text-black"
      />

      <p className="text-sm text-gray-500 mt-2">
        Este texto aparecerá al inicio del CV y, más adelante, la IA podrá
        mejorarlo automáticamente.
      </p>
    </div>
  );
}