namespace AIAgentPlatform.API.DTOs;

public class AgentDto
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Competence { get; set; } = string.Empty;
    public string SelectedLLM { get; set; } = "openai";
    public string Settings { get; set; } = "{}";
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

public class CreateAgentDto
{
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Competence { get; set; } = string.Empty;
    public string SelectedLLM { get; set; } = "openai";
    public string Settings { get; set; } = "{}";
}

public class UpdateAgentDto
{
    public string? Name { get; set; }
    public string? Description { get; set; }
    public string? Competence { get; set; }
    public string? SelectedLLM { get; set; }
    public string? Settings { get; set; }
}
