'use client';

import { useState, useEffect } from 'react';
import PageState from '@/components/cards/PageState';
import Toast from '@/components/cards/Toast';
import Button from '@/components/buttons/Button';
import Input from '@/components/buttons/Input';

type User = {
  id: string;
  email: string;
  fullName: string;
  role: string;
  isActive: boolean;
  lastLogin: string | null;
  createdAt: string;
};

type ToastState = {
  message: string;
  type: 'success' | 'error';
} | null;

export default function PerfilPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<ToastState>(null);

  const [editMode, setEditMode] = useState(false);
  const [editEmail, setEditEmail] = useState('');
  const [editFullName, setEditFullName] = useState('');
  const [saving, setSaving] = useState(false);

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [changingPassword, setChangingPassword] = useState(false);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/api/users/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        const userData = Array.isArray(data) ? data[0] : data;
        setUser(userData);
        setEditEmail(userData.email);
        setEditFullName(userData.fullName);
      } else {
        setError('No se pudo cargar el perfil');
      }
    } catch {
      setError('Error al conectar con el servidor');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/api/users/me', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ email: editEmail, fullName: editFullName }),
      });
      if (res.ok) {
        setToast({ message: 'Perfil actualizado correctamente', type: 'success' });
        setEditMode(false);
        fetchProfile();
      } else {
        const data = await res.json();
        setToast({ message: data.message || 'Error al actualizar el perfil', type: 'error' });
      }
    } catch {
      setToast({ message: 'Error al conectar con el servidor', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword) {
      setPasswordError('Todos los campos son obligatorios');
      return;
    }
    setChangingPassword(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/api/users/me/password', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      if (res.status === 204) {
        setToast({ message: 'Contraseña cambiada. Vuelve a iniciar sesión.', type: 'success' });
        setShowPasswordModal(false);
        localStorage.removeItem('token');
        localStorage.removeItem('refresh_token');
        setTimeout(() => {
          window.location.href = '/login';
        }, 1500);
      } else {
        const data = await res.json();
         console.log('Status perfil:', res.status);
         console.log('Data perfil:', data);
        setPasswordError(data.message || 'Error al cambiar la contraseña');
      }
    } catch {
      setPasswordError('Error al conectar con el servidor');
    } finally {
      setChangingPassword(false);
    }
  };

  if (loading || error) return <PageState loading={loading} error={error} />;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-1">Mi perfil</h1>
      <p className="text-gray-400 text-sm mb-8">Información de tu cuenta</p>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-lg">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
            {user?.fullName?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="text-white font-medium">{user?.fullName}</p>
            <span className={`px-2 py-1 rounded-lg text-xs ${
              user?.role === 'ADMIN'
                ? 'bg-indigo-500/20 text-indigo-400'
                : 'bg-gray-500/20 text-gray-400'
            }`}>
              {user?.role}
            </span>
          </div>
        </div>

        {!editMode ? (
          <div className="flex flex-col gap-4 border-t border-gray-800 pt-4">
            <div>
              <p className="text-gray-500 text-xs mb-1">Nombre</p>
              <p className="text-gray-300 text-sm">{user?.fullName}</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">Email</p>
              <p className="text-gray-300 text-sm">{user?.email}</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">Miembro desde</p>
              <p className="text-gray-300 text-sm">
                {user?.createdAt && new Date(user.createdAt).toLocaleDateString('es-ES')}
              </p>
            </div>
            {user?.lastLogin && (
              <div>
                <p className="text-gray-500 text-xs mb-1">Último acceso</p>
                <p className="text-gray-300 text-sm">
                  {new Date(user.lastLogin).toLocaleString('es-ES')}
                </p>
              </div>
            )}

            <div className="flex gap-3 mt-2">
              <Button variant="primary" onClick={() => setEditMode(true)}>
                Editar perfil
              </Button>
              <Button variant="secondary" onClick={() => setShowPasswordModal(true)}>
                Cambiar contraseña
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 border-t border-gray-800 pt-4">
            <Input
              label="Nombre"
              value={editFullName}
              onChange={(e) => setEditFullName(e.target.value)}
            />
            <Input
              label="Email"
              type="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
            />
            <div className="flex gap-3 mt-2">
              <Button variant="primary" onClick={handleSaveProfile} disabled={saving}>
                {saving ? 'Guardando...' : 'Guardar cambios'}
              </Button>
              <Button variant="secondary" onClick={() => setEditMode(false)}>
                Cancelar
              </Button>
            </div>
          </div>
        )}
      </div>

      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 w-full max-w-md">
            <h2 className="text-white font-bold text-lg mb-6">Cambiar contraseña</h2>
            <div className="flex flex-col gap-4">
              <Input
                label="Contraseña actual"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
              <Input
                label="Nueva contraseña"
                type="password"
                placeholder="Mínimo 12 caracteres"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              {passwordError && <p className="text-red-400 text-xs">{passwordError}</p>}
              <div className="flex gap-3 mt-2">
                <Button variant="primary" onClick={handleChangePassword} disabled={changingPassword}>
                  {changingPassword ? 'Cambiando...' : 'Cambiar contraseña'}
                </Button>
                <Button variant="secondary" onClick={() => setShowPasswordModal(false)}>
                  Cancelar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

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