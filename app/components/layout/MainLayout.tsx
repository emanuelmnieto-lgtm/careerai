import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

type MainLayoutProps = {
  children: React.ReactNode;
};

export default function MainLayout({
  children,
}: MainLayoutProps) {

  return (

    <>

      <Navbar />

      <main className="max-w-7xl mx-auto p-6">

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">

          <Sidebar />

          <div>

            {children}

          </div>

        </div>

      </main>

    </>

  );

}