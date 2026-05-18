'use client';

import { useState, useEffect } from 'react';
import PageState from '@/components/cards/PageState';

type User = {
  id: string;
  email: string;
  role: string;
  createdAt: string;
};

export default function PerfilPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:3001/api/users/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setUser(data);
        else setError('No se pudo cargar el perfil');
      } catch {
        setError('Error al conectar con el servidor');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading || error) return <PageState loading={loading} error={error} />;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-1">Mi perfil</h1>
      <p className="text-gray-400 text-sm mb-8">Información de tu cuenta</p>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-lg">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
            {user?.email?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="text-white font-medium">{user?.email}</p>
            <span className={`px-2 py-1 rounded-lg text-xs ${
              user?.role === 'ADMIN'
                ? 'bg-indigo-500/20 text-indigo-400'
                : 'bg-gray-500/20 text-gray-400'
            }`}>
              {user?.role}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-gray-800 pt-4">
          <div>
            <p className="text-gray-500 text-xs mb-1">Email</p>
            <p className="text-gray-300 text-sm">{user?.email}</p>
          </div>
          <div>
            <p className="text-gray-500 text-xs mb-1">Rol</p>
            <p className="text-gray-300 text-sm">{user?.role}</p>
          </div>
          <div>
            <p className="text-gray-500 text-xs mb-1">Miembro desde</p>
            <p className="text-gray-300 text-sm">
              {user?.createdAt && new Date(user.createdAt).toLocaleDateString('es-ES')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}