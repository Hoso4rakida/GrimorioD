import UI from "@/components/ui";
import Board from "@/components/Board";
import Image from "next/image";

function Mesas() {
  return (
    <UI>
      <div className="flex">
        <Image
          src="/icon.svg"
          alt="Icone do site"
          width={50}
          height={50}
          className="w-20 h-auto"
        />
        <h1 className="text-2xl m-auto">Mesas</h1>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Board
          imagem="/banner/sunflower.jpg"
          nome="Girassois noturnos"
          Players="3"
        />
        <Board
          imagem="/banner/XP Lain wallpaper.jpg"
          nome="Hackers Verde"
          Players="4"
        />
        <Board imagem="/banner/blueBanner.jpg" nome="Amor Azul" Players="5" />
        <Board
          imagem="/banner/chiken.jpg"
          nome="Fuga das Galinhas"
          Players="3"
        />
        <Board imagem="/banner/redBanner.jpg" nome="BloodTear" Players="5" />
      </div>
    </UI>
  );
}

export default Mesas;
