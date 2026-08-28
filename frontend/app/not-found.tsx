import UI from "@/components/ui"
import Image from "next/image";
import Link from "next/link";

function NotFound() {
  return (
    <UI>
      <Link href="/">
        <Image src="/logoHeader.svg" alt="Menu" width={40} height={40} className="w-full" />
      </Link>
      <div className="flex items-center justify-center text-2xl mt-8">
        Página Não encontrada
      </div>
    </UI>
  );
}

export default NotFound;
