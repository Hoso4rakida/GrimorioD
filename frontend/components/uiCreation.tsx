'use client';

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useMemo, type ReactNode } from "react"; 
import { IoAlbumsOutline } from "react-icons/io5";
import { IoIosReturnLeft, IoMdClose } from "react-icons/io";
import { CgToolbarTop } from "react-icons/cg";
import type { Fields, Sheet } from "@/src/backend/server/server.fields";
import dnd from "@/src/data/sistemasProntos/dnd.json";
import Link from "next/link";

interface MolduraLayoutProps {
    children: ReactNode;
}

function UI({ children }: MolduraLayoutProps) {
    const searchParams = useSearchParams();
    const router = useRouter();

    const jsonName = searchParams.get("j") || "dnd";
    const currentPage = Number(searchParams.get("p")) || 1;

    const [schema] = useState<Sheet>(dnd as Sheet);
    const [isOpen, setOpen] = useState(false);

    const pages = useMemo(() => {
        const mapaPaginas = new Map<number, string>();

        schema.forEach((item: Fields) => {
            if (item.page && item.pageName && !mapaPaginas.has(item.page)) {
                mapaPaginas.set(item.page, item.pageName);
            }
        });

        return Array.from(mapaPaginas.entries())
            .map(([page, name]) => ({ page, name }))
            .sort((a, b) => a.page - b.page);
    }, [schema]);

    const navegarParaPagina = (numPagina: number) => {
        router.push(`?j=${jsonName}&p=${numPagina}`);
    };

    const paginas = pages.length;

    return (
        <div className="fixed inset-0 h-[100dvh] w-screen bg-[#0F172A] p-2 sm:p-3 md:p-4 flex flex-col justify-between overflow-hidden">
            
            {/* CONTAINER BRANCO (Transição de altura baseada na quantidade de páginas) */}
            <div 
                className="relative w-full bg-[#F6F5EE] rounded-t-[28px] rounded-b-[36px] overflow-y-auto overflow-x-hidden shadow-inner z-10 px-4 pt-6 pb-12 transition-all duration-300 ease-in-out"
                style={{ height: `calc(100% - ${isOpen ? 4 + (2.2 * paginas) : 4}rem)` }}
            >
                {children}
            </div>

            {/* BARRA INFERIOR (MENU & NAVEGAÇÃO) */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#0F172A] z-20 flex items-center justify-around px-8">
                
                {/* LISTA DE PÁGINAS (Alinhada automaticamente com bottom-full + mb-2) */}
                <div 
                    className={`absolute bottom-full left-0 right-0 mb-2 text-white flex justify-center items-center py-2 z-30 transition-all duration-300 ease-in-out ${
                        isOpen 
                            ? "opacity-100 translate-y-0 pointer-events-auto" 
                            : "opacity-0 translate-y-4 pointer-events-none"
                    }`}
                >
                    <div className="block">
                        {pages.map((p, index) => (
                            <button
                                key={p.page}
                                onClick={() => navegarParaPagina(p.page)}
                                className={`text-s px-3 py-1 rounded transition-all duration-200 block text-center w-full ${
                                    currentPage === p.page 
                                        ? "text-[#22B2A7] font-bold scale-105" 
                                        : "text-slate-300 hover:text-white"
                                }`}
                                style={{
                                    transitionDelay: isOpen ? `${index * 40}ms` : '0ms'
                                }}
                            >
                                {p.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Voltar */}
                <Link 
                    href={"/perfil"} 
                    className="flex flex-col items-center justify-center text-xs font-semibold text-slate-300 hover:text-[#22B2A7] transition-colors cursor-pointer z-30"
                >
                    <IoIosReturnLeft className="text-xl mb-1 text-[#22B2A7]" />
                    Perfil
                </Link>

                {/* BOTÃO CENTRAL */}
                <button className="flex flex-col items-center justify-center text-xs font-semibold text-slate-300 hover:text-[#22B2A7] transition-colors cursor-pointer z-30">
                    <CgToolbarTop className="text-xl mb-1 text-[#22B2A7]" />
                    Componentes
                </button>

                {/* Páginas / Mesas */}
                {isOpen ? (
                    <button 
                        onClick={() => setOpen(false)} 
                        className="flex flex-col items-center justify-center text-xs font-semibold text-slate-300 hover:text-[#22B2A7] transition-colors cursor-pointer z-30"
                    >
                        <IoMdClose className="text-xl mb-1 text-[#22B2A7]" />
                        Fechar
                    </button>
                ) : (
                    <button 
                        onClick={() => setOpen(true)} 
                        className="flex flex-col items-center justify-center text-xs font-semibold text-slate-300 hover:text-[#22B2A7] transition-colors cursor-pointer z-30"
                    >
                        <IoAlbumsOutline className="text-xl mb-1 text-[#22B2A7]" />
                        Mesas
                    </button>
                )}
            </div>
        </div>
    );
}

export default UI;