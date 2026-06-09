"use client";
import { useState } from 'react';
import { supabase } from '../src/lib/supabaseClient';

export default function LandingPage() {
  const [formData, setFormData] = useState({ nome: '', telefone: '', descricao: '' });

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  const { error } = await supabase
    .from('ordens_servico')
    .insert([{ 
      nome_cliente: formData.nome,      // Nome da coluna no SQL
      telefone: formData.telefone,
      descricao_servico: formData.descricao, // Nome da coluna no SQL
      status: 'lead'
    }]);
  // ... resto do código igual
};

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-center">Solicitar Orçamento</h1>
        <input required placeholder="Nome" className="border p-3 rounded" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} />
        <input required placeholder="Telefone" className="border p-3 rounded" value={formData.telefone} onChange={e => setFormData({...formData, telefone: e.target.value})} />
        <textarea required placeholder="Breve descrição do serviço" className="border p-3 rounded" value={formData.descricao} onChange={e => setFormData({...formData, descricao: e.target.value})} />
        <button type="submit" className="bg-orange-600 text-white py-3 rounded font-bold">Enviar Pedido</button>
      </form>
    </div>
  );
}