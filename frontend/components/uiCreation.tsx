'use client';
import { useRouter } from "next/navigation";
import type { ReactNode } from "react"; 
import { IoAlbumsOutline } from "react-icons/io5";
import { IoIosReturnLeft } from "react-icons/io";
import { CgToolbarTop } from "react-icons/cg";


interface MolduraLayoutProps {
    children: ReactNode;
}

function UI({ children }: MolduraLayoutProps) {
    const router = useRouter();

    return (
        // Container principal fixo na viewport
        <div className="fixed inset-0 h-[100dvh] w-screen bg-[#0F172A] p-2 sm:p-3 md:p-4 flex flex-col justify-between overflow-hidden">
            
            {/* CONTAINER BRANCO (Conteúdo do site) */}
            <div className="relative w-full h-[calc(100%-4rem)] bg-[#F6F5EE] rounded-t-[28px] rounded-b-[36px] overflow-y-auto overflow-x-hidden w-full shadow-inner z-10 px-4 pt-6 pb-12">
                {children}
            </div>

            {/* BARRA INFERIOR (MENU & NAVEGAÇÃO) */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#0F172A] z-20 flex items-center justify-around px-8">
                
                {/* Voltar */}
                <button onClick={() => router.back()} className="flex flex-col items-center justify-center text-xs font-semibold text-slate-300 hover:text-[#22B2A7] transition-colors cursor-pointer z-30">
                    <IoIosReturnLeft className="text-xl mb-1 text-[#22B2A7]" />
                    Perfil
                </button>

                {/* BOTÃO CENTRAL (MENU COM RECORTE CIRCULAR) */}
                    <button className="flex flex-col items-center justify-center text-xs font-semibold text-slate-300 hover:text-[#22B2A7] transition-colors cursor-pointer z-30">
                        <CgToolbarTop className="text-xl mb-1 text-[#22B2A7]" />
                        Componentes
                    </button>

                {/* Paginas */}
                <button className="flex flex-col items-center justify-center text-xs font-semibold text-slate-300 hover:text-[#22B2A7] transition-colors cursor-pointer z-30">
                    <IoAlbumsOutline className="text-xl mb-1 text-[#22B2A7]" />
                    Mesas
                </button>
            </div>
        </div>
    );
}

export default UI;