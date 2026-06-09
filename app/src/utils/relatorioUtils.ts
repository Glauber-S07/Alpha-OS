import { OrdemServico, EspecificacaoProducao } from "../interfaces"; 

export const gerarTextoRelatorio = (ordem: OrdemServico) => {
  const p = ordem.presets as EspecificacaoProducao | undefined;

  if (!p) return "Esta ordem não possui especificações de produção registradas.";

  // A MUDANÇA ESTÁ AQUI: Convertemos o objeto de medidas para uma lista legível
  const medidasTexto = p.medidas 
    ? Object.entries(p.medidas).map(([item, medida]) => `${item}: ${medida}`).join(' | ') 
    : 'Nenhuma';

  return `
    RELATÓRIO DE PRODUÇÃO - #${ordem.id.slice(-6)}
    Cliente: ${ordem.nome_cliente}
    ----------------------------------
    Materiais Selecionados: ${p.materiaisSelecionados?.join(', ') || 'Nenhum'}
    Materiais Extras: ${p.materiaisExtras?.map(m => m.nome).join(', ') || 'Nenhum'}
    Medidas: ${medidasTexto}
    Observações: ${p.observacoes || 'Nenhuma'}
  `;
};