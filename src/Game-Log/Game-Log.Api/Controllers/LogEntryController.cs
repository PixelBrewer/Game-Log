namespace Game_Log.Api.Controllers;

using Core.Services;
using Core.Models;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class LogEntryController(ILogEntryService logEntryService) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<LogEntry>>> GetLogEntries()
    {
        var logEntries = await logEntryService.GetLogEntriesAsync();
        return Ok(logEntries);
    }
}