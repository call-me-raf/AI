using System.Text;
using System.Text.Json;

namespace AIAgentPlatform.API.Services;

public class LLMService : ILLMService
{
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly IConfiguration _configuration;
    private readonly ILogger<LLMService> _logger;

    public LLMService(
        IHttpClientFactory httpClientFactory,
        IConfiguration configuration,
        ILogger<LLMService> logger)
    {
        _httpClientFactory = httpClientFactory;
        _configuration = configuration;
        _logger = logger;
    }

    public async Task<string> GenerateResponseAsync(string prompt, string llmProvider, List<string> context)
    {
        try
        {
            var contextText = string.Join("\n\n", context);
            var fullPrompt = $"Context:\n{contextText}\n\nQuestion: {prompt}\n\nAnswer:";

            return llmProvider.ToLower() switch
            {
                "openai" => await GenerateOpenAIResponseAsync(fullPrompt),
                "anthropic" => await GenerateAnthropicResponseAsync(fullPrompt),
                "llama" => await GenerateLlamaResponseAsync(fullPrompt),
                _ => await GenerateOpenAIResponseAsync(fullPrompt)
            };
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error generating LLM response");
            return "I apologize, but I encountered an error while processing your request. Please try again.";
        }
    }

    private async Task<string> GenerateOpenAIResponseAsync(string prompt)
    {
        var apiKey = _configuration["OpenAI:ApiKey"];
        if (string.IsNullOrEmpty(apiKey))
        {
            return "OpenAI API key is not configured. Please set the OpenAI:ApiKey in configuration.";
        }

        var client = _httpClientFactory.CreateClient();
        client.DefaultRequestHeaders.Add("Authorization", $"Bearer {apiKey}");

        var requestBody = new
        {
            model = "gpt-4",
            messages = new[]
            {
                new { role = "system", content = "You are a helpful AI assistant." },
                new { role = "user", content = prompt }
            },
            temperature = 0.7,
            max_tokens = 1000
        };

        var content = new StringContent(
            JsonSerializer.Serialize(requestBody),
            Encoding.UTF8,
            "application/json");

        var response = await client.PostAsync("https://api.openai.com/v1/chat/completions", content);
        var responseContent = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            _logger.LogError("OpenAI API error: {Response}", responseContent);
            return "Error communicating with OpenAI API.";
        }

        var jsonResponse = JsonSerializer.Deserialize<JsonElement>(responseContent);
        return jsonResponse.GetProperty("choices")[0].GetProperty("message").GetProperty("content").GetString() ?? "No response generated.";
    }

    private async Task<string> GenerateAnthropicResponseAsync(string prompt)
    {
        var apiKey = _configuration["Anthropic:ApiKey"];
        if (string.IsNullOrEmpty(apiKey))
        {
            return "Anthropic API key is not configured. Please set the Anthropic:ApiKey in configuration.";
        }

        var client = _httpClientFactory.CreateClient();
        client.DefaultRequestHeaders.Add("x-api-key", apiKey);
        client.DefaultRequestHeaders.Add("anthropic-version", "2023-06-01");

        var requestBody = new
        {
            model = "claude-3-sonnet-20240229",
            max_tokens = 1000,
            messages = new[]
            {
                new { role = "user", content = prompt }
            }
        };

        var content = new StringContent(
            JsonSerializer.Serialize(requestBody),
            Encoding.UTF8,
            "application/json");

        var response = await client.PostAsync("https://api.anthropic.com/v1/messages", content);
        var responseContent = await response.Content.ReadAsStringAsync();

        if (!response.IsSuccessStatusCode)
        {
            _logger.LogError("Anthropic API error: {Response}", responseContent);
            return "Error communicating with Anthropic API.";
        }

        var jsonResponse = JsonSerializer.Deserialize<JsonElement>(responseContent);
        return jsonResponse.GetProperty("content")[0].GetProperty("text").GetString() ?? "No response generated.";
    }

    private Task<string> GenerateLlamaResponseAsync(string prompt)
    {
        return Task.FromResult("Llama integration is not yet implemented. Please use OpenAI or Anthropic.");
    }

    public async Task<float[]> GenerateEmbeddingAsync(string text)
    {
        try
        {
            var apiKey = _configuration["OpenAI:ApiKey"];
            if (string.IsNullOrEmpty(apiKey))
            {
                _logger.LogWarning("OpenAI API key is not configured");
                return GenerateMockEmbedding();
            }

            var client = _httpClientFactory.CreateClient();
            client.DefaultRequestHeaders.Add("Authorization", $"Bearer {apiKey}");

            var requestBody = new
            {
                model = "text-embedding-ada-002",
                input = text
            };

            var content = new StringContent(
                JsonSerializer.Serialize(requestBody),
                Encoding.UTF8,
                "application/json");

            var response = await client.PostAsync("https://api.openai.com/v1/embeddings", content);
            var responseContent = await response.Content.ReadAsStringAsync();

            if (!response.IsSuccessStatusCode)
            {
                _logger.LogError("OpenAI Embedding API error: {Response}", responseContent);
                return GenerateMockEmbedding();
            }

            var jsonResponse = JsonSerializer.Deserialize<JsonElement>(responseContent);
            var embeddingArray = jsonResponse.GetProperty("data")[0].GetProperty("embedding");
            
            var embedding = new float[1536];
            var i = 0;
            foreach (var value in embeddingArray.EnumerateArray())
            {
                embedding[i++] = (float)value.GetDouble();
            }

            return embedding;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error generating embedding");
            return GenerateMockEmbedding();
        }
    }

    private float[] GenerateMockEmbedding()
    {
        var random = new Random();
        var embedding = new float[1536];
        for (int i = 0; i < 1536; i++)
        {
            embedding[i] = (float)(random.NextDouble() * 2 - 1);
        }
        return embedding;
    }

    public List<string> GetAvailableLLMs()
    {
        return new List<string>
        {
            "openai",
            "anthropic",
            "llama"
        };
    }
}
