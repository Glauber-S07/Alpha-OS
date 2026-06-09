"use client"; 
import { supabase } from '../src/lib/supabaseClient';
import { useRouter } from 'next/navigation';

export default function Sidebar({ view, setView }: { view: string, setView: (v: string) => void }) {
  const router = useRouter();

  const menuItems = [
    { id: 'createOS', label:'Criar OS'},
    { id: 'leads', label: 'Clientes' },
    { id: 'ordens', label: 'Ordens de Serviço' },
    { id: 'production', label: 'Produção' },
    { id: 'relatorios', label: 'Relatórios' },
    { id: 'configuracoes', label: 'Configurações' }
  ];

const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) {
      router.push('./login'); // Agora funciona porque a pasta app/login existe!
    }
  };
  return (
    <aside className="w-64 bg-[#f9f9f9] rounded-2xl border border-gray-300 p-6 flex flex-col justify-between shadow-sm">
      <div>
        <h1 className="font-bold text-xl mb-8 text-[#1e1e1e]">Serralheria Alpha</h1>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${
                view === item.id ? 'bg-[#d97706] text-white shadow-md' : 'text-[#1e1e1e] hover:bg-gray-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      
      <button 
        onClick={handleLogout}
        className="w-full text-left px-4 py-3 rounded-lg font-medium text-red-600 hover:bg-red-50 transition-all"
      >
        Sair
      </button>
    </aside>
  );
}