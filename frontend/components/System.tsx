import Image from "next/image";

interface props {
  imagem?: string;
  nome: string;
}

export default function System({ imagem, nome }: props) {
  return (
    <div className="bg-white shadow-md w-30 m-2 rounded-2xl">
      <Image
        src={imagem || "/icon.svg"}
        alt={nome}
        width={100}
        height={100}
        className="w-full object-cover rounded-2xl border-8 rounded-2xl border-white"
      />
      <span className="text-center block py-2">{nome}</span>
    </div>
  );
}
