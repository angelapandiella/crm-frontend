'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Button from '@/components/buttons/Button';
import Input from '@/components/buttons/Input';
import Toast from '@/components/cards/Toast';
import PageState from '@/components/cards/PageState';

type ToastState = {
  message: string;
  type: 'success' | 'error';
} | null;

export default function EditarClientePage() {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const [fullName, setFullName] = useState('');
  const [domain, setDomain] = useState('');
  const [wpUrl, setWpUrl] = useState('');
  const [wpUser, setWpUser] = useState('');
  const [wpAppPassword, setWpAppPassword] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:3001/api/clients/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) {
          setFullName(data.fullName);
          setDomain(data.domain);
          setWpUrl(data.wpUrl);
          setWpUser(data.wpUser);
        } else {
          setError('No se pudo cargar el cliente');
        }
      } catch {
        setError('Error al conectar con el servidor');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchClient();
  }, [id]);

  const handleSave = async () => {
    if (!fullName || !domain || !wpUrl || !wpUser) {
      setFormError('Los campos nombre, dominio, URL y usuario son obligatorios');
      return;
    }
    setSaving(true);
    setFormError('');
    try {
      const token = localStorage.getItem('token');
      const body: Record<string, string> = { fullName, domain, wpUrl, wpUser };
      if (wpAppPassword) body.wpAppPassword = wpAppPassword;

      const res = await fetch(`http://localhost:3001/api/clients/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.ok) {
        setToast({ message: 'Cliente actualizado correctamente', type: 'success' });
        setTimeout(() => router.push(`/clientes/${id}`), 1500);
      } else {
        setFormError(data.message || 'Error al actualizar el cliente');
      }
    } catch {
      setFormError('Error al conectar con el servidor');
    } finally {
      setSaving(false);
    }
  };

  if (loading || error) return <PageState loading={loading} error={error} />;

  return (
    <div className="p-8">
      <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
        <button onClick={() => router.push('/clientes')} className="hover:text-white">Clientes</button>
        <span>/</span>
        <button onClick={() => router.push(`/clientes/${id}`)} className="hover:text-white">{fullName}</button>
        <span>/</span>
        <span className="text-white">Editar</span>
      </div>

      <h1 className="text-2xl font-bold text-white mb-1">Editar cliente</h1>
      <p className="text-gray-400 text-sm mb-8">Modifica los datos del cliente</p>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-lg">
        <div className="flex flex-col gap-4">
          <Input
            label="Nombre del cliente"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <Input
            label="Dominio"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          />

          <div className="border-t border-gray-800 pt-4 mt-2">
            <p className="text-gray-400 text-xs mb-4">Credenciales de WordPress</p>
            <div className="flex flex-col gap-4">
              <Input
                label="URL de WordPress"
                value={wpUrl}
                onChange={(e) => setWpUrl(e.target.value)}
              />
              <Input
                label="Usuario de WordPress"
                value={wpUser}
                onChange={(e) => setWpUser(e.target.value)}
              />
              <Input
                label="Nueva contraseña de aplicación"
                type="password"
                placeholder="Dejar vacío para no cambiarla"
                value={wpAppPassword}
                onChange={(e) => setWpAppPassword(e.target.value)}
              />
            </div>
          </div>

          {formError && <p className="text-red-400 text-xs">{formError}</p>}

          <div className="flex gap-3 mt-2">
            <Button variant="primary" onClick={handleSave} disabled={saving}>
              {saving ? 'Guardando...' : 'Guardar cambios'}
            </Button>
            <Button variant="secondary" onClick={() => router.push(`/clientes/${id}`)}>
              Cancelar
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