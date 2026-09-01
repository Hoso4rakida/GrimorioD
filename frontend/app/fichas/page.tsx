import UI from "@/components/ui";
import Card from "@/components/Card";
import Image from "next/image";
import Link from "next/link";

function Fichas() {
  return (
    <UI>
      <div className="flex justify-center mb-6">
        <Link href="/fichas" className="relative flex items-center justify-center cursor-pointer">
          <Image src="/icon.svg" alt="Menu" width={50} height={50} className="w-20 h-20" />
        </Link>
        <h1 className="text-2xl m-auto">Fichas</h1>
      </div>
      <div className="flex flex-wrap items-center justify-center">
        <Card imagem="/character/dndCharacter.jpg" sistema="D&D" sistemaImg="/sistemas/dnd.jpeg" nomePersonagem="Arbert" />
        <Card imagem="/character/character.jpg" sistema="Ordem Paranormal" sistemaImg="/sistemas/op.jpg" nomePersonagem="Lucas" />
      </div>
    </UI>
  );
}

export default Fichas;
