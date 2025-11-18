namespace AIAgentPlatform.API.DTOs;

public class ExportRequestDto
{
    public Guid AgentId { get; set; }
    public string Format { get; set; } = "pdf";
    public bool IncludeHistory { get; set; } = true;
}

public class ExportHistoryDto
{
    public Guid Id { get; set; }
    public Guid AgentId { get; set; }
    public string Format { get; set; } = string.Empty;
    public string FileName { get; set; } = string.Empty;
    public DateTime ExportedAt { get; set; }
}
