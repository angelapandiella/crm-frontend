import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-gray-950 text-white flex flex-col p-6 border-r border-gray-800">
      <h1 className="text-xl font-bold mb-10">AgencyCRM</h1>

      <nav className="flex flex-col gap-6 flex-1">
        <div>
          <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Principal</p>
          <div className="flex flex-col gap-2">
            <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors text-sm">
              Dashboard global
            </Link>
          </div>
        </div>

        <div>
          <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Módulos</p>
          <div className="flex flex-col gap-2">
            <Link href="/usuarios" className="text-gray-400 hover:text-white transition-colors text-sm">
              Clientes
            </Link>
            <Link href="/auto-seo" className="text-gray-400 hover:text-white transition-colors text-sm">
              Auto SEO
            </Link>
            <Link href="/contenido" className="text-gray-400 hover:text-white transition-colors text-sm">
              Contenido
            </Link>
          </div>
        </div>

        <div>
          <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Reportes</p>
          <div className="flex flex-col gap-2">
            <Link href="/reportes" className="text-gray-400 hover:text-white transition-colors text-sm">
              Reportes
            </Link>
          </div>
        </div>

        <div>
          <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Sistema</p>
          <div className="flex flex-col gap-2">
            <Link href="/configuracion" className="text-gray-400 hover:text-white transition-colors text-sm">
              Configuración
            </Link>
            <Link href="/admin" className="text-gray-400 hover:text-white transition-colors text-sm">
               Administración
            </Link>
          </div>
        </div>

        <div className="mt-auto">
          <Link href="/perfil" className="text-gray-400 hover:text-white transition-colors text-sm">
            Mi perfil
          </Link>
        </div>
      </nav>
    </aside>
  );
}