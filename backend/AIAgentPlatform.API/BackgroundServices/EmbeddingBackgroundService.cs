using AIAgentPlatform.API.Services;
using AIAgentPlatform.API.Data;
using Microsoft.EntityFrameworkCore;

namespace AIAgentPlatform.API.BackgroundServices;

public class EmbeddingBackgroundService : BackgroundService
{
    private readonly IServiceProvider _serviceProvider;
    private readonly ILogger<EmbeddingBackgroundService> _logger;

    public EmbeddingBackgroundService(
        IServiceProvider serviceProvider,
        ILogger<EmbeddingBackgroundService> logger)
    {
        _serviceProvider = serviceProvider;
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        _logger.LogInformation("Embedding Background Service is starting");

        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                await ProcessPendingDocumentsAsync(stoppingToken);
                await Task.Delay(TimeSpan.FromSeconds(30), stoppingToken);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error in Embedding Background Service");
                await Task.Delay(TimeSpan.FromMinutes(1), stoppingToken);
            }
        }

        _logger.LogInformation("Embedding Background Service is stopping");
    }

    private async Task ProcessPendingDocumentsAsync(CancellationToken stoppingToken)
    {
        using var scope = _serviceProvider.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        var embeddingService = scope.ServiceProvider.GetRequiredService<IEmbeddingService>();

        var documentsWithoutEmbeddings = await context.Documents
            .Where(d => !d.Chunks.Any())
            .Take(5)
            .ToListAsync(stoppingToken);

        foreach (var document in documentsWithoutEmbeddings)
        {
            if (stoppingToken.IsCancellationRequested)
                break;

            try
            {
                _logger.LogInformation("Processing embeddings for document {DocumentId}", document.Id);
                await embeddingService.ProcessDocumentEmbeddingsAsync(document.Id);
                _logger.LogInformation("Successfully processed embeddings for document {DocumentId}", document.Id);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error processing embeddings for document {DocumentId}", document.Id);
            }
        }
    }
}
