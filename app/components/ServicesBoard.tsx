import { OrdemServico } from "../src/interfaces";
import { useState } from "react";


interface Props {
  ordens: OrdemServico[];
  onEdit: (ordem: OrdemServico) => void;
}

export default function ServicesBoard({ ordens, onEdit }: Props) {
console.log("Quantas ordens chegaram no componente?", ordens.length);
  console.log("Lista completa das ordens recebidas:", ordens)
const [busca, setBusca] = useState(''); 
const [filtroData, setFiltroData] = useState('');
const [ordemRelatorio, setOrdemRelatorio] = useState<OrdemServico | null>(null);
 
return (

    
    <div className="flex gap-4">
      {/* COLUNA MAIOR (600px) */}
        <div className="w-[650px] flex flex-col gap-1 ">
           <h2 className="text-xl font-bold mb-1 ">Ordens em Execução</h2>
        {/* Quadro 1: Execução */}
        <div className="h-[205px] bg-[#e0e0e0] overflow-y-auto no-scrollbar border rounded-lg p-2">
          {ordens.filter(o => o.status !== 'finalizada').map((ordem) => (
            <div key={ordem.id} className="flex flex-row justify-between border p-4 border rounded-lg bg-white shadow-sm mb-2 h-18">
              <div className="flex flex-col justify-evenly ">
                <h3 className="font-bold">{ordem.nome_cliente}</h3>
                <p className="text-[12px] text-gray-600 mb-2">{ordem.descricao_servico}</p>
              </div>
              <div className="flex flex-col justify-center items-center">
                      <span className={`text-xs font-bold uppercase ${
                        ordem.status === 'aberta' ? 'text-green-600' : 
                        ordem.status === 'producao' ? 'text-blue-600' : // Adicionei a cor azul para produção
                        ordem.status === 'suspensa' ? 'text-orange-600' : 'text-gray-600'
                      }`}>
                        {ordem.status === 'producao' ? 'Em Produção' : ordem.status} 
                      </span>
                <div className="mt-2 flex gap-1">
                  <button onClick={() => onEdit(ordem)} className="bg-orange-600 hover:bg-orange-400 text-white px-4 py-1 rounded text-xs">Editar</button>
                </div>
              </div>
            </div>
          ))}
          {ordens.filter(o => o.status !== 'finalizada').length === 0 && (
            <div className="h-46 p-8 border-[1.5px] border-dashed rounded-lg text-center text-gray-400">Nenhuma ordem ativa.</div>
          )}
        </div>

        {/* Quadro 3: Situação Geral */}
        <div className="mt-4 border rounded-xl bg-white shadow-sm h-64 flex flex-col overflow-y-auto no-scrollbar">
  <div className="p-3 border-b bg-[#e0e0e0] font-bold text-sm">Situação Geral (Prioridade)</div>
  <div className="flex-1 overflow-y-auto no-scrollbar p-3">
    {ordens
      // ORDENAÇÃO: Prazo mais próximo primeiro
      .sort((a, b) => new Date(a.prazo_entrega).getTime() - new Date(b.prazo_entrega).getTime())
      .map((ordem) => {
        const hoje = new Date();
        const prazo = new Date(ordem.prazo_entrega);
        const estaAtrasado = prazo < hoje && ordem.status !== 'finalizada';

        return (
          <div key={ordem.id} className={`mb-3 pb-2 border-b border-black-50 last:border-0 text-[11px] ${estaAtrasado ? 'bg-red-50' : ''}`}>
            <div className="flex justify-between items-center mb-1">
              <span className={`font-bold ${estaAtrasado ? 'text-red-700' : 'text-gray-800'}`}>
                {ordem.nome_cliente} {estaAtrasado && '⚠️'}
              </span>
             <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase
              ${ordem.status === 'producao' ? 'bg-blue-100 text-blue-700' : 
                ordem.status === 'suspensa' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'}`}>
              
              {/* A MUDANÇA É AQUI */}
              {ordem.status === 'producao' ? 'Em Produção' : ordem.status}
            </span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Entrega: {new Date(ordem.prazo_entrega).toLocaleDateString()}</span>
              <span className={estaAtrasado ? 'text-red-600 font-bold' : ''}>
                {estaAtrasado ? 'ATRASADO' : 'No Prazo'}
              </span>
            </div>
          </div>
        );
      })}
    {ordens.length === 0 && (
      <p className="text-center text-gray-400 mt-10">Nenhuma ordem para listar.</p>
    )}
  </div>
</div>
      </div>

     <div className="w-[330px] flex flex-col gap-4">
      <h2 className="text-xl font-bold mb-2">Histórico</h2>
      
      <div className="flex flex-col border rounded h-[465px] ">
        {/* 3. Inputs conectados aos estados */}
        <div className="p-3 border-b border-black-50 bg-[#e3e3e3] space-y-2">
          <input 
            type="text" 
            placeholder="Pesquisar..." 
            className="w-full text-xs p-2 border rounded bg-white" 
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          <input 
            type="date" 
            className="w-full text-xs p-2 border rounded bg-white" 
            value={filtroData}
            onChange={(e) => setFiltroData(e.target.value)}
          />
        </div>

<div className="flex-1 overflow-y-auto no-scrollbar p-3">
  {ordens
    .filter(o => {
      // REMOVEMOS A TRAVA isFinalizada para listar tudo conforme solicitado
      const matchBusca = o.nome_cliente.toLowerCase().includes(busca.toLowerCase());
      const matchData = !filtroData || new Date(o.data_criacao).toISOString().split('T')[0] === filtroData;
      return matchBusca && matchData;
    })
    .sort((a, b) => new Date(b.data_criacao).getTime() - new Date(a.data_criacao).getTime())
    .map((ordem) => (
      <div key={ordem.id} className="mb-4 pb-3 border-b border-gray-100 last:border-0">
        <div className="flex justify-between items-start mb-1">
          <p className="text-xs font-bold text-gray-800">{ordem.nome_cliente}</p>
          <span className={`text-[9px] px-1.5 rounded uppercase font-bold 
            ${ordem.status === 'finalizada' ? 'bg-green-100 text-green-700' : 
              ordem.status === 'suspensa' ? 'bg-orange-100 text-orange-700' : 
              ordem.status === 'producao' ? 'bg-blue-100 text-blue-700' : 
              'bg-gray-100 text-gray-600'}`}>
            {ordem.status === 'producao' ? 'Em Produção' : 
             ordem.status === 'finalizada' ? 'Finalizada' : 
             ordem.status === 'suspensa' ? 'Suspensa' : 'Aberta'}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-[10px] text-gray-500">
            {ordem.status === 'finalizada' ? 'Encerrada' : 'Atualizado'}: {new Date(ordem.data_criacao).toLocaleDateString()}
          </p>
          <button 
            onClick={() => setOrdemRelatorio(ordem)}
            className="text-[9px] bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
          >
            Relatório
          </button>
        </div>
      </div>
    ))}
    
  {/* Validação corrigida: deve usar o mesmo critério do filtro acima */}
            {ordens.filter(o => {
            const matchBusca = o.nome_cliente.toLowerCase().includes(busca.toLowerCase());
            const matchData = !filtroData || new Date(o.data_criacao).toISOString().split('T')[0] === filtroData;
            return matchBusca && matchData;
          }).length === 0 && (
            <p className="text-[10px] text-gray-400 text-center mt-10">Nenhum registro encontrado.</p>
          )}
</div>

        <div className="p-3 border-t border-black-50 bg-[#e3e3e3]">
          <button className="w-full h-[40px] border bg-orange-500 text-xs font-semibold text-white bg-gray-200 rounded hover:bg-gray-300 hover:text-black transition-colors">
            Emitir Relatório Geral
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}