"use client";

import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./components/Dashboard";
import PersonalForm from "./components/PersonalForm";
import PreviewCV from "./components/PreviewCV";
import DownloadPDFButton from "./components/DownloadPDFButton";
import TemplateSelector from "./components/TemplateSelector";
import ColorSelector from "./components/ColorSelector";

export default function Home() {
  const cvRef = useRef<HTMLDivElement>(null);

  const [foto, setFoto] = useState("");
  const [plantilla, setPlantilla] = useState("clasica");
  const [color, setColor] = useState("blue");
  const [nombre, setNombre] = useState("");
  const [profesion, setProfesion] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [linkedin, setLinkedin] = useState("");

  const [perfil, setPerfil] = useState("");
  const [idiomas, setIdiomas] = useState("");
  const [certificaciones, setCertificaciones] = useState("");
  const [proyectos, setProyectos] = useState("");

  const [experiencia, setExperiencia] = useState("");
  const [educacion, setEducacion] = useState("");
  const [habilidades, setHabilidades] = useState("");

 async function generarCV() {
  try {
    const respuesta = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nombre,
        profesion,
        experiencia,
        educacion,
        habilidades,
        perfil,
      }),
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(datos.message || "Error desconocido.");
    }

    if (datos.perfil) {
      setPerfil(datos.perfil);
    }

    console.log("Respuesta IA:", datos);

    alert("Perfil profesional generado correctamente.");

  } catch (error) {
    console.error("Error IA:", error);

    alert("No fue posible generar el perfil con IA.");
  }
}

  async function descargarPDF() {
    if (!cvRef.current) return;

    const canvas = await html2canvas(cvRef.current, {
      scale: 2,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();

    const pdfHeight =
      (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      pdfWidth,
      pdfHeight
    );

    pdf.save("Mi-CV.pdf");
  }

  let porcentaje = 0;

  if (foto) porcentaje += 8;
  if (nombre) porcentaje += 8;
  if (profesion) porcentaje += 8;
  if (correo) porcentaje += 8;
  if (telefono) porcentaje += 8;
  if (ciudad) porcentaje += 8;
  if (linkedin) porcentaje += 8;
  if (perfil) porcentaje += 8;
  if (idiomas) porcentaje += 8;
  if (experiencia) porcentaje += 8;
  if (educacion) porcentaje += 8;
  if (habilidades) porcentaje += 8;
  if (certificaciones) porcentaje += 8;
  if (proyectos) porcentaje += 8;

  if (porcentaje > 100) porcentaje = 100;

  return (
    <MainLayout>

      <Dashboard porcentaje={porcentaje} />
      <TemplateSelector
  plantilla={plantilla}
  setPlantilla={setPlantilla}
/>

<ColorSelector
  color={color}
  setColor={setColor}
/>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

        <div className="bg-white rounded-2xl shadow-xl p-8">

          <h2 className="text-3xl font-bold text-blue-600 mb-8">
            Información Personal
          </h2>

          <PersonalForm
            foto={foto}
            setFoto={setFoto}

            nombre={nombre}
            setNombre={setNombre}

            profesion={profesion}
            setProfesion={setProfesion}

            correo={correo}
            setCorreo={setCorreo}

            telefono={telefono}
            setTelefono={setTelefono}

            ciudad={ciudad}
            setCiudad={setCiudad}

            linkedin={linkedin}
            setLinkedin={setLinkedin}

            perfil={perfil}
            setPerfil={setPerfil}

            idiomas={idiomas}
            setIdiomas={setIdiomas}

            certificaciones={certificaciones}
            setCertificaciones={setCertificaciones}

            proyectos={proyectos}
            setProyectos={setProyectos}

            experiencia={experiencia}
            setExperiencia={setExperiencia}

            educacion={educacion}
            setEducacion={setEducacion}

            habilidades={habilidades}
            setHabilidades={setHabilidades}

            generarCV={generarCV}
          />

          <div className="mt-6">
            <DownloadPDFButton
              onDownload={descargarPDF}
            />
          </div>

        </div>

        <div
          ref={cvRef}
          className="xl:sticky xl:top-6 h-fit"
        >

          <PreviewCV
            plantilla={plantilla}

            foto={foto}

            nombre={nombre}

            profesion={profesion}

            correo={correo}

            telefono={telefono}

            ciudad={ciudad}

            linkedin={linkedin}

            perfil={perfil}

            idiomas={idiomas}

            certificaciones={certificaciones}

            proyectos={proyectos}

            experiencia={experiencia}

            educacion={educacion}

            habilidades={habilidades}
          />

        </div>

      </div>

    </MainLayout>
  );
}