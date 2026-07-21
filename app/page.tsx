"use client";

import { useState } from "react";

import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import PersonalForm from "./components/PersonalForm";
import PreviewCV from "./components/PreviewCV";

export default function Home() {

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

    <main className="min-h-screen bg-gray-100">

      <div className="max-w-7xl mx-auto p-6">

        <Header />

        <Dashboard porcentaje={porcentaje} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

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

          </div>

          <div className="sticky top-6 h-fit">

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

      </div>

    </main>

  );

}