using AIAgentPlatform.API.DTOs;
using AIAgentPlatform.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace AIAgentPlatform.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ChatController : ControllerBase
{
    private readonly IChatService _chatService;
    private readonly ILogger<ChatController> _logger;

    public ChatController(IChatService chatService, ILogger<ChatController> logger)
    {
        _chatService = chatService;
        _logger = logger;
    }

    [HttpPost("query")]
    public async Task<ActionResult<ChatResponseDto>> QueryAgent([FromBody] ChatQueryDto dto)
    {
        try
        {
            var response = await _chatService.QueryAgentAsync(dto);
            return Ok(response);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error querying agent");
            return StatusCode(500, new { error = ex.Message });
        }
    }

    [HttpGet("history/{agentId}")]
    public async Task<ActionResult<List<ChatMessageDto>>> GetChatHistory(Guid agentId)
    {
        try
        {
            var history = await _chatService.GetChatHistoryAsync(agentId);
            return Ok(history);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting chat history for agent {AgentId}", agentId);
            return StatusCode(500, "Internal server error");
        }
    }
}
