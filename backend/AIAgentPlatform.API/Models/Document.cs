namespace AIAgentPlatform.API.Models;

public class Document
{
    public Guid Id { get; set; }
    public Guid AgentId { get; set; }
    public string FileName { get; set; } = string.Empty;
    public string FileType { get; set; } = string.Empty;
    public long FileSize { get; set; }
    public string Content { get; set; } = string.Empty;
    public DateTime UploadedAt { get; set; }
    
    public Agent Agent { get; set; } = null!;
    public ICollection<DocumentChunk> Chunks { get; set; } = new List<DocumentChunk>();
}
