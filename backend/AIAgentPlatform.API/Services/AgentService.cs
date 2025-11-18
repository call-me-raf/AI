using AIAgentPlatform.API.Data;
using AIAgentPlatform.API.DTOs;
using AIAgentPlatform.API.Models;
using Microsoft.EntityFrameworkCore;

namespace AIAgentPlatform.API.Services;

public class AgentService : IAgentService
{
    private readonly ApplicationDbContext _context;
    private readonly ILogger<AgentService> _logger;

    public AgentService(ApplicationDbContext context, ILogger<AgentService> logger)
    {
        _context = context;
        _logger = logger;
    }

    public async Task<List<AgentDto>> GetAllAgentsAsync()
    {
        var agents = await _context.Agents
            .OrderByDescending(a => a.CreatedAt)
            .ToListAsync();

        return agents.Select(a => MapToDto(a)).ToList();
    }

    public async Task<AgentDto?> GetAgentByIdAsync(Guid id)
    {
        var agent = await _context.Agents.FindAsync(id);
        return agent == null ? null : MapToDto(agent);
    }

    public async Task<AgentDto> CreateAgentAsync(CreateAgentDto dto)
    {
        var agent = new Agent
        {
            Id = Guid.NewGuid(),
            Name = dto.Name,
            Description = dto.Description,
            Competence = dto.Competence,
            SelectedLLM = dto.SelectedLLM,
            Settings = dto.Settings,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _context.Agents.Add(agent);
        await _context.SaveChangesAsync();

        return MapToDto(agent);
    }

    public async Task<AgentDto?> UpdateAgentAsync(Guid id, UpdateAgentDto dto)
    {
        var agent = await _context.Agents.FindAsync(id);
        if (agent == null)
        {
            return null;
        }

        if (!string.IsNullOrEmpty(dto.Name))
            agent.Name = dto.Name;
        
        if (!string.IsNullOrEmpty(dto.Description))
            agent.Description = dto.Description;
        
        if (!string.IsNullOrEmpty(dto.Competence))
            agent.Competence = dto.Competence;
        
        if (!string.IsNullOrEmpty(dto.SelectedLLM))
            agent.SelectedLLM = dto.SelectedLLM;
        
        if (!string.IsNullOrEmpty(dto.Settings))
            agent.Settings = dto.Settings;

        agent.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return MapToDto(agent);
    }

    public async Task<bool> DeleteAgentAsync(Guid id)
    {
        var agent = await _context.Agents.FindAsync(id);
        if (agent == null)
        {
            return false;
        }

        _context.Agents.Remove(agent);
        await _context.SaveChangesAsync();

        return true;
    }

    private AgentDto MapToDto(Agent agent)
    {
        return new AgentDto
        {
            Id = agent.Id,
            Name = agent.Name,
            Description = agent.Description,
            Competence = agent.Competence,
            SelectedLLM = agent.SelectedLLM,
            Settings = agent.Settings,
            CreatedAt = agent.CreatedAt,
            UpdatedAt = agent.UpdatedAt
        };
    }
}
