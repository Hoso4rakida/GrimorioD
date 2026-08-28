interface props {
  imagem?: string;
  nome: string;
}

export default function Sheet({ nome }: props) {
  return (
    <div className="bg-white shadow-md w-30 h-40 m-2">
      <span>{nome}</span>
    </div>
  );
}
