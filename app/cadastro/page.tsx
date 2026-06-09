"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../src/lib/supabaseClient';

export default function CadastroPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSignUp = async () => {
  // O .trim() remove espaços acidentais no início ou fim
  const { error } = await supabase.auth.signUp({ 
    email: email.trim(), 
    password: password 
  });
  
  if (error) {
    alert(error.message);
  } else {
    alert("Cadastro realizado!");
    router.push('/login');
  }
};

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-2xl font-bold">Cadastro Alpha OS</h1>
      <input type="email" placeholder="Email" className="border p-2 rounded" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Senha" className="border p-2 rounded" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleSignUp} className="bg-green-600 text-white px-6 py-2 rounded">Cadastrar</button>
      <button onClick={() => router.push('/login')} className="text-sm text-gray-500 underline">Voltar ao Login</button>
    </div>
  );
}