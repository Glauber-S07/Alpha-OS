import { useState, useMemo, useRef } from 'react';
import { OrdemServico } from '../src/interfaces';
import { TemplatePDF } from './TemplatePDF';
import { useReactToPrint } from 'react-to-print';
import { supabase } from '../src/lib/supabaseClient'; // Importe seu cliente supabase

interface ModalProps {
  ordem: OrdemServico;
  onClose: () => void;
  onUpdate: (idRemovido: string) => void;
}

export default function ModalReport({ ordem, onClose, onUpdate }: ModalProps) {
  const [valores, setValores] = useState<Record<string, number>>({});
  const [valorGlobal, setValorGlobal] = useState<number>(0);
  const [pixCode, setPixCode] = useState("");
  
  // 1. Criamos a referência para o que será impresso
  const componentRef = useRef<HTMLDivElement>(null);

  // 2. Configuramos a função de impressão
  const handlePrint = useReactToPrint({
  contentRef: componentRef, // Agora usa 'contentRef' em vez de 'content'
  documentTitle: `Relatorio-${ordem.nome_cliente}`,
});
  const total = useMemo(() => {
    const somaItens = Object.values(valores).reduce((acc, val) => acc + (val || 0), 0);
    return somaItens + valorGlobal;
  }, [valores, valorGlobal]);

  const handleEncerrarOS = async () => {
    // Agora 'ordem' e 'onClose' estão disponíveis aqui dentro!
    const { error } = await supabase
      .from('ordens_servico')
      .update({ status: 'finalizada' })
      .eq('id', ordem.id); // 'ordem' agora é reconhecido

    if (error) {
      alert("Erro ao encerrar OS: " + error.message);
    } else {
      alert("OS encerrada com sucesso!");
      
      // 1. Notifica o 'ReportsBoard' para remover o card da lista local
      onUpdate(ordem.id); 
      
      // 2. Fecha o modal
      onClose(); 
    }
    
  };

  return (
    <div className="fixed inset-0 border flex items-center justify-center z-4">
      <div className="bg-white p-8 border rounded-lg w-[900px] h-[95vh] overflow-y-auto no-scrollbar">
        <h2 className="text-2xl font-bold mb-4">Relatório: {ordem.nome_cliente}</h2>
        
        <div className="mb-6 space-y-2 border-b pb-4">
          <p><strong>Serviço:</strong> {ordem.descricao_servico}</p>
          <p><strong>Prazo:</strong> {ordem.prazo_entrega}</p>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-lg mb-4">Itens e Materiais</h3>
          
          <div className="space-y-2">
            <div className="grid grid-cols-3 text-sm font-bold text-gray-400 border-b pb-2">
              <span>Item</span>
              <span className="text-center">Medida</span>
              <span className="text-right">Valor</span>
            </div>

            {/* Materiais Extras */}
            {(ordem.presets?.materiaisExtras ?? []).map((item) => (
              <div key={item.id} className="grid grid-cols-3 items-center py-2 border-b border-dashed">
                <span className="text-gray-700">{item.nome}</span>
                <span className="text-center text-gray-500">-</span>
                <div className="flex justify-end">
                  <input 
                    type="number" 
                    className="w-24 h-6 border rounded p-1 text-right"
                    placeholder="R$ 0,00"
                    onChange={(e) => setValores({...valores, [item.id]: Number(e.target.value)})}
                  />
                </div>
              </div>
            ))}
            
            {/* Medidas */}
            {Object.entries(ordem.presets?.medidas ?? {}).map(([key, value]) => (
              <div key={key} className="grid grid-cols-3 items-center py-2 border-b border-dashed">
                <span className="text-gray-700">{key}</span>
                <span className="text-center text-gray-600">{value as string}</span>
                <div className="flex justify-end">
                  <input 
                    type="number" 
                    className="w-24 h-6 border rounded p-1 text-right"
                    placeholder="R$ 0,00"
                    onChange={(e) => setValores({...valores, [key]: Number(e.target.value)})}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-row justify-between mt-6 border-t pt-4 space-y-4">
            <div className="flex flex-row items-center gap-4">
              <span className="font-bold text-gray-700">Valor adicional/global (R$):</span>
              <input 
                type="number" 
                className="w-32 border rounded p-2 text-right"
                placeholder="0,00"
                onChange={(e) => setValorGlobal(Number(e.target.value))}
              />
            </div>
            <div className="text-right my-3">
              <p className="text-2xl font-bold">Total: R$ {total.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 mt-4">
  <label className="font-bold text-gray-700 text-sm">Código Pix (Copia e Cola):</label>
  <input 
    type="text" 
    className="w-full border rounded p-2"
    placeholder="Cole o código Pix aqui..."
    value={pixCode}
    onChange={(e) => setPixCode(e.target.value)}
  />
</div>

        <div className="flex gap-4 mt-8 pt-4 border-t">
          <button onClick={onClose} className="flex-1 py-3 border border-black-50 bg-gray-200 hover:bg-gray-400 rounded-lg font-bold">Fechar</button>
  
  <button 
    onClick={handleEncerrarOS} 
    className="flex-1 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700"
  >
    Encerrar OS
  </button>

          <button 
            onClick={handlePrint} 
            className="flex-1 py-3 bg-orange-500 border border-black-100 text-white rounded-lg font-bold hover:bg-orange-700"
          >
            Exportar PDF
          </button>
        </div>

        {/* 3. Componente invisível usado apenas para o PDF */}
        <div className="hidden">
           <TemplatePDF 
            ref={componentRef} 
            ordem={ordem} 
            valores={valores} 
            valorGlobal={valorGlobal} 
            total={total}
            pixCode={pixCode} // <--- Adicionado
            />
        </div>
      </div>
    </div>
  );
}