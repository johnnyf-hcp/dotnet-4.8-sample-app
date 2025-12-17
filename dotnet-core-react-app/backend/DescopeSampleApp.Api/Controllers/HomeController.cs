using Microsoft.AspNetCore.Mvc;

namespace DescopeSampleApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HomeController : ControllerBase
{
    private readonly ILogger<HomeController> _logger;

    public HomeController(ILogger<HomeController> logger)
    {
        _logger = logger;
    }

    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new 
        { 
            title = "Home Page",
            message = "Click on the Authenticated Page in the NavBar to login with Descope and test the Sample API.",
            timestamp = DateTime.UtcNow
        });
    }
}
