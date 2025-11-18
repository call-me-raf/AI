using AIAgentPlatform.API.DTOs;

namespace AIAgentPlatform.API.Services;

public interface IDocumentService
{
    Task<DocumentDto> UploadDocumentAsync(Guid agentId, IFormFile file);
    Task<List<DocumentDto>> GetAgentDocumentsAsync(Guid agentId);
    Task<bool> DeleteDocumentAsync(Guid documentId);
    Task<string> ExtractTextFromFileAsync(IFormFile file);
}
