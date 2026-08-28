import Image from "next/image";
import UI from "@/components/ui";

function Perfil() {
  return (
    <UI>
      <div className="w-full text-center pb-4">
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
      <div className="items-center m-4">
        <h2 className="text-xl text-center">Fichas criadas</h2>
      </div>
    </UI>
  );
}

export default Perfil;
