using AIAgentPlatform.API.Data;
using AIAgentPlatform.API.Models;
using Microsoft.EntityFrameworkCore;
using Pgvector;
using Pgvector.EntityFrameworkCore;

namespace AIAgentPlatform.API.Services;

public class EmbeddingService : IEmbeddingService
{
    private readonly ApplicationDbContext _context;
    private readonly ILLMService _llmService;
    private readonly ILogger<EmbeddingService> _logger;

    public EmbeddingService(
        ApplicationDbContext context,
        ILLMService llmService,
        ILogger<EmbeddingService> logger)
    {
        _context = context;
        _llmService = llmService;
        _logger = logger;
    }

    public async Task ProcessDocumentEmbeddingsAsync(Guid documentId)
    {
        try
        {
            var document = await _context.Documents
                .Include(d => d.Chunks)
                .FirstOrDefaultAsync(d => d.Id == documentId);

            if (document == null)
            {
                _logger.LogWarning("Document {DocumentId} not found", documentId);
                return;
            }

            var chunks = ChunkText(document.Content, 500);

            for (int i = 0; i < chunks.Count; i++)
            {
                var chunk = chunks[i];
                var embedding = await _llmService.GenerateEmbeddingAsync(chunk);

                var documentChunk = new DocumentChunk
                {
                    Id = Guid.NewGuid(),
                    DocumentId = documentId,
                    Content = chunk,
                    ChunkIndex = i,
                    Embedding = new Vector(embedding),
                    CreatedAt = DateTime.UtcNow
                };

                _context.DocumentChunks.Add(documentChunk);
            }

            await _context.SaveChangesAsync();
            _logger.LogInformation("Processed {ChunkCount} chunks for document {DocumentId}", chunks.Count, documentId);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error processing embeddings for document {DocumentId}", documentId);
            throw;
        }
    }

    public async Task<List<string>> SearchSimilarChunksAsync(Guid agentId, string query, int topK = 5)
    {
        try
        {
            var queryEmbedding = await _llmService.GenerateEmbeddingAsync(query);
            var queryVector = new Vector(queryEmbedding);

            var documentIds = await _context.Documents
                .Where(d => d.AgentId == agentId)
                .Select(d => d.Id)
                .ToListAsync();

            if (!documentIds.Any())
            {
                return new List<string>();
            }

            var allChunks = await _context.DocumentChunks
                .Where(c => documentIds.Contains(c.DocumentId) && c.Embedding != null)
                .ToListAsync();

            var rankedChunks = allChunks
                .Select(c => new
                {
                    Content = c.Content,
                    Distance = CalculateCosineSimilarity(queryEmbedding, c.Embedding!.ToArray())
                })
                .OrderByDescending(x => x.Distance)
                .Take(topK)
                .Select(x => x.Content)
                .ToList();

            return rankedChunks;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error searching similar chunks for agent {AgentId}", agentId);
            return new List<string>();
        }
    }

    private double CalculateCosineSimilarity(float[] vector1, float[] vector2)
    {
        if (vector1.Length != vector2.Length)
            return 0;

        double dotProduct = 0;
        double magnitude1 = 0;
        double magnitude2 = 0;

        for (int i = 0; i < vector1.Length; i++)
        {
            dotProduct += vector1[i] * vector2[i];
            magnitude1 += vector1[i] * vector1[i];
            magnitude2 += vector2[i] * vector2[i];
        }

        magnitude1 = Math.Sqrt(magnitude1);
        magnitude2 = Math.Sqrt(magnitude2);

        if (magnitude1 == 0 || magnitude2 == 0)
            return 0;

        return dotProduct / (magnitude1 * magnitude2);
    }

    private List<string> ChunkText(string text, int chunkSize)
    {
        var chunks = new List<string>();
        var words = text.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        var currentChunk = new List<string>();
        var currentSize = 0;

        foreach (var word in words)
        {
            currentChunk.Add(word);
            currentSize += word.Length + 1;

            if (currentSize >= chunkSize)
            {
                chunks.Add(string.Join(" ", currentChunk));
                currentChunk.Clear();
                currentSize = 0;
            }
        }

        if (currentChunk.Any())
        {
            chunks.Add(string.Join(" ", currentChunk));
        }

        return chunks;
    }
}
