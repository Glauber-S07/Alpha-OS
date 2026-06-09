import { useState, useEffect } from 'react'; 
import { OrdemServico } from "../src/interfaces";
import ModalReport from './ModalReport';

interface Props {
  listaOrdens: OrdemServico[];
  
}

export default function ReportsBoard({ listaOrdens }: Props) {
  const [ordemSelecionada, setOrdemSelecionada] = useState<OrdemServico | null>(null);
  
  // Usamos useEffect para sincronizar a lista caso ela venha do banco de dados assincronamente
  const [listaLocal, setListaLocal] = useState(listaOrdens);

  useEffect(() => {
    setListaLocal(listaOrdens);
  }, [listaOrdens]);

  const removerDaLista = (idRemovido: string) => {
    setListaLocal(prev => prev.filter(o => o.id !== idRemovido));
  };

  const ordensProduzidas = listaLocal;

  return (
    <>
      <div className="flex-1 p-6 grid grid-cols-3 md:grid-cols-3 gap-6 overflow-y-auto no-scrollbar">
        {ordensProduzidas.map((ordem) => (
          <div key={ordem.id} className="border rounded-lg p-4 bg-white shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-lg">{ordem.nome_cliente ?? "Cliente não identificado"}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${ordem.pago ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {ordem.pago ? 'Pago' : 'Pendente'}
              </span>
            </div>
            
            <div className="text-sm text-gray-500 space-y-1 mb-4">
              <p>📅 Prazo: {ordem.prazo_entrega}</p>
              <p>🛠️ Extras: {(ordem.presets?.materiaisExtras ?? []).length} itens</p>
              <p>📏 Medidas: {Object.keys(ordem.presets?.medidas ?? {}).length} definidas</p>
            </div>
            
            <button 
              onClick={() => setOrdemSelecionada(ordem)}
              className="w-full bg-orange-600 text-white py-2 rounded-lg font-bold hover:bg-orange-700 transition-colors"
            >
              Emitir Relatório
            </button>
          </div>
        ))}

      </div>

      {ordemSelecionada && (
        <ModalReport 
          ordem={ordemSelecionada} 
          onClose={() => setOrdemSelecionada(null)}
          onUpdate={removerDaLista} 
        />
      )}
    </>
  );
}