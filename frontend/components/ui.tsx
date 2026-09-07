import type { ReactNode } from "react"; 
import { CgProfile } from "react-icons/cg";
import { LuSheet } from "react-icons/lu";
import Image from "next/image";
import Link from 'next/link';

interface MolduraLayoutProps {
    children: ReactNode;
}

function UI({ children }: MolduraLayoutProps) {
    return (
        // Container principal fixo na viewport
        <div className="fixed inset-0 h-[100dvh] w-screen bg-[#0F172A] p-2 sm:p-3 md:p-4 flex flex-col justify-between overflow-hidden">
            
            {/* CONTAINER BRANCO (Conteúdo do site) */}
            {/* O mb-16 deixa o espaço exato na base para a barra azul e os botões aparecerem */}
            <div className="relative w-full h-[calc(100%-4rem)] bg-[#F6F5EE] rounded-t-[28px] rounded-b-[36px] overflow-y-auto overflow-x-hidden w-full shadow-inner z-10 px-4 pt-6 pb-12">
                {children}
            </div>

            {/* BARRA INFERIOR (MENU & NAVEGAÇÃO) */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#0F172A] z-20 flex items-center justify-around px-8">
                
                {/* BOTÃO PERFIL */}
                <Link href="/perfil" className="flex flex-col items-center justify-center text-xs font-semibold text-slate-300 hover:text-[#22B2A7] transition-colors cursor-pointer z-30">
                    <CgProfile className="text-xl mb-1 text-[#22B2A7]" />
                    Perfil
                </Link>

                {/* BOTÃO CENTRAL (MENU COM RECORTE CIRCULAR) */}
                <div className="relative -top-5 z-30">
                    <Link href="/fichas" className="flex items-center justify-center w-24 h-24 bg-[#0F172A] rounded-full active:scale-95 transition-all duration-200 cursor-pointer">
                        <Image src="/iconDark.svg" alt="Menu" width={32} height={32} className="w-16 h-16" />
                    </Link>
                </div>

                {/* BOTÃO MESAS */}
                <Link href="/mesas" className="flex flex-col items-center justify-center text-xs font-semibold text-slate-300 hover:text-[#22B2A7] transition-colors cursor-pointer z-30">
                    <LuSheet className="text-xl mb-1 text-[#22B2A7]" />
                    Mesas
                </Link>
            </div>
        </div>
    );
}

export default UI;