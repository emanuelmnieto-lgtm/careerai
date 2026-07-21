import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">

      <div className="max-w-7xl mx-auto flex items-center justify-between p-5">

        <div className="flex items-center gap-3">

          <div className="bg-blue-600 text-white p-2 rounded-xl">

            <Sparkles size={26} />

          </div>

          <div>

            <h1 className="font-bold text-2xl text-black">
              CareerAI
            </h1>

            <p className="text-gray-500 text-sm">
              AI Career Assistant
            </p>

          </div>

        </div>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">

          Upgrade

        </button>

      </div>

    </header>
  );
}