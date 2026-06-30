'use client';

import { useState, useEffect, useCallback } from 'react';
import Button from "@/components/buttons/Button";
import Input from "@/components/buttons/Input";
import PageState from "@/components/cards/PageState";
import Toast from "@/components/cards/Toast";

type User = {
  id: string;
  email: string;
  fullName: string;
  role: string;
  isActive: boolean;
  createdAt: string;
};

type ToastState = {
  message: string;
  type: 'success' | 'error';
} | null;

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newFullName, setNewFullName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState('');
  const [toast, setToast] = useState<ToastState>(null);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  const fetchUsers = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      const params = new URLSearchParams();
      if (search) params.set('q', search);
      if (roleFilter) params.set('role', roleFilter);

      const res = await fetch(`http://localhost:3001/api/users?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setUsers(data.items || []);
      else setError('No tienes permisos para ver esta página');
    } catch {
      setError('Error al conectar con el servidor');
    } finally {
      setLoading(false);
    }
  }, [search, roleFilter]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
      return;
    }

    const payload = JSON.parse(atob(token.split('.')[1]));
    if (payload.role !== 'ADMIN') {
      window.location.href = '/dashboard';
      return;
    }

    fetchUsers();
  }, [fetchUsers]);

  const handleCreate = async () => {
    if (!newEmail || !newPassword || !newFullName) {
      setFormError('Todos los campos son obligatorios');
      return;
    }
    setCreating(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:3001/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ email: newEmail, password: newPassword, fullName: newFullName }),
      });
      const data = await res.json();
      if (res.ok) {
        setShowModal(false);
        setNewEmail('');
        setNewFullName('');
        setNewPassword('');
        setFormError('');
        setToast({ message: 'Usuario creado correctamente', type: 'success' });
        fetchUsers();
      } else {
        setFormError(data.message || 'Error al crear el usuario');
      }
    } catch {
      setFormError('Error al conectar con el servidor');
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Seguro que quieres desactivar este usuario?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/api/users/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setToast({ message: 'Usuario desactivado correctamente', type: 'success' });
        fetchUsers();
      } else {
        setToast({ message: 'Error al desactivar el usuario', type: 'error' });
      }
    } catch {
      setToast({ message: 'Error al conectar con el servidor', type: 'error' });
    }
  };

  const handleReactivate = async (id: string) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:3001/api/users/${id}/reactivate`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setToast({ message: 'Usuario reactivado correctamente', type: 'success' });
        fetchUsers();
      } else {
        setToast({ message: 'Error al reactivar el usuario', type: 'error' });
      }
    } catch {
      setToast({ message: 'Error al conectar con el servidor', type: 'error' });
    }
  };

  if (loading || error) return <PageState loading={loading} error={error} />;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-1">Panel de administración</h1>
      <p className="text-gray-400 text-sm mb-8">Gestión de usuarios del sistema</p>

      <div className="flex justify-between items-center mb-4 gap-3">
        <div className="flex gap-3 flex-1">
          <input
            type="text"
            placeholder="Buscar por nombre o email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 max-w-xs"
          />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Todos los roles</option>
            <option value="ADMIN">Admin</option>
            <option value="EDITOR">Editor</option>
          </select>
        </div>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          + Nuevo usuario
        </Button>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 border-b border-gray-800">
              <th className="text-left pb-3">Nombre</th>
              <th className="text-left pb-3">Email</th>
              <th className="text-left pb-3">Rol</th>
              <th className="text-left pb-3">Estado</th>
              <th className="text-left pb-3">Creado</th>
              <th className="text-left pb-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-gray-800 text-gray-300">
                <td className="py-3">{user.fullName}</td>
                <td className="py-3">{user.email}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded-lg text-xs ${
                    user.role === 'ADMIN'
                      ? 'bg-indigo-500/20 text-indigo-400'
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded-lg text-xs ${
                    user.isActive
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {user.isActive ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="py-3">{new Date(user.createdAt).toLocaleDateString('es-ES')}</td>
                <td className="py-3">
                  {user.isActive ? (
                    <Button variant="danger" onClick={() => handleDelete(user.id)}>
                      Desactivar
                    </Button>
                  ) : (
                    <Button variant="secondary" onClick={() => handleReactivate(user.id)}>
                      Reactivar
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 w-full max-w-md">
            <h2 className="text-white font-bold text-lg mb-6">Nuevo usuario</h2>
            <div className="flex flex-col gap-4">
              <Input
                label="Nombre completo"
                placeholder="Nombre Apellido"
                value={newFullName}
                onChange={(e) => setNewFullName(e.target.value)}
              />
              <Input
                label="Email"
                type="email"
                placeholder="usuario@agencycrm.com"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
              />
              <Input
                label="Contraseña"
                type="password"
                placeholder="Mínimo 12 caracteres"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              {formError && <p className="text-red-400 text-xs">{formError}</p>}
              <div className="flex gap-3 mt-2">
                <Button variant="primary" onClick={handleCreate} disabled={creating}>
                  {creating ? 'Creando...' : 'Crear usuario'}
                </Button>
                <Button variant="secondary" onClick={() => setShowModal(false)}>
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