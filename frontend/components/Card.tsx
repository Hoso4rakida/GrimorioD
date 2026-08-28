import Image from "next/image";

interface DadosLayout {
  imagem: string;
  sistema: string;
  sistemaImg: string;
  nomePersonagem: string;
}

function Card({ imagem, sistema, sistemaImg, nomePersonagem }: DadosLayout) {
  return (
    <div className="shadow-md w-78 h-112 bg-[#FFFFFF] hover:bg-[#b9b9b9] rounded-3xl pt-2 my-5 cursor-pointer m-auto">
      <div className="relative w-auto mx-2 h-100 m-auto rounded-3xl overflow-hidden">
        <Image
          src={imagem}
          alt="Foto do personagem"
          fill
          sizes="100%"
          className="object-cover"
        />
      </div>
      <div className="flex align-bottom justify-between px-3 font-bold pt-2">
        <h3>{sistema}</h3>
        <h3>{nomePersonagem}</h3>
      </div>
      <div className="items-center justify-center translate-x-1/2">
        <Image
          src={sistemaImg}
          alt="Logo"
          width={80}
          height={80}
          className="w-20 h-20 bg-cover bg-[#FFFFFF] p-3 rounded-full -translate-y-[90%] -translate-x-1/2"
        />
      </div>
    </div>
  );
}

export default Card;
