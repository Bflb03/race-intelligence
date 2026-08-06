import { ReactNode } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Header />

      <div className="flex">
        <Sidebar />

        <section className="flex-1 p-6">
          {children}
        </section>
      </div>
    </main>
  );
}
