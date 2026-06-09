import { useState } from "react";

export default function ConfigBoard() {
  const [nomeEmpresa, setNomeEmpresa] = useState("Serralheria Alpha");
  const [chavePix, setChavePix] = useState("");
  const [temaCor, setTemaCor] = useState("orange");

  const handleSaveConfig = () => {
    // Aqui viria a lógica de persistência (Banco de Dados/LocalStorage)
    console.log("Configurações salvas:", { nomeEmpresa, chavePix, temaCor });
    alert("Configurações atualizadas com sucesso!");
  };

  return (
    <div className="w-full h-full bg-white p-8 rounded-2xl shadow-sm border overflow-y-auto no-scrollbar">
      <h2 className="text-2xl font-bold mb-8 text-gray-800">Configurações do Sistema</h2>

      <div className="max-w-2xl space-y-8">
        {/* Dados da Empresa */}
        <section>
          <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Identidade</h3>
          <div className="grid gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Nome da Serralheria</label>
              <input 
                type="text" 
                value={nomeEmpresa}
                onChange={(e) => setNomeEmpresa(e.target.value)}
                className="w-full p-3 border rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* Financeiro */}
        <section>
          <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Financeiro (PIX)</h3>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Chave PIX (Relatórios)</label>
            <input 
              type="text" 
              value={chavePix}
              onChange={(e) => setChavePix(e.target.value)}
              className="w-full p-3 border rounded-lg font-mono"
              placeholder="Digite sua chave PIX aqui"
            />
          </div>
        </section>

        {/* Preferências Visuais */}
        <section>
          {/* <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Preferências</h3>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Cor do Tema</label>
            <div className="flex gap-4">
              {['orange', 'blue', 'gray'].map((cor) => (
                <button
                  key={cor}
                  onClick={() => setTemaCor(cor)}
                  className={`w-10 h-10 rounded-full border-4 ${temaCor === cor ? 'border-black' : 'border-transparent'} bg-${cor}-500`}
                />
              ))}
            </div>
          </div> */}
        </section>

        <button 
          onClick={handleSaveConfig}
          className="bg-gray-800 text-white px-8 py-3 rounded-lg font-bold hover:bg-black transition-colors"
        >
          Salvar Alterações
        </button>
      </div>
    </div>
  );
}