'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Button from '@/components/buttons/Button';
import PageState from '@/components/cards/PageState';
import Toast from '@/components/cards/Toast';

type Client = {
  id: string;
  fullName: string;
  domain: string;
  isActive: boolean;
  createdAt: string;
  wpUrl: string;
  wpUser: string;
};

type ToastState = {
  message: string;
  type: 'success' | 'error';
} | null;

export default function ClienteDetallePage() {
  const { id } = useParams();
  const router = useRouter();
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<ToastState>(null);

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:3001/api/clients/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setClient(data);
        else setError('No se pudo cargar el cliente');
      } catch {
        setError('Error al conectar con el servidor');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchClient();
  }, [id]);

  const handleDeactivate = async () => {
    if (!confirm('¿Seguro que quieres desactivar este cliente?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/api/clients/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setToast({ message: 'Cliente desactivado correctamente', type: 'success' });
        setTimeout(() => router.push('/clientes'), 1500);
      } else {
        setToast({ message: 'Error al desactivar el cliente', type: 'error' });
      }
    } catch {
      setToast({ message: 'Error al conectar con el servidor', type: 'error' });
    }
  };

  if (loading || error) return <PageState loading={loading} error={error} />;

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
        <button onClick={() => router.push('/clientes')} className="hover:text-white">
          Clientes
        </button>
        <span>/</span>
        <span className="text-white">{client?.fullName}</span>
      </div>

      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-white">{client?.fullName}</h1>
            <span className={`px-2 py-1 rounded-lg text-xs ${
              client?.isActive
                ? 'bg-green-500/20 text-green-400'
                : 'bg-red-500/20 text-red-400'
            }`}>
              {client?.isActive ? 'Activo' : 'Inactivo'}
            </span>
          </div>
          <a
          href={`https://${client?.domain}`}
          target="_blank"
          rel="noopener noreferrer"
         className="text-indigo-400 text-sm hover:underline"
         >{client?.domain}</a>
        </div>
        <Button variant="danger" onClick={handleDeactivate}>
          Desactivar cliente
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-4">Información general</h2>
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-gray-500 text-xs mb-1">Nombre</p>
              <p className="text-gray-300 text-sm">{client?.fullName}</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">Dominio</p>
              <p className="text-gray-300 text-sm">{client?.domain}</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">URL WordPress</p>
              <p className="text-gray-300 text-sm">{client?.wpUrl}</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">Usuario WordPress</p>
              <p className="text-gray-300 text-sm">{client?.wpUser}</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">Creado</p>
              <p className="text-gray-300 text-sm">
                {client?.createdAt && new Date(client.createdAt).toLocaleDateString('es-ES')}
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => router.push(`/clientes/${id}/editar`)}>
            Editar cliente
          </Button>
          <Button variant="danger" onClick={handleDeactivate}>
            Desactivar cliente
          </Button>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-4">Acciones rápidas</h2>
          <div className="flex flex-col gap-3">
            <Button variant="secondary" onClick={() => router.push(`/clientes/${id}/seo`)}>
              Ver perfil SEO
            </Button>
            <Button variant="secondary" onClick={() => router.push(`/clientes/${id}/keywords`)}>
              Gestionar keywords
            </Button>
            <Button variant="secondary" onClick={() => router.push(`/clientes/${id}/articulos`)}>
              Ver artículos
            </Button> 
          </div>
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}