// src/interfaces.ts

export interface Material {
  id: string;
  nome: string;
  preco_unitario: number; // Alterado de 'custo' para 'preco_unitario' conforme seu SQL
  unidade?: string;
  categoria?: string;
}

export interface EspecificacaoProducao {
  materiaisSelecionados: string[];
  materiaisExtras: Material[];
  medidas?: { [key: string]: string }; // Chave é o nome do item, valor é a medida
  observacoes: string;
  valorMateriais: number;
}

export interface OrdemServico {
  id: string;
  // Campos achatados conforme o banco de dados (sem o objeto cliente)
  nome_cliente: string;
  telefone: string;
  email: string;
  prazo_entrega: string;
  
  status: 'lead' | 'pendente_confirmacao' | 'aberta' | 'producao' | 'suspensa' | 'finalizada'; // <--- Adicione aqui
  // ... resto da interface
  descricao_servico: string; // Renomeado
  
  // Se você ainda quiser manter a lógica de presets, ela pode ficar, 
  // mas certifique-se de que o backend sabe lidar com isso (geralmente via JSONB)
 presets?: { 
    materiaisSelecionados?: string[]; 
    materiaisExtras?: Material[];      
    observacoes?: string;
    valorMateriais?: number;
    medidas?: { [key: string]: string };
  };
  
  valorFinal?: number;
  data_criacao: string; // Renomeado para coincidir com o SQL
  pago?: boolean; 
}

export interface Configuracoes {
  nomeEmpresa: string;
  chavePix: string;
}