"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../src/lib/supabaseClient'; // Ajustado para subir dois níveis (app/login)

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      alert("Erro ao entrar: " + error.message);
    } else {
      router.push('/');
      router.refresh();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-6 bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-200 w-80 flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-center text-gray-800">Alpha OS</h1>
        
        <input 
          type="email" 
          placeholder="Email" 
          className="border p-3 rounded-lg w-full" 
          onChange={(e) => setEmail(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="Senha" 
          className="border p-3 rounded-lg w-full" 
          onChange={(e) => setPassword(e.target.value)} 
        />
        
        <button 
          onClick={handleLogin} 
          className="bg-orange-600 text-white py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors"
        >
          Entrar
        </button>

        <div className="text-center text-sm text-gray-600">
          Não tem uma conta?{' '}
          <button 
            onClick={() => router.push('/cadastro')} 
            className="text-orange-600 font-semibold underline"
          >
            Cadastre-se
          </button>
        </div>
      </div>
    </div>
  );
}