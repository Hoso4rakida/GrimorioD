"use client";
import React, { useState } from "react";
import UI from "@/components/ui";

const exemplo = "a1:1b2:4b1:1";

function Playground() {
  const [texto, setTexto] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTexto(event.target.value);
  };

  function tratarComandos(comando: string) {
    const matches = Array.from(comando.matchAll(/([a-zA-Z])(\d+):(\d+)/g));

    if (matches.length === 0) {
      return <p className="text-red-500">Nenhum comando válido encontrado.</p>;
    }

    return (
      <div className="grid grid-cols-4 gap-2 my-4">
        {matches.map((match, index) => {
          const [, tipo, inicioStr, fimStr] = match;
          const inicio = Number(inicioStr);
          const fim = Number(fimStr);

          
          const gridStyle: React.CSSProperties = {
            gridColumnStart: inicio,
            gridColumnEnd: fim + 1,
          };

          const tiposTag: Record<string, React.ReactNode> = {
            b: (
              <input
                id={`input-${index}`}
                type="text"
                value={texto}
                onChange={handleChange}
                placeholder="Escreva algo"
                style={gridStyle}
                className="border border-gray-300 rounded-full px-2 py-1 w-full shadow-md"
              />
            ),
            a: (
              <div style={gridStyle} className="p-2 rounded-full">
                Nome
              </div>
            ),
            c: (
              <div
                style={gridStyle}
                className="bg-[#22B2A7] text-white p-2 rounded-full shadow-md"
              >
                Botão
              </div>
            ),
          };

          const chaveTipo = tipo.toLowerCase();

          return (
            <React.Fragment key={index}>
              {tiposTag[chaveTipo] || (
                <span style={gridStyle}>Tipo desconhecido ({tipo})</span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  }

  return (
    <UI>
      <h1 className="text-2xl font-bold">Você está no playground :D</h1>
      {tratarComandos(exemplo)}
    </UI>
  );
}

export default Playground;
