import ProgressBar from "./ProgressBar";
import { Sparkles } from "lucide-react";

type DashboardProps = {
  porcentaje: number;
};

export default function Dashboard({
  porcentaje,
}: DashboardProps) {

  return (

    <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 rounded-3xl shadow-xl p-10 text-white mb-10">

      <div className="flex items-center gap-4">

        <Sparkles size={45} />

        <div>

          <h1 className="text-4xl font-bold">

            Bienvenido a CareerAI

          </h1>

          <p className="mt-2 opacity-90">

            Construye un CV profesional impulsado por inteligencia artificial.

          </p>

        </div>

      </div>

      <div className="mt-8">

        <ProgressBar porcentaje={porcentaje} />

      </div>

    </div>

  );

}