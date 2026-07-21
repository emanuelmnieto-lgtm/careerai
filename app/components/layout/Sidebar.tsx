import {
    FileText,
    User,
    Briefcase,
    Sparkles,
    Search
} from "lucide-react";

export default function Sidebar() {

    return (

        <aside className="bg-white rounded-2xl shadow-xl p-6">

            <h2 className="font-bold text-black text-xl mb-8">

                Menú

            </h2>

            <div className="space-y-6">

                <div className="flex items-center gap-3 text-blue-600">

                    <FileText />

                    Crear CV

                </div>

                <div className="flex items-center gap-3">

                    <Sparkles />

                    Mejorar con IA

                </div>

                <div className="flex items-center gap-3">

                    <Briefcase />

                    Buscar empleo

                </div>

                <div className="flex items-center gap-3">

                    <Search />

                    ATS Score

                </div>

                <div className="flex items-center gap-3">

                    <User />

                    Perfil

                </div>

            </div>

        </aside>

    );

}