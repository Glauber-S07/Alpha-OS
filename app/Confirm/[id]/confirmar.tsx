"use client";
import { useEffect, useState } from 'react';
import { supabase } from '../../src/lib/supabaseClient'; // Ajuste o caminho do seu client
import { useParams } from 'next/navigation';

export default function ConfirmarOS() {
  const params = useParams();
  const id = params?.id as string;
  const [os, setOs] = useState<any>(null);
  const [confirmado, setConfirmado] = useState(false);

  useEffect(() => {
    if (id) {
      supabase.from('ordens_servico')
        .select('*')
        .eq('id', id)
        .single()
        .then(({ data }) => setOs(data));
    }
  }, [id]);

  const handleConfirmar = async () => {
    const { error } = await supabase
      .from('ordens_servico')
      .update({ status: 'aberta' }) // Aqui a OS "nasce" oficialmente
      .eq('id', id);

    if (!error) setConfirmado(true);
  };

  if (!os) return <div>Carregando proposta...</div>;
  if (confirmado) return <div>Sucesso! Serviço confirmado.</div>;

  return (
    <div className="p-8">
      <h1>Confirmação de Serviço</h1>
      <p>Serviço: {os.descricao_servico}</p>
      <button onClick={handleConfirmar} className="bg-green-600 text-white p-4">
        CONFIRMAR
      </button>
    </div>
  );
}