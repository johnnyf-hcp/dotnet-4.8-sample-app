using Microsoft.AspNetCore.Mvc;
using DescopeSampleApp.Api.Services;

namespace DescopeSampleApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SampleController : ControllerBase
{
    private readonly TokenValidator _tokenValidator;
    private readonly ILogger<SampleController> _logger;

    public SampleController(TokenValidator tokenValidator, ILogger<SampleController> logger)
    {
        _tokenValidator = tokenValidator;
        _logger = logger;
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var authorizationHeader = Request.Headers.Authorization.FirstOrDefault();
        
        if (string.IsNullOrEmpty(authorizationHeader))
        {
            return Unauthorized(new { message = "Authorization header is missing" });
        }

        if (!authorizationHeader.StartsWith("Bearer ", StringComparison.OrdinalIgnoreCase))
        {
            return Unauthorized(new { message = "Invalid authorization scheme" });
        }

        var sessionToken = authorizationHeader.Substring("Bearer ".Length).Trim();
        
        if (string.IsNullOrEmpty(sessionToken))
        {
            return Unauthorized(new { message = "Token is missing" });
        }

        try
        {
            // Validate the session token
            var claimsPrincipal = await _tokenValidator.ValidateSession(sessionToken);
            
            _logger.LogInformation("Token validated successfully");
            
            return Ok(new { message = "This is a sample API endpoint.", timestamp = DateTime.UtcNow });
        }
        catch (UnauthorizedAccessException ex)
        {
            _logger.LogWarning(ex, "Token validation failed");
            return Unauthorized(new { message = "Invalid or expired token" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error validating token");
            return StatusCode(500, new { message = "Internal server error" });
        }
    }
}
