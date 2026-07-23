import PhotoUploader from "./PhotoUploader";
import ProfileSection from "./ProfileSection";
import LanguagesSection from "./LanguagesSection";
import CertificationsSection from "./CertificationsSection";
import ProjectsSection from "./ProjectsSection";

type PersonalFormProps = {
  foto: string;
  setFoto: (value: string) => void;

  nombre: string;
  setNombre: (value: string) => void;

  profesion: string;
  setProfesion: (value: string) => void;

  correo: string;
  setCorreo: (value: string) => void;

  telefono: string;
  setTelefono: (value: string) => void;

  ciudad: string;
  setCiudad: (value: string) => void;

  linkedin: string;
  setLinkedin: (value: string) => void;

  perfil: string;
  setPerfil: (value: string) => void;

  idiomas: string;
  setIdiomas: (value: string) => void;

  certificaciones: string;
  setCertificaciones: (value: string) => void;

  proyectos: string;
  setProyectos: (value: string) => void;

  experiencia: string;
  setExperiencia: (value: string) => void;

  educacion: string;
  setEducacion: (value: string) => void;

  habilidades: string;
  setHabilidades: (value: string) => void;

  generarCV: () => void;
};

export default function PersonalForm({
  foto,
  setFoto,

  nombre,
  setNombre,

  profesion,
  setProfesion,

  correo,
  setCorreo,

  telefono,
  setTelefono,

  ciudad,
  setCiudad,

  linkedin,
  setLinkedin,

  perfil,
  setPerfil,

  idiomas,
  setIdiomas,

  certificaciones,
  setCertificaciones,

  proyectos,
  setProyectos,

  experiencia,
  setExperiencia,

  educacion,
  setEducacion,

  habilidades,
  setHabilidades,

  generarCV,
}: PersonalFormProps) {
  return (
    <form className="space-y-6">

      <PhotoUploader
        foto={foto}
        setFoto={setFoto}
      />

      <div>
        <label className="block font-semibold mb-2 text-black">
          Nombre completo
        </label>

        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full p-3 border rounded-lg text-black"
        />
      </div>

      <div>
        <label className="block font-semibold mb-2 text-black">
          Profesión
        </label>

        <input
          type="text"
          value={profesion}
          onChange={(e) => setProfesion(e.target.value)}
          className="w-full p-3 border rounded-lg text-black"
        />
      </div>

      <ProfileSection
        perfil={perfil}
        setPerfil={setPerfil}
      />

      <div>
        <label className="block font-semibold mb-2 text-black">
          Correo
        </label>

        <input
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="w-full p-3 border rounded-lg text-black"
        />
      </div>

      <div>
        <label className="block font-semibold mb-2 text-black">
          Teléfono
        </label>

        <input
          type="text"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          className="w-full p-3 border rounded-lg text-black"
        />
      </div>

      <div>
        <label className="block font-semibold mb-2 text-black">
          Ciudad
        </label>

        <input
          type="text"
          value={ciudad}
          onChange={(e) => setCiudad(e.target.value)}
          className="w-full p-3 border rounded-lg text-black"
        />
      </div>

      <div>
        <label className="block font-semibold mb-2 text-black">
          LinkedIn
        </label>

        <input
          type="text"
          value={linkedin}
          onChange={(e) => setLinkedin(e.target.value)}
          className="w-full p-3 border rounded-lg text-black"
        />
      </div>

      <LanguagesSection
        idiomas={idiomas}
        setIdiomas={setIdiomas}
      />

      <div>
        <label className="block font-semibold mb-2 text-black">
          Experiencia
        </label>

        <textarea
          value={experiencia}
          onChange={(e) => setExperiencia(e.target.value)}
          className="w-full h-32 p-3 border rounded-lg text-black"
        />
      </div>

      <div>
        <label className="block font-semibold mb-2 text-black">
          Educación
        </label>

        <textarea
          value={educacion}
          onChange={(e) => setEducacion(e.target.value)}
          className="w-full h-24 p-3 border rounded-lg text-black"
        />
      </div>

      <CertificationsSection
        certificaciones={certificaciones}
        setCertificaciones={setCertificaciones}
      />

      <ProjectsSection
        proyectos={proyectos}
        setProyectos={setProyectos}
      />

      <div>
        <label className="block font-semibold mb-2 text-black">
          Habilidades
        </label>

        <textarea
          value={habilidades}
          onChange={(e) => setHabilidades(e.target.value)}
          className="w-full h-24 p-3 border rounded-lg text-black"
        />
      </div>

      <button
        type="button"
        onClick={generarCV}
        className="w-full bg-blue-600 text-white p-4 rounded-lg font-bold hover:bg-blue-700 transition"
      >
        Generar CV con IA
      </button>

    </form>
  );
}