using AIAgentPlatform.API.DTOs;
using AIAgentPlatform.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace AIAgentPlatform.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ExportController : ControllerBase
{
    private readonly IExportService _exportService;
    private readonly ILogger<ExportController> _logger;

    public ExportController(IExportService exportService, ILogger<ExportController> logger)
    {
        _exportService = exportService;
        _logger = logger;
    }

    [HttpPost]
    public async Task<ActionResult> ExportChatHistory([FromBody] ExportRequestDto dto)
    {
        try
        {
            var fileBytes = await _exportService.ExportChatHistoryAsync(dto.AgentId, dto.Format);
            var fileName = $"chat_history_{DateTime.UtcNow:yyyyMMdd_HHmmss}.{dto.Format}";

            var contentType = dto.Format.ToLower() switch
            {
                "pdf" => "application/pdf",
                "txt" => "text/plain",
                "json" => "application/json",
                _ => "application/octet-stream"
            };

            return File(fileBytes, contentType, fileName);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error exporting chat history");
            return StatusCode(500, new { error = ex.Message });
        }
    }

    [HttpGet("history")]
    public async Task<ActionResult<List<ExportHistoryDto>>> GetExportHistory()
    {
        try
        {
            var history = await _exportService.GetExportHistoryAsync();
            return Ok(history);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting export history");
            return StatusCode(500, "Internal server error");
        }
    }
}
