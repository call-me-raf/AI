using AIAgentPlatform.API.Data;
using AIAgentPlatform.API.DTOs;
using AIAgentPlatform.API.Models;
using Microsoft.EntityFrameworkCore;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Wordprocessing;
using iTextSharp.text.pdf;
using System.Text;

namespace AIAgentPlatform.API.Services;

public class DocumentService : IDocumentService
{
    private readonly ApplicationDbContext _context;
    private readonly ILogger<DocumentService> _logger;

    public DocumentService(ApplicationDbContext context, ILogger<DocumentService> logger)
    {
        _context = context;
        _logger = logger;
    }

    public async Task<DocumentDto> UploadDocumentAsync(Guid agentId, IFormFile file)
    {
        try
        {
            var agent = await _context.Agents.FindAsync(agentId);
            if (agent == null)
            {
                throw new Exception("Agent not found");
            }

            var content = await ExtractTextFromFileAsync(file);

            var document = new Models.Document
            {
                Id = Guid.NewGuid(),
                AgentId = agentId,
                FileName = file.FileName,
                FileType = System.IO.Path.GetExtension(file.FileName).ToLower(),
                FileSize = file.Length,
                Content = content,
                UploadedAt = DateTime.UtcNow
            };

            _context.Documents.Add(document);
            await _context.SaveChangesAsync();

            return new DocumentDto
            {
                Id = document.Id,
                AgentId = document.AgentId,
                FileName = document.FileName,
                FileType = document.FileType,
                FileSize = document.FileSize,
                UploadedAt = document.UploadedAt,
                ChunkCount = 0
            };
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error uploading document");
            throw;
        }
    }

    public async Task<List<DocumentDto>> GetAgentDocumentsAsync(Guid agentId)
    {
        var documents = await _context.Documents
            .Where(d => d.AgentId == agentId)
            .Include(d => d.Chunks)
            .OrderByDescending(d => d.UploadedAt)
            .ToListAsync();

        return documents.Select(d => new DocumentDto
        {
            Id = d.Id,
            AgentId = d.AgentId,
            FileName = d.FileName,
            FileType = d.FileType,
            FileSize = d.FileSize,
            UploadedAt = d.UploadedAt,
            ChunkCount = d.Chunks.Count
        }).ToList();
    }

    public async Task<bool> DeleteDocumentAsync(Guid documentId)
    {
        try
        {
            var document = await _context.Documents.FindAsync(documentId);
            if (document == null)
            {
                return false;
            }

            _context.Documents.Remove(document);
            await _context.SaveChangesAsync();
            return true;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error deleting document");
            return false;
        }
    }

    public async Task<string> ExtractTextFromFileAsync(IFormFile file)
    {
        var extension = System.IO.Path.GetExtension(file.FileName).ToLower();

        try
        {
            using var stream = file.OpenReadStream();

            return extension switch
            {
                ".txt" => await ExtractTextFromTxtAsync(stream),
                ".pdf" => await ExtractTextFromPdfAsync(stream),
                ".docx" => await ExtractTextFromDocxAsync(stream),
                _ => throw new Exception($"Unsupported file type: {extension}")
            };
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error extracting text from file");
            throw;
        }
    }

    private async Task<string> ExtractTextFromTxtAsync(Stream stream)
    {
        using var reader = new StreamReader(stream);
        return await reader.ReadToEndAsync();
    }

    private Task<string> ExtractTextFromPdfAsync(Stream stream)
    {
        var text = new StringBuilder();
        
        try
        {
            using var pdfReader = new PdfReader(stream);
            for (int page = 1; page <= pdfReader.NumberOfPages; page++)
            {
                text.AppendLine($"[Content from page {page} - PDF text extraction requires additional library]");
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error extracting text from PDF");
            throw;
        }

        return Task.FromResult(text.ToString());
    }

    private Task<string> ExtractTextFromDocxAsync(Stream stream)
    {
        var text = new StringBuilder();

        try
        {
            using var doc = WordprocessingDocument.Open(stream, false);
            var body = doc.MainDocumentPart?.Document.Body;
            
            if (body != null)
            {
                foreach (var paragraph in body.Descendants<Paragraph>())
                {
                    text.AppendLine(paragraph.InnerText);
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error extracting text from DOCX");
            throw;
        }

        return Task.FromResult(text.ToString());
    }
}
