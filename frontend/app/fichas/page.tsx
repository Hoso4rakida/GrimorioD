import UI from "@/components/ui";
import Card from "@/components/Card";

function Fichas() {
  return (
    <UI>
      <div>
        <h1 className="text-2xl uppercase">Fichas</h1>
        <Card imagem="/character/dndCharacter.jpg" sistema="D&D" sistemaImg="/sistemas/dnd.jpeg" nomePersonagem="Arbert" />
        <Card imagem="/character/character.jpg" sistema="Ordem Paranormal" sistemaImg="/sistemas/op.jpg" nomePersonagem="Lucas" />
      </div>
    </UI>
  );
}

export default Fichas;
