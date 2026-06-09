"use client";
import { useState, useEffect } from 'react';
import { supabase } from '../src/lib/supabaseClient';

interface Props {
  onSave: () => void;
}

const initialState = { 
  nome_cliente: '', 
  telefone: '', 
  email: '', 
  descricao_servico: '', 
  prazo_entrega: '' // Adicione esta linha
};

export default function CreateOSForm({ onSave }: Props) {
  const [proposta, setProposta] = useState(initialState);
  const [osManual, setOsManual] = useState(initialState);
  const [pendentes, setPendentes] = useState<any[]>([]);

  useEffect(() => { fetchPendentes(); }, []);

  const fetchPendentes = async () => {
    const { data } = await supabase
      .from('ordens_servico')
      .select('*')
      .eq('status', 'pendente_confirmacao')
      .order('data_criacao', { ascending: false });
    if (data) setPendentes(data);
  };

  const salvarOS = async (dados: typeof initialState, status: 'pendente_confirmacao' | 'aberta') => {
    // Validação básica para evitar campos vazios
    if (!dados.nome_cliente || !dados.descricao_servico) {
      alert("Preencha ao menos o nome e o serviço.");
      return;
    }

    const { error } = await supabase
      .from('ordens_servico')
      .insert([{ ...dados, status }]);

    if (error) {
      alert("Erro ao criar OS: " + error.message);
    } else {
      alert(status === 'aberta' ? "OS criada na Produção!" : "Proposta gerada!");
      
      // Limpa formulário
      status === 'aberta' ? setOsManual(initialState) : setProposta(initialState);
      
      // Atualiza a lista de pendentes e avisa o componente pai para atualizar a lista de cards
      fetchPendentes();
      onSave(); 
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1000px]">
      <div className="flex gap-6">
        {/* Coluna 1: Criar Proposta (Link) */}
        <div className="flex-1 bg-white p-6 rounded-lg shadow border border-gray-300">
          <h2 className="text-lg font-bold mb-4 text-orange-600">Criar Proposta (Link)</h2>
          <input className="block w-full mb-2 border p-2 rounded" placeholder="Nome" value={proposta.nome_cliente} onChange={e => setProposta({...proposta, nome_cliente: e.target.value})} />
          <input className="block w-full mb-2 border p-2 rounded" placeholder="Telefone" value={proposta.telefone} onChange={e => setProposta({...proposta, telefone: e.target.value})} />
          <textarea className="h-[80px] block w-full mb-4 border p-2 rounded" 
                    placeholder="Serviço" 
                    value={proposta.descricao_servico} 
                    onChange={e => setProposta({...proposta, descricao_servico: e.target.value})}
                    
           />
          <button onClick={() => salvarOS(proposta, 'pendente_confirmacao')} className="w-full bg-orange-600 text-white py-2 rounded font-bold">Gerar Link</button>
        </div>

        {/* Coluna 2: Criar OS Manual */}
        <div className="flex-1 bg-white p-6 rounded-lg shadow border border-gray-300">
  <h2 className="text-lg font-bold mb-4 text-green-700">Criar OS Manual (Direta)</h2>
  <input className="block w-full mb-2 border p-2 rounded" placeholder="Nome" value={osManual.nome_cliente} onChange={e => setOsManual({...osManual, nome_cliente: e.target.value})} />
  <input className="block w-full mb-2 border p-2 rounded" placeholder="Telefone" value={osManual.telefone} onChange={e => setOsManual({...osManual, telefone: e.target.value})} />
 <input 
  type="date" 
  value={osManual.prazo_entrega} // Valor vinculado ao estado
  onChange={(e) => setOsManual({...osManual, prazo_entrega: e.target.value})} 
  className="block w-full mb-2 border p-2 rounded" 
/>
  <textarea className="h-[80px] block w-full mb-4 border p-2 rounded" placeholder="Serviço" value={osManual.descricao_servico} onChange={e => setOsManual({...osManual, descricao_servico: e.target.value})} />
  
  {/* MUDANÇA AQUI: de 'aberta' para 'pendente_confirmacao' */}
  <button 
    onClick={() => salvarOS(osManual, 'pendente_confirmacao')} 
    className="w-full bg-orange-500 text-white py-2 rounded font-bold"
  >
    Criar OS na Triagem
  </button>
</div>
      </div>

      {pendentes.length > 0 && (
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <h3 className="font-bold text-sm mb-2 text-gray-700">Link para o Cliente (Última Proposta):</h3>
          <div className="flex gap-2">
            <input readOnly value={`http://localhost:3000/confirmar/${pendentes[0].id}`} className="flex-1 text-xs bg-white border p-2 rounded text-gray-500"/>
            <button onClick={() => {
              navigator.clipboard.writeText(`http://localhost:3000/confirmar/${pendentes[0].id}`);
              alert("Link copiado!");
            }} className="bg-gray-800 text-white px-4 py-2 rounded text-sm font-bold">Copiar</button>
          </div>
        </div>
      )}
    </div>
  );
}