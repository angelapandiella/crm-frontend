'use client';

import { useState } from 'react';
import Button from "@/components/buttons/Button";
import Input from "@/components/buttons/Input";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = { email: '', password: '' };
    if (!email) newErrors.email = 'El email es obligatorio';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'El email no es válido';
    if (!password) newErrors.password = 'La contraseña es obligatoria';
    else if (password.length < 6) newErrors.password = 'Mínimo 6 caracteres';
    setErrors(newErrors);
    return !newErrors.email && !newErrors.password;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      console.log('Respuesta del backend:', data);
console.log('Status:', res.status);
console.log('¿Tiene accessToken?', !!data.accessToken);
      if (data.accessToken) {
        console.log('Guardando token...');
        localStorage.setItem('token', data.access_Token);
        if (data.refreshToken) {
          localStorage.setItem('refresh_token', data.refresh_Token);
        }
        console.log('Redirigiendo...');
         window.location.href = '/dashboard';
      } else {
        setErrors({ email: '', password: 'Credenciales incorrectas' });
      }
    } catch {
      setErrors({ email: '', password: 'Error al conectar con el servidor' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-800">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg"></div>
          <span className="text-lg font-bold text-white">AgencyCRM</span>
        </div>
        <h1 className="text-2xl font-bold text-white mb-1">Bienvenida de nuevo</h1>
        <p className="text-gray-400 text-sm mb-6">Introduce tus credenciales para acceder</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Email"
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
          <Input
            label="Contraseña"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />
          <div className="mt-2">
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Entrando...' : 'Iniciar sesión'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}