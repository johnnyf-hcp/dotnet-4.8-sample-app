using Jose;
using Newtonsoft.Json.Linq;

namespace DescopeSampleApp.Api.Services;

public class TokenValidator
{
    private readonly HttpClient _httpClient;
    private readonly string _projectId;
    private readonly ILogger<TokenValidator> _logger;

    public TokenValidator(IHttpClientFactory httpClientFactory, IConfiguration configuration, ILogger<TokenValidator> logger)
    {
        _httpClient = httpClientFactory.CreateClient();
        _projectId = Environment.GetEnvironmentVariable("DESCOPE_PROJECT_ID") 
                     ?? configuration["Descope:ProjectId"] 
                     ?? throw new InvalidOperationException("Descope Project ID is not configured");
        _logger = logger;
    }

    public async Task<string> ValidateSession(string sessionToken)
    {
        try
        {
            var jwks = await GetPublicKeyAsync(_projectId);

            foreach (var jwk in jwks.Keys)
            {
                try
                {
                    Jwk pubKey = jwk;
                    var payload = JWT.Decode(sessionToken, jwk);
                    return payload;
                }
                catch (Exception)
                {
                    // If decoding fails with this key, try the next one
                }
            }

            throw new UnauthorizedAccessException("Failed to validate token with any JWK.");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error parsing and verifying token");
            throw;
        }
    }

    public bool VerifyTokenExpiration(string sessionToken)
    {
        try
        {
            var payload = JWT.Payload<JObject>(sessionToken);
            var expirationTime = DateTimeOffset.FromUnixTimeSeconds((long)payload["exp"]!);
            return expirationTime > DateTimeOffset.UtcNow;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error verifying token expiration");
            return false;
        }
    }

    private async Task<JwkSet> GetPublicKeyAsync(string projectId)
    {
        try
        {
            var url = $"https://api.descope.com/{projectId}/.well-known/jwks.json";
            string keys = await _httpClient.GetStringAsync(url);
            JwkSet jwks = JwkSet.FromJson(keys, JWT.DefaultSettings.JsonMapper);
            return jwks;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching public key");
            throw;
        }
    }
}
