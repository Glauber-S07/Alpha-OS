// components/PresetEditor.tsx
export default function PresetEditor({ ordemId, isOpen, onClose }: any) {
  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl border-l p-6 z-50">
      <h2 className="text-xl font-bold mb-4">Editar Produção #{ordemId}</h2>
      
      {/* Aqui entram seus Toggles e Inputs */}
      <div className="space-y-4">
        <label className="flex items-center gap-2">
          <input type="checkbox" className="w-5 h-5" /> 
          Chapa de Aço 5mm
        </label>
        
        <div className="mt-6 border-t pt-4">
          <h3 className="font-semibold">Materiais Extras</h3>
          <input className="border p-2 w-full rounded" placeholder="Nome do item" />
          <button className="bg-blue-500 text-white w-full mt-2 py-2 rounded">
            Adicionar Item
          </button>
        </div>
      </div>
      
      <button onClick={onClose} className="mt-10 text-gray-500 underline">Fechar</button>
    </div>
  );
}