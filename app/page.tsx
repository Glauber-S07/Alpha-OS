"use client";
import { useState, useEffect } from 'react';
import { supabase } from './src/lib/supabaseClient';
import Sidebar from './components/Sidebar';
import CreateOSForm from './components/CreateOSForm';
import ClientBoard from './components/ClientBoard';
import ServicesBoard from './components/ServicesBoard';
import ProductionBoard from './components/ProductionBoard';
import { OrdemServico } from './src/interfaces';
import ReportsBoard from './components/ReportsBoard';
import ConfigBoard from './components/ConfigBoard';


export default function Home() {
  const [view, setView] = useState('ordens');
  const [client, setClient] = useState<OrdemServico[]>([]);
  const [services, setServices] = useState<OrdemServico[]>([]);
  const [loading, setLoading] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [ordemParaEditar, setOrdemParaEditar] = useState<OrdemServico | null>(null);
  const [todasOrdens, setTodasOrdens] = useState<OrdemServico[]>([]);



    const handleUpdateOS = async (id: string, novosDados: any) => {
  setLoading(true);
  const { error } = await supabase
    .from('ordens_servico')
    .update(novosDados)
    .eq('id', id);
  
  if (!error) {
    await fetchData(); // Recarrega a tela
    setIsEditModalOpen(false); // Fecha o modal
  } else {
    alert("Erro ao salvar: " + error.message);
  }
  setLoading(false);
};

  const handleSuspenderOS = async (id: string) => {
  setLoading(true);
  const { error } = await supabase
    .from('ordens_servico')
    .update({ status: 'suspensa' })
    .eq('id', id);

  if (!error) {
    await fetchData();
    setIsEditModalOpen(false);
  }
  setLoading(false);
};

// Função para excluir
const handleExcluirOS = async (id: string) => {
  if (!confirm("Tem certeza que deseja excluir esta OS? Esta ação não pode ser desfeita.")) return;
  
  setLoading(true);
  const { error } = await supabase
    .from('ordens_servico')
    .delete()
    .eq('id', id);

  if (!error) {
    await fetchData();
    setIsEditModalOpen(false);
  }
  setLoading(false);
};

const handleReativarOS = async (id: string) => {
  setLoading(true);
  const { error } = await supabase
    .from('ordens_servico')
    .update({ status: 'aberta' })
    .eq('id', id);

  if (!error) {
    await fetchData();
    setIsEditModalOpen(false);
  }
  setLoading(false);
};

  const handleOpenEdit = (ordem: OrdemServico) => {
  setOrdemParaEditar(ordem);
  setIsEditModalOpen(true);
  };

  const STATUS_LABELS: Record<string, string> = {
  'aberta': 'Aberta',
  'producao': 'Em Produção', // Aqui você coloca o acento
  'suspensa': 'Suspensa',
  'finalizada' : 'Finalizada',
  'pendente_confirmacao': 'Pendente Confirmação'
};

  // 1. Função de busca unificada
 const fetchData = async () => {
  const { data } = await supabase.from('ordens_servico').select('*');
  if (data) {
    setClient(data.filter(o => o.status === 'pendente_confirmacao'));
    
    // REMOVA 'concluido' desta lista
    const statusPermitidos = ['aberta', 'suspensa', 'producao', 'finalizada']; 
    
    setServices(data.filter(o => statusPermitidos.includes(o.status))); 
  }
};
  useEffect(() => {
    fetchData();
  }, []);

  // 2. HANDLERS (Com recarregamento de dados)
  const handleAceitar = async (id: string) => {
    setLoading(true);
    const { error } = await supabase.from('ordens_servico').update({ status: 'aberta' }).eq('id', id);
    if (!error) {
      await fetchData(); // Recarrega tudo para mover o card
    }
    setLoading(false);
  };

  const handleRejeitar = async (id: string) => {
    await supabase.from('ordens_servico').delete().eq('id', id);
    await fetchData(); // Recarrega tudo
  };

  return (
    <div className="flex h-screen p-4 gap-4 bg-[#e0e0e0] border overflow-y-auto no-scrollbar">
      <Sidebar view={view} setView={setView} />
      <main className="flex-1 p-6 border border-gray-300 rounded-2xl bg-[#f9f9f9] shadow-sm overflow-y-auto no-scrollbar">
        
        {/* Passamos fetchData para o onSave do formulário */}
        {view === 'createOS' && (<CreateOSForm onSave={fetchData} />)}

        {view === 'leads' && (
          <ClientBoard clients={client} onAceitar={handleAceitar} onRejeitar={handleRejeitar} />
        )}
        
       {view === 'ordens' && (
          <ServicesBoard 
            // Adicionamos 'producao' aqui para que ele apareça na tela de ordens
            ordens={services.filter(s => 
              s.status === 'aberta' || 
              s.status === 'suspensa' || 
              s.status === 'producao'
            )} 
            onEdit={(ordem) => {
              setOrdemParaEditar(ordem);
              setIsEditModalOpen(true);
            }} 
          />
        )}
        {view === 'production' && (
            <ProductionBoard 
              ordem={null}
              listaOrdens={services.filter(s => s.status === 'aberta' || s.status === 'producao')}
              // A mágica acontece aqui: usamos a função que você já tinha pronta
              onSave={async (ordemAtualizada: OrdemServico) => {
                // Se a ordem estava 'aberta', mudamos para 'producao' automaticamente
                const statusFinal = ordemAtualizada.status === 'aberta' ? 'producao' : ordemAtualizada.status;
                
                await handleUpdateOS(ordemAtualizada.id, { 
                  ...ordemAtualizada, 
                  status: statusFinal 
                });
              }}
            />
          )}
        
        {view === 'relatorios' && (
  <ReportsBoard 
    // Filtro para mostrar APENAS o que foi finalizado ou concluído
    listaOrdens={services.filter(s => s.status === 'producao')} 
  />
)}
        {isEditModalOpen && ordemParaEditar && (
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-[500px] shadow-xl flex flex-col gap-4 border">
              <h2 className="text-xl font-bold border-b pb-2">Editar Ordem: {ordemParaEditar.nome_cliente}</h2>
              
              <div className="flex flex-col gap-3">
                <input id="editNome" placeholder='Nome do Cliente' defaultValue={ordemParaEditar.nome_cliente} className="border p-2 rounded" />
                <input id="editTel" placeholder='Nome do Serviço' defaultValue={ordemParaEditar.telefone} className="border p-2 rounded" />
                <textarea id="editDesc" placeholder='Descrição do Serviço' defaultValue={ordemParaEditar.descricao_servico} className="border p-2 rounded h-24" />
              </div>

              <label className="text-xs font-bold text-gray-500">Prazo de Entrega</label>
<input 
  type="date" 
  id="editPrazo" 
  defaultValue={ordemParaEditar.prazo_entrega} 
  className="border p-2 rounded" 
/>

<div className="flex gap-2 justify-end mt-4">
  {/* Botão Condicional: Suspender ou Reativar */}
  {ordemParaEditar.status === 'suspensa' ? (
    <button 
      onClick={() => handleReativarOS(ordemParaEditar.id)}
      className="bg-green-600 text-white px-4 py-2 rounded"
    >
      Reativar
    </button>
  ) : (
    <button 
      onClick={() => handleSuspenderOS(ordemParaEditar.id)}
      className="bg-yellow-600 text-white px-4 py-2 rounded"
    >
      Suspender
    </button>
  )}

  <button 
    onClick={() => handleExcluirOS(ordemParaEditar.id)}
    className="bg-red-600 text-white px-4 py-2 rounded"
  >
    Excluir
  </button>
  
  <button 
    onClick={() => {
      // AQUI ESTÁ A CORREÇÃO: Colocamos tudo dentro do mesmo objeto
      const dados = {
        nome_cliente: (document.getElementById('editNome') as HTMLInputElement).value,
        telefone: (document.getElementById('editTel') as HTMLInputElement).value,
        descricao_servico: (document.getElementById('editDesc') as HTMLTextAreaElement).value,
        prazo_entrega: (document.getElementById('editPrazo') as HTMLInputElement).value // Adicionado aqui
      };
      handleUpdateOS(ordemParaEditar.id, dados);
    }}
    className="bg-blue-600 text-white px-4 py-2 rounded"
  >
    Salvar
  </button>
</div>

    </div>
  </div>
)}
      
        {view === 'configuracoes' && <ConfigBoard />}

      </main>
    </div>
  );
}