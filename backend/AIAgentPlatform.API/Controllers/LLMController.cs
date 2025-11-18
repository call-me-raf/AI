using AIAgentPlatform.API.DTOs;
using AIAgentPlatform.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace AIAgentPlatform.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LLMController : ControllerBase
{
    private readonly ILLMService _llmService;
    private readonly ILogger<LLMController> _logger;

    public LLMController(ILLMService llmService, ILogger<LLMController> logger)
    {
        _llmService = llmService;
        _logger = logger;
    }

    [HttpGet("list")]
    public ActionResult<List<LLMDto>> GetAvailableLLMs()
    {
        try
        {
            var llms = new List<LLMDto>
            {
                new LLMDto
                {
                    Id = "openai",
                    Name = "OpenAI GPT-4",
                    Provider = "OpenAI",
                    Description = "Advanced language model by OpenAI",
                    IsAvailable = true
                },
                new LLMDto
                {
                    Id = "anthropic",
                    Name = "Claude 3 Sonnet",
                    Provider = "Anthropic",
                    Description = "Powerful AI assistant by Anthropic",
                    IsAvailable = true
                },
                new LLMDto
                {
                    Id = "llama",
                    Name = "Llama 2",
                    Provider = "Meta",
                    Description = "Open-source language model",
                    IsAvailable = false
                }
            };

            return Ok(llms);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting available LLMs");
            return StatusCode(500, "Internal server error");
        }
    }
}
