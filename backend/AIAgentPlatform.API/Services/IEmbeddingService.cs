namespace AIAgentPlatform.API.Services;

public interface IEmbeddingService
{
    Task ProcessDocumentEmbeddingsAsync(Guid documentId);
    Task<List<string>> SearchSimilarChunksAsync(Guid agentId, string query, int topK = 5);
}
