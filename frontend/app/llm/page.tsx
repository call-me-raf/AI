"use client";

import { useState, useEffect } from "react";
import { llmApi, LLMDto } from "@/lib/api";
import { TatarOrnament } from "@/components/TatarOrnament";

export default function LLMPage() {
  const [llms, setLlms] = useState<LLMDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLLMs();
  }, []);

  const loadLLMs = async () => {
    try {
      const data = await llmApi.getAvailable();
      setLlms(data);
    } catch (error) {
      console.error("Failed to load LLMs:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <TatarOrnament className="w-24 h-24 text-teal-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-teal-800 font-serif">🧠 Доступные LLM</h1>

      <div className="bg-gradient-to-r from-teal-100 to-amber-100 p-6 rounded-xl border-2 border-teal-400">
        <h2 className="text-2xl font-bold text-teal-800 mb-2">О языковых моделях</h2>
        <p className="text-gray-700">
          Платформа поддерживает несколько языковых моделей (LLM) для обработки запросов.
          Каждый агент может использовать свою модель, а также вы можете выбрать модель при отправке запроса.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {llms.map((llm) => (
          <div
            key={llm.id}
            className={`p-6 rounded-xl border-2 transition-all duration-300 ${
              llm.isAvailable
                ? "bg-gradient-to-br from-white to-teal-50 border-teal-400 hover:border-amber-500 hover:scale-105 hover:shadow-xl"
                : "bg-gray-100 border-gray-300 opacity-60"
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-teal-800">{llm.name}</h3>
              {llm.isAvailable ? (
                <span className="px-3 py-1 bg-green-500 text-white text-xs rounded-full">
                  Доступно
                </span>
              ) : (
                <span className="px-3 py-1 bg-gray-400 text-white text-xs rounded-full">
                  Недоступно
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Провайдер:</strong> {llm.provider}
            </p>
            <p className="text-gray-700">{llm.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-amber-50 p-6 rounded-xl border-2 border-amber-400">
        <h2 className="text-2xl font-bold text-amber-800 mb-4">⚙️ Настройка API ключей</h2>
        <p className="text-gray-700 mb-4">
          Для использования LLM необходимо настроить API ключи в конфигурации backend:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>
            <strong>OpenAI:</strong> Добавьте ключ в <code className="bg-white px-2 py-1 rounded">appsettings.json</code> → <code>OpenAI:ApiKey</code>
          </li>
          <li>
            <strong>Anthropic:</strong> Добавьте ключ в <code className="bg-white px-2 py-1 rounded">appsettings.json</code> → <code>Anthropic:ApiKey</code>
          </li>
          <li>
            <strong>Llama:</strong> Требует дополнительной настройки локального сервера
          </li>
        </ul>
      </div>
    </div>
  );
}
