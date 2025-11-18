namespace AIAgentPlatform.API.DTOs;

public class ChatQueryDto
{
    public Guid AgentId { get; set; }
    public string Message { get; set; } = string.Empty;
    public string? LLM { get; set; }
}

public class ChatResponseDto
{
    public string Response { get; set; } = string.Empty;
    public string LLMUsed { get; set; } = string.Empty;
    public List<string> RelevantChunks { get; set; } = new();
}

public class ChatMessageDto
{
    public Guid Id { get; set; }
    public Guid AgentId { get; set; }
    public string Role { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string LLMUsed { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}
