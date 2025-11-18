using AIAgentPlatform.API.Data;
using AIAgentPlatform.API.DTOs;
using AIAgentPlatform.API.Models;
using Microsoft.EntityFrameworkCore;
using System.Text;
using System.Text.Json;
using iTextSharp.text;
using iTextSharp.text.pdf;

namespace AIAgentPlatform.API.Services;

public class ExportService : IExportService
{
    private readonly ApplicationDbContext _context;
    private readonly ILogger<ExportService> _logger;

    public ExportService(ApplicationDbContext context, ILogger<ExportService> logger)
    {
        _context = context;
        _logger = logger;
    }

    public async Task<byte[]> ExportChatHistoryAsync(Guid agentId, string format)
    {
        try
        {
            var agent = await _context.Agents.FindAsync(agentId);
            if (agent == null)
            {
                throw new Exception("Agent not found");
            }

            var messages = await _context.ChatMessages
                .Where(m => m.AgentId == agentId)
                .OrderBy(m => m.CreatedAt)
                .ToListAsync();

            var fileName = $"chat_history_{agent.Name}_{DateTime.UtcNow:yyyyMMdd_HHmmss}.{format}";

            var exportHistory = new ExportHistory
            {
                Id = Guid.NewGuid(),
                AgentId = agentId,
                Format = format,
                FileName = fileName,
                ExportedAt = DateTime.UtcNow
            };

            _context.ExportHistories.Add(exportHistory);
            await _context.SaveChangesAsync();

            return format.ToLower() switch
            {
                "pdf" => ExportToPdf(agent, messages),
                "txt" => ExportToTxt(agent, messages),
                "json" => ExportToJson(agent, messages),
                _ => throw new Exception($"Unsupported export format: {format}")
            };
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error exporting chat history");
            throw;
        }
    }

    private byte[] ExportToPdf(Agent agent, List<ChatMessage> messages)
    {
        using var memoryStream = new MemoryStream();
        var document = new iTextSharp.text.Document(PageSize.A4, 50, 50, 50, 50);
        var writer = PdfWriter.GetInstance(document, memoryStream);

        document.Open();

        var titleFont = FontFactory.GetFont(FontFactory.HELVETICA_BOLD, 18);
        var headerFont = FontFactory.GetFont(FontFactory.HELVETICA_BOLD, 12);
        var normalFont = FontFactory.GetFont(FontFactory.HELVETICA, 10);

        document.Add(new Paragraph($"Chat History: {agent.Name}", titleFont));
        document.Add(new Paragraph($"Agent: {agent.Name}", normalFont));
        document.Add(new Paragraph($"Description: {agent.Description}", normalFont));
        document.Add(new Paragraph($"Exported: {DateTime.UtcNow:yyyy-MM-dd HH:mm:ss} UTC", normalFont));
        document.Add(new Paragraph("\n"));

        foreach (var message in messages)
        {
            var roleText = message.Role == "user" ? "User" : "Assistant";
            document.Add(new Paragraph($"{roleText} ({message.CreatedAt:yyyy-MM-dd HH:mm:ss}):", headerFont));
            document.Add(new Paragraph(message.Content, normalFont));
            document.Add(new Paragraph("\n"));
        }

        document.Close();
        return memoryStream.ToArray();
    }

    private byte[] ExportToTxt(Agent agent, List<ChatMessage> messages)
    {
        var sb = new StringBuilder();
        sb.AppendLine($"Chat History: {agent.Name}");
        sb.AppendLine($"Agent: {agent.Name}");
        sb.AppendLine($"Description: {agent.Description}");
        sb.AppendLine($"Exported: {DateTime.UtcNow:yyyy-MM-dd HH:mm:ss} UTC");
        sb.AppendLine();
        sb.AppendLine("=" + new string('=', 80));
        sb.AppendLine();

        foreach (var message in messages)
        {
            var roleText = message.Role == "user" ? "User" : "Assistant";
            sb.AppendLine($"{roleText} ({message.CreatedAt:yyyy-MM-dd HH:mm:ss}):");
            sb.AppendLine(message.Content);
            sb.AppendLine();
            sb.AppendLine("-" + new string('-', 80));
            sb.AppendLine();
        }

        return Encoding.UTF8.GetBytes(sb.ToString());
    }

    private byte[] ExportToJson(Agent agent, List<ChatMessage> messages)
    {
        var exportData = new
        {
            agent = new
            {
                id = agent.Id,
                name = agent.Name,
                description = agent.Description,
                competence = agent.Competence,
                selectedLLM = agent.SelectedLLM
            },
            messages = messages.Select(m => new
            {
                id = m.Id,
                role = m.Role,
                content = m.Content,
                llmUsed = m.LLMUsed,
                createdAt = m.CreatedAt
            }),
            exportedAt = DateTime.UtcNow
        };

        var json = JsonSerializer.Serialize(exportData, new JsonSerializerOptions
        {
            WriteIndented = true
        });

        return Encoding.UTF8.GetBytes(json);
    }

    public async Task<List<ExportHistoryDto>> GetExportHistoryAsync()
    {
        var exports = await _context.ExportHistories
            .OrderByDescending(e => e.ExportedAt)
            .Take(50)
            .ToListAsync();

        return exports.Select(e => new ExportHistoryDto
        {
            Id = e.Id,
            AgentId = e.AgentId,
            Format = e.Format,
            FileName = e.FileName,
            ExportedAt = e.ExportedAt
        }).ToList();
    }
}
