// components/OrderRow.tsx
import { OrdemServico } from "../src/interfaces";

interface Props {
  ordem: OrdemServico;
  tipo: 'lead' | 'ranking';
  onAceitar?: (id: string) => void;
  onRejeitar?: (id: string) => void;
}

export default function OrderRow({ ordem, tipo, onAceitar, onRejeitar }: Props) {
  return (
    <div className="w-[330px] flex flex-col border border-gray-400 rounded-lg p-2 bg-white hover:bg-gray-50 transition-colors shadow-sm">
      
      {/* Parte Superior: Dados da Ordem */}
      <div className="flex justify-between items-center mb-1">
        <div>
          <h3 className="font-bold text-lg text-[#1e1e1e]">{ordem.nome_cliente}</h3>
          <p className="text-sm font-medium text-gray-700">{ordem.descricao_servico}</p>
          
          {/* CORRIGIDO: Acesso direto a 'nome_cliente' */}
        </div>
        
        <div className="text-right pr-2">
          {/* CORRIGIDO: Acesso direto a 'descricao_servico' */}
          <span className="text-xs font-mono text-gray-400">#{ordem.id.slice(0, 8)}...</span>
        </div>
      </div>

      {/* Parte Inferior: Ações */}
      {tipo === 'lead' && (
        <div className="flex justify-center gap-2 pt-2 border-t border-gray-100 ">
          <button 
            onClick={() => onAceitar?.(ordem.id)} 
            className="w-[150px] h-[40px] bg-[#d97706] text-white py-2 rounded-lg font-bold hover:bg-[#b45309] transition-all"
          >
            Aceitar Ordem
          </button>
          <button 
            onClick={() => onRejeitar?.(ordem.id)} 
            className="w-[150px] h-[40px] bg-gray-200 text-gray-700 rounded-lg font-bold hover:bg-gray-400 transition-all"
          >
            Rejeitar
          </button>
        </div>
      )}
    </div>
  );
}