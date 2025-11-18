using AIAgentPlatform.API.DTOs;
using AIAgentPlatform.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace AIAgentPlatform.API.Controllers;

[ApiController]
[Route("api/agents/{agentId}/[controller]")]
public class KnowledgeController : ControllerBase
{
    private readonly IDocumentService _documentService;
    private readonly ILogger<KnowledgeController> _logger;

    public KnowledgeController(IDocumentService documentService, ILogger<KnowledgeController> logger)
    {
        _documentService = documentService;
        _logger = logger;
    }

    [HttpPost("upload")]
    public async Task<ActionResult<DocumentDto>> UploadDocument(Guid agentId, [FromForm] IFormFile file)
    {
        try
        {
            if (file == null || file.Length == 0)
            {
                return BadRequest("No file uploaded");
            }

            var document = await _documentService.UploadDocumentAsync(agentId, file);
            return Ok(document);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error uploading document for agent {AgentId}", agentId);
            return StatusCode(500, new { error = ex.Message });
        }
    }

    [HttpGet]
    public async Task<ActionResult<List<DocumentDto>>> GetDocuments(Guid agentId)
    {
        try
        {
            var documents = await _documentService.GetAgentDocumentsAsync(agentId);
            return Ok(documents);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting documents for agent {AgentId}", agentId);
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpDelete("{documentId}")]
    public async Task<ActionResult> DeleteDocument(Guid agentId, Guid documentId)
    {
        try
        {
            var result = await _documentService.DeleteDocumentAsync(documentId);
            if (!result)
            {
                return NotFound();
            }
            return NoContent();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error deleting document {DocumentId}", documentId);
            return StatusCode(500, "Internal server error");
        }
    }
}
