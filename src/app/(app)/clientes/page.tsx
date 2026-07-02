'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Button from '@/components/buttons/Button';
import PageState from '@/components/cards/PageState';

type Client = {
  id: string;
  fullName: string;
  domain: string;
  isActive: boolean;
  createdAt: string;
};

export default function ClientesPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const fetchClients = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      const params = new URLSearchParams();
      if (search) params.set('q', search);

      const res = await fetch(`http://localhost:3001/api/clients?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setClients(data.items || []);
      else setError('No se pudieron cargar los clientes');
    } catch {
      setError('Error al conectar con el servidor');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  if (loading || error) return <PageState loading={loading} error={error} />;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-1">Clientes</h1>
      <p className="text-gray-400 text-sm mb-8">Gestión de clientes y proyectos SEO</p>

      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Buscar por nombre o dominio..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 max-w-xs"
        />
        <Link href="/clientes/nuevo">
          <Button variant="primary">+ Nuevo cliente</Button>
        </Link>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        {clients.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-8">No hay clientes todavía</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-gray-800">
                <th className="text-left pb-3">Nombre</th>
                <th className="text-left pb-3">Dominio</th>
                <th className="text-left pb-3">Estado</th>
                <th className="text-left pb-3">Creado</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                <tr key={client.id} className="border-b border-gray-800 text-gray-300">
                  <td className="py-3">
                    <Link href={`/clientes/${client.id}`} className="hover:text-indigo-400">
                      {client.fullName}
                    </Link>
                  </td>
                  <td className="py-3 text-indigo-400">{client.domain}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-lg text-xs ${
                      client.isActive
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {client.isActive ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="py-3">{new Date(client.createdAt).toLocaleDateString('es-ES')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}