namespace AIAgentPlatform.API.DTOs;

public class DocumentDto
{
    public Guid Id { get; set; }
    public Guid AgentId { get; set; }
    public string FileName { get; set; } = string.Empty;
    public string FileType { get; set; } = string.Empty;
    public long FileSize { get; set; }
    public DateTime UploadedAt { get; set; }
    public int ChunkCount { get; set; }
}

public class UploadDocumentDto
{
    public Guid AgentId { get; set; }
    public IFormFile File { get; set; } = null!;
}
