"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { agentsApi, knowledgeApi, Agent, DocumentDto } from "@/lib/api";
import { TatarOrnament } from "@/components/TatarOrnament";

export default function KnowledgePage() {
  const params = useParams();
  const router = useRouter();
  const agentId = params.id as string;

  const [agent, setAgent] = useState<Agent | null>(null);
  const [documents, setDocuments] = useState<DocumentDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    loadAgent();
    loadDocuments();
  }, [agentId]);

  const loadAgent = async () => {
    try {
      const data = await agentsApi.getById(agentId);
      setAgent(data);
    } catch (error) {
      console.error("Failed to load agent:", error);
    }
  };

  const loadDocuments = async () => {
    try {
      const data = await knowledgeApi.getDocuments(agentId);
      setDocuments(data);
    } catch (error) {
      console.error("Failed to load documents:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    try {
      await knowledgeApi.upload(agentId, selectedFile);
      setSelectedFile(null);
      await loadDocuments();
      alert("Документ успешно загружен!");
    } catch (error) {
      console.error("Failed to upload document:", error);
      alert("Ошибка при загрузке документа. Проверьте консоль для деталей.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (docId: string) => {
    if (confirm("Вы уверены, что хотите удалить этот документ?")) {
      try {
        await knowledgeApi.deleteDocument(agentId, docId);
        await loadDocuments();
      } catch (error) {
        console.error("Failed to delete document:", error);
      }
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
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
        <div>
          <button
            onClick={() => router.push("/agents")}
            className="text-teal-600 hover:text-teal-800 mb-2"
          >
            ← Назад к агентам
          </button>
          <h1 className="text-4xl font-bold text-teal-800 font-serif">
            📚 База знаний: {agent?.name}
          </h1>
        </div>
      </div>

      {agent && (
        <div className="bg-gradient-to-r from-teal-100 to-amber-100 p-4 rounded-lg border-2 border-teal-400">
          <p className="text-sm text-gray-700">
            <strong>Описание:</strong> {agent.description}
          </p>
          <p className="text-sm text-gray-600">
            <strong>Компетенция:</strong> {agent.competence}
          </p>
        </div>
      )}

      <div className="bg-gradient-to-br from-teal-50 to-amber-50 p-6 rounded-xl border-2 border-teal-400">
        <h2 className="text-2xl font-bold text-teal-800 mb-4">Загрузить документ</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Выберите файл (PDF, TXT, DOCX)
            </label>
            <input
              type="file"
              accept=".pdf,.txt,.docx"
              onChange={handleFileSelect}
              className="w-full px-4 py-2 border-2 border-teal-300 rounded-lg focus:border-teal-600 focus:outline-none"
            />
          </div>
          {selectedFile && (
            <div className="bg-white p-3 rounded-lg border border-teal-300">
              <p className="text-sm text-gray-700">
                <strong>Выбран файл:</strong> {selectedFile.name} ({formatFileSize(selectedFile.size)})
              </p>
            </div>
          )}
          <button
            onClick={handleUpload}
            disabled={!selectedFile || uploading}
            className="w-full px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all duration-300 shadow-lg hover:scale-105 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? "Загрузка..." : "Загрузить"}
          </button>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-teal-800 mb-4">Загруженные документы</h2>
        {documents.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border-2 border-teal-400">
            <TatarOrnament className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-600">Нет загруженных документов</p>
          </div>
        ) : (
          <div className="space-y-3">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="p-4 bg-white rounded-lg border-2 border-teal-300 hover:border-amber-400 transition-all"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-teal-800 text-lg">{doc.fileName}</h3>
                    <div className="flex space-x-4 text-sm text-gray-600 mt-2">
                      <span>
                        <strong>Тип:</strong> {doc.fileType.toUpperCase()}
                      </span>
                      <span>
                        <strong>Размер:</strong> {formatFileSize(doc.fileSize)}
                      </span>
                      <span>
                        <strong>Загружен:</strong> {new Date(doc.uploadedAt).toLocaleString("ru-RU")}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(doc.id)}
                    className="ml-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                  >
                    🗑️ Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-amber-50 p-6 rounded-xl border-2 border-amber-400">
        <h2 className="text-2xl font-bold text-amber-800 mb-4">ℹ️ Информация</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>После загрузки документа он автоматически обрабатывается в фоновом режиме</li>
          <li>Документ разбивается на чанки и создаются embeddings для векторного поиска</li>
          <li>Обработка может занять несколько минут в зависимости от размера документа</li>
          <li>После обработки агент сможет использовать информацию из документа при ответах</li>
        </ul>
      </div>
    </div>
  );
}
