// components/LeadBoard.tsx
import { OrdemServico } from "../src/interfaces";
import OrderCard from "./OrderCard";

// components/ClientBoard.tsx
interface Props {
  clients: OrdemServico[]; // Mudei de leads para clients
  onAceitar: (id: string) => void;
  onRejeitar: (id: string) => void;
}

export default function ClientBoard({ clients, onAceitar, onRejeitar }: Props) {
  return (
    <div className="space-y-4 ">
      <h2 className="text-2xl font-bold text-[#1e1e1e]">Triagem de OS de Clientes</h2>
      <div className="grid grid-cols-3 md:grid-cols-3 gap-x-16 gap-y-2 overflow-x-auto
                      no-scrollbar bg-[#e3e3e3] border rounded-lg p-2 ">
        {clients.map((c) => ( 
          <OrderCard 
            key={c.id} 
            ordem={c} 
            tipo="lead" 
            onAceitar={onAceitar} 
            onRejeitar={onRejeitar} 
          />
        ))}
      </div>
    </div>
  );
}