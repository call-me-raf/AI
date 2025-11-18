"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TatarOrnament, TatarBorder } from "./TatarOrnament";

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Главная", icon: "🏠" },
    { href: "/agents", label: "Агенты", icon: "🤖" },
    { href: "/chat", label: "Чат", icon: "💬" },
    { href: "/llm", label: "LLM", icon: "🧠" },
    { href: "/export", label: "Экспорт", icon: "📥" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-teal-50 to-amber-100">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-32">
          <TatarBorder className="w-full h-full text-teal-700" />
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 rotate-180">
          <TatarBorder className="w-full h-full text-teal-700" />
        </div>
      </div>

      <div className="relative flex min-h-screen">
        <aside className="w-64 bg-gradient-to-b from-teal-800 to-teal-900 text-white shadow-2xl border-r-4 border-amber-500">
          <div className="p-6 border-b-2 border-amber-500">
            <div className="flex items-center justify-center mb-4">
              <TatarOrnament className="w-20 h-20 text-amber-400 animate-pulse" />
            </div>
            <h1 className="text-2xl font-bold text-center text-amber-300 font-serif">
              AI Агент Платформа
            </h1>
          </div>

          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                  pathname === item.href
                    ? "bg-amber-500 text-white shadow-lg scale-105"
                    : "hover:bg-teal-700 hover:scale-105"
                }`}
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t-2 border-amber-500">
            <div className="flex justify-center">
              <TatarOrnament className="w-16 h-16 text-amber-400 opacity-50" />
            </div>
          </div>
        </aside>

        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border-4 border-teal-600 p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 via-teal-500 to-amber-400"></div>
              <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 via-teal-500 to-amber-400"></div>
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
