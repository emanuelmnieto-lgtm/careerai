"use client";

import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./components/Dashboard";
import PersonalForm from "./components/PersonalForm";
import PreviewCV from "./components/PreviewCV";
import DownloadPDFButton from "./components/DownloadPDFButton";

export default function Home() {
  const cvRef = useRef<HTMLDivElement>(null);

  const [foto, setFoto] = useState("");

  const [nombre, setNombre] = useState("");
  const [profesion, setProfesion] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [experiencia, setExperiencia] = useState("");
  const [educacion, setEducacion] = useState("");
  const [habilidades, setHabilidades] = useState("");

  function generarCV() {
    alert("Muy pronto la IA generará tu CV profesional.");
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

  if (foto) porcentaje += 10;
  if (nombre) porcentaje += 10;
  if (profesion) porcentaje += 10;
  if (correo) porcentaje += 10;
  if (telefono) porcentaje += 10;
  if (ciudad) porcentaje += 10;
  if (linkedin) porcentaje += 10;
  if (experiencia) porcentaje += 15;
  if (educacion) porcentaje += 10;
  if (habilidades) porcentaje += 15;

  return (
    <MainLayout>
      <Dashboard porcentaje={porcentaje} />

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
            foto={foto}

            nombre={nombre}

            profesion={profesion}

            correo={correo}

            telefono={telefono}

            ciudad={ciudad}

            linkedin={linkedin}

            experiencia={experiencia}

            educacion={educacion}

            habilidades={habilidades}
          />
        </div>

      </div>
    </MainLayout>
  );
}