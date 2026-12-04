namespace Game_Log.Api.Controllers;

using Core.Services;
using Core.Models;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class LogEntriesController(ILogEntryService logEntryService) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<LogEntry>>> GetLogEntries()
    {
        var logEntries = await logEntryService.GetLogEntriesAsync();
        return Ok(logEntries);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<LogEntry>> GetLogEntry(int id)
    {
        var logEntry = await logEntryService.GetLogEntryAsync(id);
        if (logEntry is null)
        {
            return NotFound();
        }
        return Ok(logEntry);
    }

    [HttpPost]
    public async Task<ActionResult<LogEntry>> CreateLogEntry(LogEntry logEntry)
    {
        var createdLogEntry = await logEntryService.CreateLogEntryAsync(logEntry);
        return CreatedAtAction(nameof(GetLogEntry), new { id = createdLogEntry.Id }, createdLogEntry);
    }
    
    [HttpPut("{id:int}")]
    public async Task<ActionResult<LogEntry>> UpdateLogEntry(int id, LogEntry logEntry)
    {
        var updatedLogEntry = await logEntryService.UpdateLogEntryAsync(id,logEntry);
        if (updatedLogEntry is null)
        {
            return NotFound();
        }
        return Ok(updatedLogEntry);
    }
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteLogEntry(int id)
    {
        var deletedLogEntry = await logEntryService.DeleteLogEntryAsync(id);
        if (deletedLogEntry is null)
        {
            return NotFound();
        }
        return NoContent();
    }
}