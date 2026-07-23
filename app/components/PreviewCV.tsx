import ClassicTemplate from "./templates/ClassicTemplate";
import ModernTemplate from "./templates/ModernTemplate";
import MinimalTemplate from "./templates/MinimalTemplate";
type PreviewCVProps = {
plantilla: string;

  foto: string;
  nombre: string;
  profesion: string;
  correo: string;
  telefono: string;
  ciudad: string;
  linkedin: string;

  perfil: string;
  idiomas: string;
  certificaciones: string;
  proyectos: string;

  experiencia: string;
  educacion: string;
  habilidades: string;
};

export default function PreviewCV(props: PreviewCVProps) {
 switch (props.plantilla) {
  case "clasica":
    return <ClassicTemplate {...props} />;

  case "moderna":
    return <ModernTemplate {...props} />;

  case "minimalista":
    return <MinimalTemplate {...props} />;

  default:
    return <ClassicTemplate {...props} />;
}
}