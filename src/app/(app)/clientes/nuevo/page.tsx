'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/buttons/Button';
import Input from '@/components/buttons/Input';
import Toast from '@/components/cards/Toast';

type ToastState = {
  message: string;
  type: 'success' | 'error';
} | null;

export default function NuevoClientePage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [domain, setDomain] = useState('');
  const [wpUrl, setWpUrl] = useState('');
  const [wpUser, setWpUser] = useState('');
  const [wpAppPassword, setWpAppPassword] = useState('');
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState('');
  const [toast, setToast] = useState<ToastState>(null);

  const handleSubmit = async () => {
    if (!fullName || !domain || !wpUrl || !wpUser || !wpAppPassword) {
      setFormError('Todos los campos son obligatorios');
      return;
    }
    setCreating(true);
    setFormError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/api/clients', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ fullName, domain, wpUrl, wpUser, wpAppPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setToast({ message: 'Cliente creado correctamente', type: 'success' });
        setTimeout(() => router.push('/clientes'), 1500);
      } else {
        setFormError(data.message || 'Error al crear el cliente');
      }
    } catch {
      setFormError('Error al conectar con el servidor');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-1">Nuevo cliente</h1>
      <p className="text-gray-400 text-sm mb-8">Rellena los datos del cliente y sus credenciales de WordPress</p>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-lg">
        <div className="flex flex-col gap-4">
          <Input
            label="Nombre del cliente"
            placeholder="Nombre Apellido o Empresa"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <Input
            label="Dominio"
            placeholder="ejemplo.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          />

          <div className="border-t border-gray-800 pt-4 mt-2">
            <p className="text-gray-400 text-xs mb-4">Credenciales de WordPress</p>
            <div className="flex flex-col gap-4">
              <Input
                label="URL de WordPress"
                placeholder="https://ejemplo.com"
                value={wpUrl}
                onChange={(e) => setWpUrl(e.target.value)}
              />
              <Input
                label="Usuario de WordPress"
                placeholder="admin"
                value={wpUser}
                onChange={(e) => setWpUser(e.target.value)}
              />
              <Input
                label="Contraseña de aplicación"
                type="password"
                placeholder="xxxx xxxx xxxx xxxx"
                value={wpAppPassword}
                onChange={(e) => setWpAppPassword(e.target.value)}
              />
            </div>
          </div>

          {formError && <p className="text-red-400 text-xs">{formError}</p>}

          <div className="flex gap-3 mt-2">
            <Button variant="primary" onClick={handleSubmit} disabled={creating}>
              {creating ? 'Creando...' : 'Crear cliente'}
            </Button>
            <Button variant="secondary" onClick={() => router.push('/clientes')}>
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