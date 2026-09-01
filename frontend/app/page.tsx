"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import UI from "@/components/ui";
import System from "@/components/System";

export default function Home() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("init", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("init", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi]
  );

  return (
    <UI>
      {/* Topo com o Logo */}
      <div className="flex justify-center mb-6">
        <Image
          src="/logoHeader.svg"
          alt="Grimório Digital"
          width={192}
          height={64}
          className="w-48 h-auto"
        />
      </div>

      {/* CARROSSEL DE IMAGENS (LARGURA TOTAL E SEM PADDING) */}
      <div className="relative">
        <div className="overflow-hidden rounded-2xl shadow-sm" ref={emblaRef}>
          <div className="flex">
            {/* SLIDE 1 */}
            <div className="flex-[0_0_100%] min-w-0">
              <div className="relative w-full h-48 sm:h-56">
                <Image
                  src="/banner/XP Lain wallpaper.jpg"
                  alt="Banner 1"
                  fill
                  sizes="100vw"
                  className="object-cover block"
                />
              </div>
            </div>

            {/* SLIDE 2 */}
            <div className="flex-[0_0_100%] min-w-0">
              <div className="relative w-full h-48 sm:h-56">
                <Image
                  src="/banner/redBanner.jpg"
                  alt="Banner 2"
                  fill
                  sizes="100vw"
                  className="object-cover block"
                />
              </div>
            </div>

            {/* SLIDE 3 */}
            <div className="flex-[0_0_100%] min-w-0">
              <div className="relative w-full h-48 sm:h-56">
                <Image
                  src="/banner/chiken.jpg"
                  alt="Banner 3"
                  fill
                  sizes="100vw"
                  className="object-cover block"
                />
              </div>
            </div>
          </div>
        </div>

        {/* BOLINHAS INDICADORAS (DOTS) */}
        <div className="flex justify-center gap-2 mt-3">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === selectedIndex
                  ? "w-6 bg-[#0D9488]"
                  : "w-2 bg-slate-300 hover:bg-slate-400"
              }`}
              aria-label={`Ir para a imagem ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/*Conteudo principal da pagina*/}
      <div className="flex flex-col items-center justify-center mt-6">
        <h1 className="text-2xl font-bold mb-4">Bem-vindo ao Grimório Digital</h1>
        <p className="text-center max-w-xl mb-6">
          Explore, crie e gerencie suas fichas de RPG de forma prática e
          intuitiva. Com o Grimório Digital, você tem todas as ferramentas que
          precisa para organizar suas aventuras e personagens em um só lugar.
        </p>
      </div>

      {/* Sistemas modelos */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
        <System nome="D&D 5.5e" imagem="/sistemas/dnd.jpeg" />
        <System nome="Ordem Paranormal" imagem="/sistemas/op.jpg" />
      </div>
    </UI>
  );
}
