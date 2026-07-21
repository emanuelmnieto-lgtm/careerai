"use client";

type DownloadPDFButtonProps = {
  onDownload: () => void;
};

export default function DownloadPDFButton({
  onDownload,
}: DownloadPDFButtonProps) {
  return (
    <button
      type="button"
      onClick={onDownload}
      className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl transition duration-300 shadow-lg"
    >
      📄 Descargar CV en PDF
    </button>
  );
}