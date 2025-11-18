namespace AIAgentPlatform.API.Models;

public class ExportHistory
{
    public Guid Id { get; set; }
    public Guid AgentId { get; set; }
    public string Format { get; set; } = string.Empty;
    public string FileName { get; set; } = string.Empty;
    public DateTime ExportedAt { get; set; }
}
