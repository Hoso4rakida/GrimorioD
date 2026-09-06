import type { ReactNode } from "react"; 
import { CgProfile } from "react-icons/cg";
import { LuSheet } from "react-icons/lu";
import Image from "next/image";
import Link from 'next/link';

interface MolduraLayoutProps{
    children: ReactNode;
}


function UI({children}: MolduraLayoutProps){
    return(
    <div className="fixed inset-0 min-h-[100dvh] bg-[#0F172A] p-2 sm:p-3 md:p-4 z-0 pb-14 md:pb-14">{/* Moldura */}
      <div className="absolute inset-2 sm:inset-3 md:inset-4 rounded-3xl bg-[#0F172A]/80 pointer-events-none">
      </div>
      <div className="relative w-full h-full bg-[#F6F5EE] rounded-[20px] overflow-y-auto shadow-inner z-10 px-4 pt-10 pb-20">
        {/* Conteudo Site */}
        {children}
      </div>

      {/* BOTÃO CENTRAL (MENU) */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 group cursor-pointer">
        <Link href="/fichas" className="relative flex items-center justify-center w-20 h-20 p-3 bg-[#0F172A] rounded-full active:scale-95 transition-all duration-200 cursor-pointer">
          <Image src="/iconDark.svg" alt="Menu" width={40} height={40} className="w-10 h-10" />
        </Link>
      </div>

      {/* BOTÃO PERFIL */}
      <div className="fixed bottom-2 left-1/6 z-50">
      
        <Link href="/perfil" className="flex flex-col items-center justify-center text-xs font-semibold text-slate-300 hover:text-[#22B2A7] transition-colors cursor-pointer">
          <CgProfile className="text-xl mb-1 text-[#22B2A7]" />
          Perfil
        </Link>
      </div>

      {/* BOTÃO MESAS */}
      <div className="fixed bottom-2 right-1/6 z-50">
        <Link href="/mesas" className="flex flex-col items-center justify-center text-xs font-semibold text-slate-300 hover:text-[#22B2A7] transition-colors cursor-pointer">
          <LuSheet className="text-xl mb-1 text-[#22B2A7]" />
          Mesas
        </Link>
      </div>
    </div>
    );
}

export default UI;