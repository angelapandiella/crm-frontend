import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-gray-950 text-white flex flex-col p-6 border-r border-gray-800">
      <h1 className="text-xl font-bold mb-10">AgencyCRM</h1>
      <nav className="flex flex-col gap-4">
        <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors">
          Dashboard
        </Link>
        <Link href="/login" className="text-gray-400 hover:text-white transition-colors">
          Login
        </Link>
      </nav>
    </aside>
  );
}