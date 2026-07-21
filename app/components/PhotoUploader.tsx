type PhotoUploaderProps = {
  foto: string;
  setFoto: (value: string) => void;
};

export default function PhotoUploader({
  foto,
  setFoto,
}: PhotoUploaderProps) {

  function subirFoto(e: React.ChangeEvent<HTMLInputElement>) {

    const archivo = e.target.files?.[0];

    if (!archivo) return;

    const lector = new FileReader();

    lector.onloadend = () => {
      setFoto(lector.result as string);
    };

    lector.readAsDataURL(archivo);
  }

  return (
    <div>

      <label className="block font-semibold mb-2 text-black">
        Foto de perfil
      </label>

      <input
        type="file"
        accept="image/*"
        onChange={subirFoto}
        className="w-full text-black"
      />

      {foto && (
        <img
          src={foto}
          alt="Foto"
          className="w-36 h-36 rounded-full object-cover mt-5 border-4 border-blue-600"
        />
      )}

    </div>
  );
}