import PrivateRoute from "@/components/layout/PrivateRoute";

export default function DashboardPage() {
  return (
    <PrivateRoute>
      <div className="p-8">
        <h1 className="text-2xl font-bold text-white mb-1">Dashboard de Clientes</h1>
        <p className="text-gray-400 text-sm mb-8">Vista global del estado de clientes y flujo de automatización SEO</p>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <p className="text-gray-400 text-sm mb-2">Total Clientes</p>
            <p className="text-3xl font-bold text-white">24</p>
            <p className="text-indigo-400 text-xs mt-1">+1 este mes</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <p className="text-gray-400 text-sm mb-2">Tráfico Global</p>
            <p className="text-3xl font-bold text-white">+14.2%</p>
            <p className="text-green-400 text-xs mt-1">Crecimiento medio</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <p className="text-gray-400 text-sm mb-2">Flujos SEO Activos</p>
            <p className="text-3xl font-bold text-white">18</p>
            <p className="text-gray-500 text-xs mt-1">6 pendientes</p>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-4">Gestión de Clientes</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-gray-800">
                <th className="text-left pb-3">Cliente</th>
                <th className="text-left pb-3">URL</th>
                <th className="text-left pb-3">Keywords</th>
                <th className="text-left pb-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800 text-gray-300">
                <td className="py-3">Café Duall</td>
                <td className="py-3 text-indigo-400">cafeduall.com</td>
                <td className="py-3">45</td>
                <td className="py-3"><span className="bg-indigo-500/20 text-indigo-400 px-2 py-1 rounded-lg text-xs">En proceso</span></td>
              </tr>
              <tr className="border-b border-gray-800 text-gray-300">
                <td className="py-3">Crudalab</td>
                <td className="py-3 text-indigo-400">crudalabco.com</td>
                <td className="py-3">120</td>
                <td className="py-3"><span className="bg-green-500/20 text-green-400 px-2 py-1 rounded-lg text-xs">Completado</span></td>
              </tr>
              <tr className="text-gray-300">
                <td className="py-3">Clínica Dental Del Corte</td>
                <td className="py-3 text-indigo-400">clinicadelcorte.com</td>
                <td className="py-3">25</td>
                <td className="py-3"><span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-lg text-xs">Pendiente</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </PrivateRoute>
  );
}