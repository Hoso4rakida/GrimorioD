import Image from "next/image";
import UI from "@/components/ui";
import System from "@/components/System";
import Link from 'next/link';
import { TiPlus } from "react-icons/ti";

function Perfil() {
  return (
    <UI>
      <div className="flex justify-center mb-6">
        <Link href="/" className="relative flex items-center justify-center cursor-pointer">
          <Image src="/icon.svg" alt="Menu" width={50} height={50} className="w-20 h-20" />
        </Link>
        <h1 className="text-2xl m-auto">Perfil</h1>
      </div>
      <div className="text-center pb-4">
        <h1 className="text-2xl py-2">Carlinhos GóGó</h1>
        <div className="relative w-50 h-50 m-auto">
          <Image
            src="/profile.jpg"
            alt="Foto do perfil"
            fill
            sizes="200px"
            className="rounded-full border-8 border-white shadow-md object-cover"
          />
        </div>
      </div>
      <div className="bg-white shadow-md w-full rounded-md p-3">
        <div className="flex justify-between m-1">
          <span>Fichas</span>
          <span>0/7</span>
        </div>
        <hr />
        <div className="flex justify-between m-1">
          <span>Mesas</span>
          <span>5/5</span>
        </div>
        <hr />
        <div className="flex justify-between m-1">
          <span>Personagens</span>
          <span>2/10</span>
        </div>
      </div>
      <div className="flex items-center m-4">
        <h2 className="text-xl text-center">Fichas criadas</h2>
        <Link href="/playground" className="ml-2 p-2 rounded-full bg-[#22B2A7] hover:bg-[#1e8f85] transition-colors">
          <TiPlus className="text-white" height="100%" />
        </Link>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <System nome="Grimorio do coração" />
        <System nome="Colapso" />
        <System nome="Fallen world" />
        <System nome="Kaibutsu" />
      </div>
    </UI>
  );
}

export default Perfil;
