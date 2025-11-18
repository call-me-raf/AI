using AIAgentPlatform.API.DTOs;

namespace AIAgentPlatform.API.Services;

public interface IAgentService
{
    Task<List<AgentDto>> GetAllAgentsAsync();
    Task<AgentDto?> GetAgentByIdAsync(Guid id);
    Task<AgentDto> CreateAgentAsync(CreateAgentDto dto);
    Task<AgentDto?> UpdateAgentAsync(Guid id, UpdateAgentDto dto);
    Task<bool> DeleteAgentAsync(Guid id);
}
