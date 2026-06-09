// src/data/mockLeads.ts
import { OrdemServico } from "./interfaces";

export const initialLeads: OrdemServico[] = [
  {
    id: "OR-001",
    cliente: { nome: "Metalúrgica Silva", telefone: "11999999999", email: "contato@silva.com" },
    status: "lead",
    descricao: "Portão basculante com motor",
    presets: { 
      materiaisSelecionados: [], // Adicionado
      materiaisExtras: [], 
      observacoes: "",
      valorMateriais: 0          // Adicionado
    },
    valorFinal: 0,
    dataCriacao: "2026-05-23"
  }
];