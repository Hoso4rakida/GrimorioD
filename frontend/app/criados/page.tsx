import UI from "@/components/ui";
import Sheet from "@/components/System";

function Criados() {
  return (
    <UI>
      <div className="items-center m-4">
        <h2 className="text-xl text-center">Fichas criadas</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(100px,1fr))] justify-center gap-4">
          <Sheet nome="Fallen world" />
          <Sheet nome="Colapso" />
          <Sheet nome="Obilisco" />
        </div>
      </div>
    </UI>
  );
}

export default Criados;
