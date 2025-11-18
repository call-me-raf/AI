"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { agentsApi, chatApi, Agent, ChatMessage } from "@/lib/api";
import { TatarOrnament } from "@/components/TatarOrnament";

function ChatPageContent() {
  const searchParams = useSearchParams();
  const [agents, setAgents] = useState<Agent[]>([]);
  const [selectedAgentId, setSelectedAgentId] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadAgents();
  }, []);

  useEffect(() => {
    const agentId = searchParams.get("agentId");
    if (agentId) {
      setSelectedAgentId(agentId);
      loadHistory(agentId);
    }
  }, [searchParams]);

  useEffect(() => {
    if (selectedAgentId) {
      loadHistory(selectedAgentId);
    }
  }, [selectedAgentId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const loadAgents = async () => {
    try {
      const data = await agentsApi.getAll();
      setAgents(data);
      if (data.length > 0 && !selectedAgentId) {
        setSelectedAgentId(data[0].id);
      }
    } catch (error) {
      console.error("Failed to load agents:", error);
    }
  };

  const loadHistory = async (agentId: string) => {
    try {
      const data = await chatApi.getHistory(agentId);
      setMessages(data);
    } catch (error) {
      console.error("Failed to load chat history:", error);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !selectedAgentId) return;

    const userMessage = input;
    setInput("");
    setLoading(true);

    try {
      const response = await chatApi.query({
        agentId: selectedAgentId,
        message: userMessage,
      });

      await loadHistory(selectedAgentId);
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setLoading(false);
    }
  };

  const selectedAgent = agents.find((a) => a.id === selectedAgentId);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-teal-800 font-serif">💬 Чат с AI Агентом</h1>
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Выберите агента:</label>
          <select
            value={selectedAgentId}
            onChange={(e) => setSelectedAgentId(e.target.value)}
            className="px-4 py-2 border-2 border-teal-300 rounded-lg focus:border-teal-600 focus:outline-none"
          >
            <option value="">-- Выберите --</option>
            {agents.map((agent) => (
              <option key={agent.id} value={agent.id}>
                {agent.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {selectedAgent && (
        <div className="bg-gradient-to-r from-teal-100 to-amber-100 p-4 rounded-lg border-2 border-teal-400">
          <p className="text-sm text-gray-700">
            <strong>Агент:</strong> {selectedAgent.name} | <strong>LLM:</strong> {selectedAgent.selectedLLM}
          </p>
          <p className="text-sm text-gray-600">{selectedAgent.description}</p>
        </div>
      )}

      <div className="bg-white rounded-xl border-2 border-teal-400 overflow-hidden">
        <div className="h-96 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full">
              <TatarOrnament className="w-24 h-24 text-gray-300 mb-4" />
              <p className="text-gray-500">Начните разговор с агентом</p>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-md px-4 py-3 rounded-lg ${
                  message.role === "user"
                    ? "bg-teal-600 text-white"
                    : "bg-amber-100 text-gray-800 border-2 border-amber-400"
                }`}
              >
                <p className="text-sm font-semibold mb-1">
                  {message.role === "user" ? "Вы" : selectedAgent?.name || "Агент"}
                </p>
                <p className="whitespace-pre-wrap">{message.content}</p>
                <p className="text-xs mt-2 opacity-70">
                  {new Date(message.createdAt).toLocaleString("ru-RU")}
                </p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-amber-100 border-2 border-amber-400 px-4 py-3 rounded-lg">
                <TatarOrnament className="w-8 h-8 text-teal-600 animate-spin" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSend} className="border-t-2 border-teal-400 p-4 bg-teal-50">
          <div className="flex space-x-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Введите ваше сообщение..."
              className="flex-1 px-4 py-3 border-2 border-teal-300 rounded-lg focus:border-teal-600 focus:outline-none"
              disabled={!selectedAgentId || loading}
            />
            <button
              type="submit"
              disabled={!selectedAgentId || loading || !input.trim()}
              className="px-8 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all duration-300 shadow-lg hover:scale-105 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Отправить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={
      <div className="flex justify-center items-center h-64">
        <TatarOrnament className="w-24 h-24 text-teal-600 animate-spin" />
      </div>
    }>
      <ChatPageContent />
    </Suspense>
  );
}
