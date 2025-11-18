using AIAgentPlatform.API.DTOs;

namespace AIAgentPlatform.API.Services;

public interface IChatService
{
    Task<ChatResponseDto> QueryAgentAsync(ChatQueryDto dto);
    Task<List<ChatMessageDto>> GetChatHistoryAsync(Guid agentId);
}
