import { forwardRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

// Adicionei 'pixCode' nos parâmetros dentro das chaves {}
export const TemplatePDF = forwardRef<HTMLDivElement, any>(({ ordem, valores, total, pixCode }, ref) => {
  
  // Se o pixCode estiver vazio, usa a chave padrão, senão usa o que você digitou
  const valorFinalPix = pixCode || "00020126360014BR.GOV.BCB.PIX0114SUACHAVEAQUI"; 

  return (
    <div ref={ref} className="p-4 bg-white text-black font-sans w-full max-w-[210mm] mx-auto">
      <div className="border-b pb-2 mb-4">
        <h1 className="text-xl font-bold">Relatório: {ordem.nome_cliente}</h1>
        <p className="text-sm">Serviço: {ordem.descricao_servico} | Prazo: {ordem.prazo_entrega}</p>
      </div>

      <table className="w-full text-sm text-left border-collapse mb-4">
        <thead>
          <tr className="border-b border-black">
            <th className="py-3">Item</th>
            <th className="py-2 text-center">Medida</th>
            <th className="py-2 text-right">Valor</th>
          </tr>
        </thead>
        <tbody>
          {(ordem.presets?.materiaisExtras ?? []).map((item: any) => (
            <tr key={item.id} className="border-b border-dashed border-gray-300">
              <td className="py-3">{item.nome}</td>
              <td className="py-2 text-center">-</td>
              <td className="py-2 text-right">{valores[item.id] ? `R$ ${valores[item.id].toFixed(2)}` : '-'}</td>
            </tr>
          ))}
          {Object.entries(ordem.presets?.medidas ?? {}).map(([key, value]) => (
            <tr key={key} className="border-b border-dashed border-gray-300">
              <td className="py-3">{key}</td>
              <td className="py-2 text-center">{value as string}</td>
              <td className="py-2 text-right">{valores[key] ? `R$ ${valores[key].toFixed(2)}` : '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-right border-t border-black pt-2 mb-4">
        <p className="text-lg font-bold">Total: R$ {total.toFixed(2)}</p>
      </div>

      <div className="flex flex-col items-center justify-center">
        <p className="font-bold text-sm">Pague com PIX</p>
        <div className="mt-1">
          {/* Aqui usamos o valorFinalPix que é dinâmico */}
          <QRCodeCanvas value={valorFinalPix} size={120} />
        </div>
        <p className="text-[10px] text-gray-500 mt-1 break-all text-center">{valorFinalPix}</p>
      </div>
    </div>
  );
});