"use client";

import { useState, useEffect } from "react";
import { agentsApi, Agent, CreateAgentDto } from "@/lib/api";
import { TatarOrnament } from "@/components/TatarOrnament";
import Link from "next/link";

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState<CreateAgentDto>({
    name: "",
    description: "",
    competence: "",
    selectedLLM: "openai",
    settings: "{}",
  });

  useEffect(() => {
    loadAgents();
  }, []);

  const loadAgents = async () => {
    try {
      const data = await agentsApi.getAll();
      setAgents(data);
    } catch (error) {
      console.error("Failed to load agents:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await agentsApi.create(formData);
      setShowCreateForm(false);
      setFormData({
        name: "",
        description: "",
        competence: "",
        selectedLLM: "openai",
        settings: "{}",
      });
      loadAgents();
    } catch (error) {
      console.error("Failed to create agent:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Вы уверены, что хотите удалить этого агента?")) {
      try {
        await agentsApi.delete(id);
        loadAgents();
      } catch (error) {
        console.error("Failed to delete agent:", error);
      }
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
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-teal-800 font-serif">🤖 AI Агенты</h1>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all duration-300 shadow-lg hover:scale-105 font-semibold"
        >
          {showCreateForm ? "Отмена" : "+ Создать Агента"}
        </button>
      </div>

      {showCreateForm && (
        <div className="bg-gradient-to-br from-teal-50 to-amber-50 p-6 rounded-xl border-2 border-teal-400">
          <h2 className="text-2xl font-bold text-teal-800 mb-4">Создать нового агента</h2>
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Имя</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border-2 border-teal-300 rounded-lg focus:border-teal-600 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Описание</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border-2 border-teal-300 rounded-lg focus:border-teal-600 focus:outline-none"
                rows={3}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Компетенция</label>
              <input
                type="text"
                value={formData.competence}
                onChange={(e) => setFormData({ ...formData, competence: e.target.value })}
                className="w-full px-4 py-2 border-2 border-teal-300 rounded-lg focus:border-teal-600 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">LLM</label>
              <select
                value={formData.selectedLLM}
                onChange={(e) => setFormData({ ...formData, selectedLLM: e.target.value })}
                className="w-full px-4 py-2 border-2 border-teal-300 rounded-lg focus:border-teal-600 focus:outline-none"
              >
                <option value="openai">OpenAI GPT-4</option>
                <option value="anthropic">Anthropic Claude</option>
                <option value="llama">Llama 2</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all duration-300 shadow-lg hover:scale-105 font-semibold"
            >
              Создать
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="p-6 bg-gradient-to-br from-white to-teal-50 rounded-xl border-2 border-teal-400 hover:border-amber-500 transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold text-teal-800">{agent.name}</h3>
              <button
                onClick={() => handleDelete(agent.id)}
                className="text-red-500 hover:text-red-700 text-xl"
              >
                🗑️
              </button>
            </div>
            <p className="text-gray-700 mb-2">{agent.description}</p>
            <p className="text-sm text-gray-600 mb-4">
              <strong>Компетенция:</strong> {agent.competence}
            </p>
            <p className="text-sm text-gray-600 mb-4">
              <strong>LLM:</strong> {agent.selectedLLM}
            </p>
            <div className="flex space-x-2">
              <Link
                href={`/chat?agentId=${agent.id}`}
                className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all text-center"
              >
                💬 Чат
              </Link>
              <Link
                href={`/agents/${agent.id}/knowledge`}
                className="flex-1 px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all text-center"
              >
                📚 База знаний
              </Link>
            </div>
          </div>
        ))}
      </div>

      {agents.length === 0 && !showCreateForm && (
        <div className="text-center py-12">
          <TatarOrnament className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <p className="text-xl text-gray-600">Нет агентов. Создайте первого агента!</p>
        </div>
      )}
    </div>
  );
}
