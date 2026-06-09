import { useState, useEffect } from "react";
import { OrdemServico } from "../src/interfaces";
import { gerarTextoRelatorio } from "../src/utils/relatorioUtils";

interface Props {
  ordem: OrdemServico | null;
  listaOrdens: OrdemServico[];
  onSave: (ordem: OrdemServico) => void;
}

export default function ProductionBoard({ ordem, listaOrdens, onSave }: Props) {
  
  const CheckboxComDimensional = ({ label, isChecked, onToggle, valorDim, onUpdateDim }: any) => (
  <div className="flex items-center gap-1 py-1 border-b border-gray-50 last:border-0 shrink-0">
    <input 
      type="checkbox" 
      checked={isChecked} 
      onChange={onToggle} 
      className="w-4 h-4 rounded text-orange-600 cursor-pointer" 
    />
    <span className="text-xs text-gray-700 flex-2">{label}</span>
    
    {isChecked && onUpdateDim && (
      <input 
        type="text" 
        placeholder="Medida..." 
        // Use defaultValue se o valor estiver pulando, ou mantenha o value assim:
        defaultValue={valorDim || ""} 
        // Use onBlur para salvar apenas quando sair do campo, evitando re-render a cada letra
        onBlur={(e) => onUpdateDim(e.target.value)}
        className="w-32 h-[16px] p-1 text-[10px] border rounded bg-gray-50 focus:border-orange-500 outline-none"
      />
    )}
  </div>
);

const handleUpdateMedida = (item: string, novaMedida: string) => {
  setLocalOrdem((prev: any) => {
    if (!prev) return null;
    const medidasAtuais = prev.presets?.medidas || {};
    return {
      ...prev,
      presets: {
        ...(prev.presets || {}),
        medidas: {
          ...medidasAtuais,
          [item]: novaMedida
        }
      }
    };
  });
};

const [textoMaterialExtra, setTextoMaterialExtra] = useState("");
// 2. No seu JSX, substitua o bloco que você vai remover por um input simples:
<div className="bg-gray-50 p-4 border rounded-lg">
  <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">
    Material Específico (opcional)
  </label>
  <input 
    type="text" 
    value={textoMaterialExtra} 
    onChange={(e) => setTextoMaterialExtra(e.target.value)} 
    className="w-full p-2 border rounded-lg text-sm" 
    placeholder="Ex: Tinta spray, lixa..." 
  />
</div>

useEffect(() => {
  console.log("Ordem carregada:", ordem);
  setLocalOrdem(ordem);
}, [ordem]);

const handleRealizarProducao = async () => {
  if (!localOrdem) return;

  // 1. Prepara o objeto com o status de produção
  const ordemParaSalvar = {
    ...localOrdem,
    status: 'producao' as const, // Força a atualização do status
    presets: {
      ...localOrdem.presets,
      // Inclui o material extra digitado no input de texto, se existir
      materiaisExtras: novoItemNome 
        ? [...(localOrdem.presets?.materiaisExtras || []), { id: Date.now().toString(), nome: novoItemNome, preco_unitario: 0 }]
        : localOrdem.presets?.materiaisExtras || []
    }
  };

  // 2. Salva no banco (onSave deve atualizar a lista global de ordens)
  await onSave(ordemParaSalvar);

  // 3. Feedback visual (opcional)
  alert("Produção iniciada com sucesso!");
  
  // A "próxima página" (o seu componente de Relatórios) lerá esse status 'producao'
};

const handleGerarRelatorio = async () => {
  if (!localOrdem) return;

  // Criamos o objeto consolidado
  const ordemParaRelatorio = {
    ...localOrdem,
    status: 'producao' as const, // Marca como concluído para aparecer na outra página
    presets: {
      ...localOrdem.presets,
      // Se você tinha um input de texto simples, pode salvá-lo aqui:
      materialExtra: novoItemNome, 
      observacoes: localOrdem.presets?.observacoes || ""
    }
  };

  // 1. Salva no banco de dados para persistir os dados
  await onSave(ordemParaRelatorio);

  // 2. Opcional: Feedback para o usuário
  alert("Relatório gerado e enviado para a seção de Relatórios!");
};

  const ordensParaProducao = listaOrdens.filter(o => o.status === 'aberta' || o.status === 'producao');

  const [localOrdem, setLocalOrdem] = useState<OrdemServico | null>(ordem);
  const [novoItemNome, setNovoItemNome] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
const SECOES_SUPERIORES = [
  { titulo: "Metais", itens: ['Ferro', 'Aço Galvanizado', 'Aço Inox', 'Aço Carbono', 'Alumínio'], comMedida: false },
  { titulo: "Perfis", itens: ['Metalon Retangular', 'Metalon Quadrado', 'Tubo Redondo', 'Cantoneira', 'Perfil U', 'Perfil T', 'Perfil Z'], comMedida: true },
  { titulo: "Chapas", itens: ['Chapa Lisa', 'Chapa Xadrez', 'Chapa Expandida', 'Chapa Aço Corten', 'Chapa Perfurada'], comMedida: true }
];

const SECOES_INFERIORES = [
  { titulo: "Vigas", itens: ['Viga I', 'Viga H', 'Viga U', 'Viga W'], comMedida: true },
  { titulo: "Componentes", itens: ['Rodízios', 'Trilhos', 'Dobradiças', 'Fechaduras', 'Trincos', 'Motores'], comMedida: true },
  { titulo: "Acabamento", itens: ['Zarcão', 'Pintura Eletrostática', 'Pintura Automotiva', 'Galvanização', 'Polimento'], comMedida: false }
];

  const handleToggleMaterial = (item: string) => {
  if (!localOrdem) return;

  const selecionados = localOrdem.presets?.materiaisSelecionados || [];
  
  // Se já está marcado, remove. Se não está, adiciona.
  const novoMateriais = selecionados.includes(item) 
    ? selecionados.filter(i => i !== item)
    : [...selecionados, item];

  setLocalOrdem({
    ...localOrdem,
    presets: {
      ...localOrdem.presets,
      materiaisSelecionados: novoMateriais
    }
  });
};
  
  useEffect(() => {
    setLocalOrdem(ordem);
  }, [ordem]);

  const handleAddExtraItem = () => {
    if (!localOrdem) return;
    
    // Corrigido: Usando preco_unitario e garantindo que o array de extras exista
    const novoMaterial = { id: Date.now().toString(), nome: novoItemNome, preco_unitario: 0 };
    
    setLocalOrdem({
    ...localOrdem,
          presets: { 
            // Garantimos que todos os campos obrigatórios existam, usando [] ou 0 se forem undefined
            materiaisSelecionados: localOrdem.presets?.materiaisSelecionados ?? [],
            materiaisExtras: [...(localOrdem.presets?.materiaisExtras ?? []), novoMaterial],
            observacoes: localOrdem.presets?.observacoes ?? '',
            valorMateriais: localOrdem.presets?.valorMateriais ?? 0
          }
        })
    setNovoItemNome("");
  };

  return (
    <div className="w-full h-full bg-white p-6 rounded-2xl shadow-sm border overflow-y-auto no-scrollbar">
      <h2 className="text-xl font-bold mb-6">Painel de Produção</h2>

      {/* 1. LINHA DO DROPDOWN */}
      <div className="flex items-end gap-3 mb-6">
        <div className="relative w-[600px]">
          <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Selecionar Ordem</label>
          <div onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="w-full p-3 border rounded-lg bg-white font-bold cursor-pointer flex justify-between items-center hover:border-orange-500 transition-colors">
            {localOrdem ? `${localOrdem.nome_cliente} - #${localOrdem.id.slice(-6)}` : "Selecione uma ordem..."}
            <span className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}>▼</span>
          </div>

          {isDropdownOpen && (
  <div className="absolute z-50 w-full mt-2 bg-white border rounded-lg shadow-xl max-h-[300px] overflow-y-auto border-gray-200">
    {ordensParaProducao.map(o => (
      <div 
        key={o.id} 
        onClick={() => { 
          setLocalOrdem(o); 
          setIsDropdownOpen(false); 
        }} 
        className="p-3 hover:bg-orange-50 cursor-pointer border-b last:border-b-0"
      >
        <div className="font-bold text-sm text-gray-800">{o.nome_cliente}</div>
        <div className="text-xs text-gray-500">ID: #{o.id.slice(-6)} | Status: {o.status}</div>
      </div>
    ))}
    {ordensParaProducao.length === 0 && <div className="p-3 text-sm text-gray-400">Nenhuma OS em produção.</div>}
  </div>
)}
        </div>

        <button 
  onClick={handleRealizarProducao} // Agora ele está conectado!
  className="h-[48px] px-6 bg-gray-800 text-white rounded-lg font-bold hover:bg-black transition-colors"
>
  Realizar Produção
</button>
      </div>

      {/* 2. QUADRO DE PRESETS */}
      <div className="border border-gray-200 rounded-xl p-6 bg-white shadow-sm min-h-[500px]">
        <h3 className="font-bold text-lg mb-6 text-gray-800">Especificações de Produção</h3>
        
      <div className="space-y-6">
  {/* Grid de 4 colunas para as especificações técnicas */}
  <div className="space-y-6">
  {/* Linha Superior: Metais, Perfis, Chapas */}
  <div className="grid grid-cols-3 gap-6">
    {SECOES_SUPERIORES.map((secao) => (
      <div key={secao.titulo}>
        <h4 className="font-bold text-[11px] uppercase text-orange-600 mb-3 border-b">{secao.titulo}</h4>
       {secao.itens.map((item) => (
  <CheckboxComDimensional 
    key={item} 
    label={item} 
    // O segredo está aqui: o checkbox só fica marcado se o item estiver no estado local
    isChecked={localOrdem?.presets?.materiaisSelecionados?.includes(item) || !!localOrdem?.presets?.medidas?.[item]}
    onToggle={() => handleToggleMaterial(item)}
    valorDim={localOrdem?.presets?.medidas?.[item]}
    onUpdateDim={
  (secao.titulo !== "Metais" && 
   secao.titulo !== "Acabamento" && 
   item !== "Motores" && 
   secao.comMedida) 
   ? (val: string) => handleUpdateMedida(item, val) 
   : undefined
}
  />
))}
      </div>
    ))}
  </div>

  {/* Linha Inferior: Vigas, Componentes, Acabamento */}
 <div className="grid grid-cols-3 gap-6 pt-4 border-t">
  {SECOES_INFERIORES.map((secao) => (
    <div key={secao.titulo}>
      <h4 className="font-bold text-[11px] uppercase text-orange-600 mb-3 border-b">{secao.titulo}</h4>
      {secao.itens.map((item) => {
  // Regra de Ouro: O input só existe se for permitido (comMedida) E não for Motores
  const permiteMedida = secao.comMedida && item !== 'Motores';
  
  return (
    <CheckboxComDimensional 
      key={item} 
      label={item} 
      isChecked={!!localOrdem?.presets?.materiaisSelecionados?.includes(item) || !!localOrdem?.presets?.medidas?.[item]}
      onToggle={() => handleToggleMaterial(item)}
      valorDim={localOrdem?.presets?.medidas?.[item]}
      // Se não permitir medida, passamos undefined e o componente esconde o input
      onUpdateDim={permiteMedida ? (val: string) => handleUpdateMedida(item, val) : undefined}
    />
  );
})}
    </div>
  ))}
</div>
</div>
          {/* Campo Extra */}
          <div className="bg-gray-50 p-4 border-dashed border-2 rounded-lg">
            <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Acrescentar material específico</label>
            <div className="flex gap-2">
              <input type="text" value={novoItemNome} onChange={(e) => setNovoItemNome(e.target.value)} className="flex-1 p-2 border rounded-lg text-sm" placeholder="Ex: Tinta spray..." />
            </div>
          </div>

          {/* Observações */}
          <label className="block text-sm font-medium">Observações da Produção</label>
          <textarea 
            className="w-full border rounded-lg p-3 h-20 text-sm"
            value={localOrdem?.presets?.observacoes ?? ""}
            onChange={(e) => {
              if (localOrdem) {
                setLocalOrdem({ ...localOrdem, presets: { ...localOrdem.presets, observacoes: e.target.value } as any });
              }
            }}
          />

          <button 
  onClick={async () => {
    if (!localOrdem) return;
    
    // Atualiza o objeto com o novo material antes de salvar
    const ordemAtualizada = {
      ...localOrdem,
      presets: {
        ...localOrdem.presets,
        materiaisExtras: novoItemNome 
          ? [...(localOrdem.presets?.materiaisExtras || []), { id: Date.now().toString(), nome: novoItemNome, preco_unitario: 0 }]
          : localOrdem.presets?.materiaisExtras || []
      }
    };
    
    await onSave(ordemAtualizada);
    alert("Relatório preparado com sucesso!");
  }} 
  className="w-full bg-orange-600 text-white py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors"
>
  Gerar Relatório
</button>
      </div>
      </div>
    </div>
  );}