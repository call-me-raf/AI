namespace AIAgentPlatform.API.Models;

public class ChatMessage
{
    public Guid Id { get; set; }
    public Guid AgentId { get; set; }
    public string Role { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string LLMUsed { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    
    public Agent Agent { get; set; } = null!;
}
