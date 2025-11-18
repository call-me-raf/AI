namespace AIAgentPlatform.API.Services;

public interface ILLMService
{
    Task<string> GenerateResponseAsync(string prompt, string llmProvider, List<string> context);
    Task<float[]> GenerateEmbeddingAsync(string text);
    List<string> GetAvailableLLMs();
}
