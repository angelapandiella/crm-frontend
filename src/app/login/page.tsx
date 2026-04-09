import Button from "@/components/Button";
import Input from "@/components/Input";

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-800">

        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg"></div>
          <span className="text-lg font-bold text-white">AgencyCRM</span>
        </div>

        <h1 className="text-2xl font-bold text-white mb-1">Bienvenida de nuevo</h1>
        <p className="text-gray-400 text-sm mb-6">Introduce tus credenciales para acceder</p>

        <form className="flex flex-col gap-4">
          <Input
            label="Email"
            type="email"
            placeholder="tu@email.com"
          />
          <Input
            label="Contraseña"
            type="password"
            placeholder="••••••••"
          />
          <div className="mt-2">
            <Button type="submit" variant="primary">
              Iniciar sesión
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}