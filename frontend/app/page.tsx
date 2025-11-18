"use client";

import { TatarOrnament } from "@/components/TatarOrnament";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <TatarOrnament className="w-32 h-32 text-teal-600 animate-spin-slow" />
        </div>
        <h1 className="text-5xl font-bold text-teal-800 mb-4 font-serif">
          Добро пожаловать в AI Агент Платформу
        </h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          Мощная платформа для управления AI-агентами с поддержкой множественных LLM,
          базы знаний, embeddings и экспорта результатов
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        <FeatureCard
          title="🤖 Множественные Агенты"
          description="Создавайте и управляйте несколькими AI-агентами, каждый со своей компетенцией и базой знаний"
          href="/agents"
        />
        <FeatureCard
          title="💬 Интеллектуальный Чат"
          description="Общайтесь с агентами используя RAG (Retrieval-Augmented Generation) для точных ответов"
          href="/chat"
        />
        <FeatureCard
          title="📚 База Знаний"
          description="Загружайте PDF, TXT, DOCX документы для создания embeddings и контекстных ответов"
          href="/agents"
        />
        <FeatureCard
          title="🧠 Выбор LLM"
          description="Выбирайте между OpenAI, Anthropic, Llama и другими языковыми моделями"
          href="/llm"
        />
        <FeatureCard
          title="📥 Экспорт Результатов"
          description="Экспортируйте историю чата в PDF, TXT или JSON форматах"
          href="/export"
        />
        <FeatureCard
          title="🎨 Татарский Стиль"
          description="Уникальный дизайн с традиционными татарскими орнаментами и узорами"
          href="/"
        />
      </div>

      <div className="mt-12 p-8 bg-gradient-to-r from-teal-100 to-amber-100 rounded-xl border-2 border-teal-600">
        <h2 className="text-3xl font-bold text-teal-800 mb-4 text-center font-serif">
          Начните Работу
        </h2>
        <div className="flex justify-center space-x-4">
          <Link
            href="/agents"
            className="px-8 py-4 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all duration-300 shadow-lg hover:scale-105 font-semibold"
          >
            Создать Агента
          </Link>
          <Link
            href="/chat"
            className="px-8 py-4 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all duration-300 shadow-lg hover:scale-105 font-semibold"
          >
            Начать Чат
          </Link>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link href={href}>
      <div className="p-6 bg-gradient-to-br from-white to-teal-50 rounded-xl border-2 border-teal-400 hover:border-amber-500 transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer h-full">
        <h3 className="text-2xl font-bold text-teal-800 mb-3">{title}</h3>
        <p className="text-gray-700">{description}</p>
      </div>
    </Link>
  );
}
