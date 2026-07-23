type CertificationsSectionProps = {
  certificaciones: string;
  setCertificaciones: (value: string) => void;
};

export default function CertificationsSection({
  certificaciones,
  setCertificaciones,
}: CertificationsSectionProps) {
  return (
    <div>
      <label className="block font-semibold mb-2 text-black">
        Certificaciones
      </label>

      <textarea
        value={certificaciones}
        onChange={(e) => setCertificaciones(e.target.value)}
        placeholder={`Ejemplo:
• Google Data Analytics
• AWS Cloud Practitioner
• Microsoft Azure Fundamentals`}
        className="w-full h-28 p-3 border rounded-lg text-black"
      />

      <p className="text-sm text-gray-500 mt-2">
        Escribe una certificación por línea.
      </p>
    </div>
  );
}