using AIAgentPlatform.API.Data;
using AIAgentPlatform.API.DTOs;
using AIAgentPlatform.API.Models;
using Microsoft.EntityFrameworkCore;

namespace AIAgentPlatform.API.Services;

public class ChatService : IChatService
{
    private readonly ApplicationDbContext _context;
    private readonly ILLMService _llmService;
    private readonly IEmbeddingService _embeddingService;
    private readonly ILogger<ChatService> _logger;

    public ChatService(
        ApplicationDbContext context,
        ILLMService llmService,
        IEmbeddingService embeddingService,
        ILogger<ChatService> logger)
    {
        _context = context;
        _llmService = llmService;
        _embeddingService = embeddingService;
        _logger = logger;
    }

    public async Task<ChatResponseDto> QueryAgentAsync(ChatQueryDto dto)
    {
        try
        {
            var agent = await _context.Agents.FindAsync(dto.AgentId);
            if (agent == null)
            {
                throw new Exception("Agent not found");
            }

            var userMessage = new ChatMessage
            {
                Id = Guid.NewGuid(),
                AgentId = dto.AgentId,
                Role = "user",
                Content = dto.Message,
                LLMUsed = dto.LLM ?? agent.SelectedLLM,
                CreatedAt = DateTime.UtcNow
            };

            _context.ChatMessages.Add(userMessage);
            await _context.SaveChangesAsync();

            var relevantChunks = await _embeddingService.SearchSimilarChunksAsync(dto.AgentId, dto.Message);

            var llmToUse = dto.LLM ?? agent.SelectedLLM;
            var response = await _llmService.GenerateResponseAsync(dto.Message, llmToUse, relevantChunks);

            var assistantMessage = new ChatMessage
            {
                Id = Guid.NewGuid(),
                AgentId = dto.AgentId,
                Role = "assistant",
                Content = response,
                LLMUsed = llmToUse,
                CreatedAt = DateTime.UtcNow
            };

            _context.ChatMessages.Add(assistantMessage);
            await _context.SaveChangesAsync();

            return new ChatResponseDto
            {
                Response = response,
                LLMUsed = llmToUse,
                RelevantChunks = relevantChunks
            };
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error querying agent");
            throw;
        }
    }

    public async Task<List<ChatMessageDto>> GetChatHistoryAsync(Guid agentId)
    {
        var messages = await _context.ChatMessages
            .Where(m => m.AgentId == agentId)
            .OrderBy(m => m.CreatedAt)
            .ToListAsync();

        return messages.Select(m => new ChatMessageDto
        {
            Id = m.Id,
            AgentId = m.AgentId,
            Role = m.Role,
            Content = m.Content,
            LLMUsed = m.LLMUsed,
            CreatedAt = m.CreatedAt
        }).ToList();
    }
}
