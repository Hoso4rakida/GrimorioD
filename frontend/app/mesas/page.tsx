import UI from "@/components/ui";
import Board from "@/components/Board";

function Mesas() {
  return (
    <UI>
      <h1 className="text-2xl">Mesas</h1>
      <Board imagem="/banner/sunflower.jpg" nome="Girassois noturnos" Players="3" />
      <Board imagem="/banner/XP Lain wallpaper.jpg" nome="Hackers Verde" Players="4" />
      <Board imagem="/banner/blueBanner.jpg" nome="Amor Azul" Players="5" />
      <Board imagem="/banner/chiken.jpg" nome="Fuga das Galinhas" Players="3" />
      <Board imagem="/banner/redBanner.jpg" nome="BloodTear" Players="5" />
    </UI>
  );
}

export default Mesas;
