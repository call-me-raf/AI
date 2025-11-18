using Pgvector;

namespace AIAgentPlatform.API.Models;

public class DocumentChunk
{
    public Guid Id { get; set; }
    public Guid DocumentId { get; set; }
    public string Content { get; set; } = string.Empty;
    public int ChunkIndex { get; set; }
    public Vector? Embedding { get; set; }
    public DateTime CreatedAt { get; set; }
    
    public Document Document { get; set; } = null!;
}
