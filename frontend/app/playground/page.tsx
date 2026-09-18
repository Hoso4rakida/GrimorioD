"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import type { Fields, Sheet } from "@/src/backend/server/server.fields";
import dnd from "@/src/data/sistemasProntos/dnd.json";
import UI from "@/components/uiCreation";

function PlaygroundContent() {
  const searchParams = useSearchParams();

  const jsonName = searchParams.get("j") || "dnd";
  const pageNumber = Number(searchParams.get("p")) || 1;

  const [schema] = useState<Sheet>(dnd);
  const [data, setData] = useState<Record<string, string>>({});

  const handleChange = (id: string, value: string) => {
    setData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  return (
    <UI>
      <div className="grid grid-cols-4 gap-4">
        {schema.map((item: Fields) => {
          if (item.page === pageNumber) {
            switch (item.type) {
              case "text":
                return (
                  <div
                    key={item.id}
                    style={{
                      gridColumnStart: item.pos,
                      gridColumnEnd: `span ${item.len}`,
                    }}
                  >
                    {item.field}
                  </div>
                );
              case "TitleText":
                return (
                  <div
                    key={item.id}
                    style={{
                      gridColumnStart: item.pos,
                      gridColumnEnd: `span ${item.len}`,
                    }}
                  >
                    <h1 className="text-2xl font-bold text-center">
                      {item.field}
                    </h1>
                  </div>
                );
              case "input":
                return (
                  <div
                    key={item.id}
                    style={{
                      gridColumnStart: item.pos,
                      gridColumnEnd: `span ${item.len}`,
                    }}
                  >
                    <input
                      type="text"
                      value={data[item.id] || ""}
                      onChange={(e) => handleChange(item.id, e.target.value)}
                      className="w-full border shadow-md border-gray-400 rounded-lg px-2 py-1 bg-white"
                    />
                  </div>
                );
              case "separator":
                return (
                  <hr
                    className="border border-1"
                    key={item.id}
                    style={{
                      gridColumnStart: item.pos,
                      gridColumnEnd: `span ${item.len}`,
                    }}
                  />
                );
              case "imgDefault":
                return (
                  <div
                    key={item.id}
                    style={{
                      gridColumnStart: item.pos,
                      gridColumnEnd: `span ${item.len}`,
                    }}
                  >
                    <img
                      src={item.value}
                      alt={item.field}
                      className="w-full h-auto"
                    />
                  </div>
                );
              case "textInput":
                
              return(
                  <div
                    key={item.id}
                    style={{
                      gridColumnStart: item.pos,
                      gridColumnEnd: `span ${item.len}`,
                    }}
                  >
                    <span className="text-s">{item.text}</span>
                    <input
                      type="text"
                      value={data[item.id] || ""}
                      onChange={(e) => handleChange(item.id, e.target.value)}
                      className="w-full border shadow-md border-gray-400 rounded-lg px-2 py-1 bg-white"
                    />
                  </div>
                )

              case "bar":
                const bar = ((item.actual || 0) / (item.max || 1)) * 100;
                return (
                  <div
                    key={item.id}
                    style={{
                      gridColumnStart: item.pos,
                      gridColumnEnd: `span ${item.len}`,
                    }}
                  >
                    <div className="w-full bg-gray-200 border h-full border-gray-400 rounded-lg">
                      <div
                        className="h-full rounded-lg bg-[#f66868]"
                        style={{
                          width: `${bar}%`,
                          backgroundColor: item.color,
                        }}
                      />
                      <div className="flex justify-between px-1 transform -translate-y-6">
                        <span>{item.actual}</span>
                        <span>{item.max}</span>
                      </div>
                    </div>
                  </div>
                );
              default:
                return null;
            }
          }
          return null;
        })}
      </div>
    </UI>
  );
}

export default function PlaygroundPage() {
  return (
    <Suspense fallback={<div className="text-center text-slate-500 p-8">Carregando...</div>}>
      <PlaygroundContent />
    </Suspense>
  );
}