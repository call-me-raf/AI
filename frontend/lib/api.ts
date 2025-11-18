const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface Agent {
  id: string;
  name: string;
  description: string;
  competence: string;
  selectedLLM: string;
  settings: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAgentDto {
  name: string;
  description: string;
  competence: string;
  selectedLLM: string;
  settings: string;
}

export interface ChatMessage {
  id: string;
  agentId: string;
  role: string;
  content: string;
  llmUsed: string;
  createdAt: string;
}

export interface ChatQueryDto {
  agentId: string;
  message: string;
  llm?: string;
}

export interface ChatResponseDto {
  response: string;
  llmUsed: string;
  relevantChunks: string[];
}

export interface DocumentDto {
  id: string;
  agentId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadedAt: string;
  chunkCount: number;
}

export interface LLMDto {
  id: string;
  name: string;
  provider: string;
  description: string;
  isAvailable: boolean;
}

export interface ExportHistoryDto {
  id: string;
  agentId: string;
  format: string;
  fileName: string;
  exportedAt: string;
}

export const agentsApi = {
  getAll: async (): Promise<Agent[]> => {
    const res = await fetch(`${API_BASE_URL}/agents`);
    if (!res.ok) throw new Error('Failed to fetch agents');
    return res.json();
  },

  getById: async (id: string): Promise<Agent> => {
    const res = await fetch(`${API_BASE_URL}/agents/${id}`);
    if (!res.ok) throw new Error('Failed to fetch agent');
    return res.json();
  },

  create: async (data: CreateAgentDto): Promise<Agent> => {
    const res = await fetch(`${API_BASE_URL}/agents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create agent');
    return res.json();
  },

  update: async (id: string, data: Partial<CreateAgentDto>): Promise<Agent> => {
    const res = await fetch(`${API_BASE_URL}/agents/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update agent');
    return res.json();
  },

  delete: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE_URL}/agents/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete agent');
  },
};

export const chatApi = {
  query: async (data: ChatQueryDto): Promise<ChatResponseDto> => {
    const res = await fetch(`${API_BASE_URL}/chat/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to query agent');
    return res.json();
  },

  getHistory: async (agentId: string): Promise<ChatMessage[]> => {
    const res = await fetch(`${API_BASE_URL}/chat/history/${agentId}`);
    if (!res.ok) throw new Error('Failed to fetch chat history');
    return res.json();
  },
};

export const knowledgeApi = {
  upload: async (agentId: string, file: File): Promise<DocumentDto> => {
    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch(`${API_BASE_URL}/agents/${agentId}/knowledge/upload`, {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) throw new Error('Failed to upload document');
    return res.json();
  },

  getDocuments: async (agentId: string): Promise<DocumentDto[]> => {
    const res = await fetch(`${API_BASE_URL}/agents/${agentId}/knowledge`);
    if (!res.ok) throw new Error('Failed to fetch documents');
    return res.json();
  },

  deleteDocument: async (agentId: string, documentId: string): Promise<void> => {
    const res = await fetch(`${API_BASE_URL}/agents/${agentId}/knowledge/${documentId}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete document');
  },
};

export const llmApi = {
  getAvailable: async (): Promise<LLMDto[]> => {
    const res = await fetch(`${API_BASE_URL}/llm/list`);
    if (!res.ok) throw new Error('Failed to fetch LLMs');
    return res.json();
  },
};

export const exportApi = {
  exportChat: async (agentId: string, format: string): Promise<Blob> => {
    const res = await fetch(`${API_BASE_URL}/export`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ agentId, format, includeHistory: true }),
    });
    if (!res.ok) throw new Error('Failed to export chat');
    return res.blob();
  },

  getHistory: async (): Promise<ExportHistoryDto[]> => {
    const res = await fetch(`${API_BASE_URL}/export/history`);
    if (!res.ok) throw new Error('Failed to fetch export history');
    return res.json();
  },
};
