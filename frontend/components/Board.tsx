import Image from "next/image";

interface props {
  imagem: string;
  nome: string;
  Players: string;
}

function Board({ imagem, nome, Players }: props) {
  return (
    <div className="border-8 border-white my-2 shadow-md rounded-lg h-40 w-85">
      <div className="relative w-full h-full overflow-hidden object-cover">
        <Image
          src={imagem}
          alt="Imagem da mesa"
          width={160}
          height={320}
          className="object-cover h-full w-full"
        />
      </div>
      <div className="flex justify-between -translate-y-[90%]">
        <div className="bg-white border-8 border-white rounded-tr-2xl">{nome}</div>
        <div className="bg-white border-8 border-white rounded-tl-2xl">
          <p>{Players}/10</p>
        </div>
      </div>
    </div>
  );
}

export default Board;
