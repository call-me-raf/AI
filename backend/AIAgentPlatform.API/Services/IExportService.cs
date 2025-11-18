using AIAgentPlatform.API.DTOs;

namespace AIAgentPlatform.API.Services;

public interface IExportService
{
    Task<byte[]> ExportChatHistoryAsync(Guid agentId, string format);
    Task<List<ExportHistoryDto>> GetExportHistoryAsync();
}
