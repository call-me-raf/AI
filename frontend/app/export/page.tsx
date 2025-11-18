"use client";

import { useState, useEffect } from "react";
import { agentsApi, exportApi, Agent, ExportHistoryDto } from "@/lib/api";
import { TatarOrnament } from "@/components/TatarOrnament";

export default function ExportPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [history, setHistory] = useState<ExportHistoryDto[]>([]);
  const [selectedAgentId, setSelectedAgentId] = useState<string>("");
  const [selectedFormat, setSelectedFormat] = useState<string>("pdf");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAgents();
    loadHistory();
  }, []);

  const loadAgents = async () => {
    try {
      const data = await agentsApi.getAll();
      setAgents(data);
    } catch (error) {
      console.error("Failed to load agents:", error);
    }
  };

  const loadHistory = async () => {
    try {
      const data = await exportApi.getHistory();
      setHistory(data);
    } catch (error) {
      console.error("Failed to load export history:", error);
    }
  };

  const handleExport = async () => {
    if (!selectedAgentId) return;

    setLoading(true);
    try {
      const blob = await exportApi.exportChat(selectedAgentId, selectedFormat);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `chat_history_${Date.now()}.${selectedFormat}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      await loadHistory();
    } catch (error) {
      console.error("Failed to export:", error);
      alert("Ошибка при экспорте. Проверьте консоль для деталей.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-teal-800 font-serif">📥 Экспорт Результатов</h1>

      <div className="bg-gradient-to-br from-teal-50 to-amber-50 p-6 rounded-xl border-2 border-teal-400">
        <h2 className="text-2xl font-bold text-teal-800 mb-4">Экспортировать историю чата</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Выберите агента</label>
            <select
              value={selectedAgentId}
              onChange={(e) => setSelectedAgentId(e.target.value)}
              className="w-full px-4 py-2 border-2 border-teal-300 rounded-lg focus:border-teal-600 focus:outline-none"
            >
              <option value="">-- Выберите агента --</option>
              {agents.map((agent) => (
                <option key={agent.id} value={agent.id}>
                  {agent.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Формат экспорта</label>
            <div className="flex space-x-4">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  value="pdf"
                  checked={selectedFormat === "pdf"}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                  className="w-4 h-4 text-teal-600"
                />
                <span>PDF</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  value="txt"
                  checked={selectedFormat === "txt"}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                  className="w-4 h-4 text-teal-600"
                />
                <span>TXT</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  value="json"
                  checked={selectedFormat === "json"}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                  className="w-4 h-4 text-teal-600"
                />
                <span>JSON</span>
              </label>
            </div>
          </div>

          <button
            onClick={handleExport}
            disabled={!selectedAgentId || loading}
            className="w-full px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all duration-300 shadow-lg hover:scale-105 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Экспорт..." : "Экспортировать"}
          </button>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-teal-800 mb-4">История экспорта</h2>
        {history.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border-2 border-teal-400">
            <TatarOrnament className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-600">История экспорта пуста</p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="p-4 bg-white rounded-lg border-2 border-teal-300 hover:border-amber-400 transition-all"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-teal-800">{item.fileName}</p>
                    <p className="text-sm text-gray-600">
                      Формат: {item.format.toUpperCase()} | Дата: {new Date(item.exportedAt).toLocaleString("ru-RU")}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-teal-100 text-teal-800 text-sm rounded-full">
                    {item.format.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
