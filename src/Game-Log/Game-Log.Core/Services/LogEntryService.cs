namespace Game_Log.Core.Services;

using Microsoft.EntityFrameworkCore;
using Models;
using Repositories;

public interface ILogEntryService
{
    Task<List<LogEntry>> GetLogEntriesAsync();
}

public class LogEntryService(GameLogDbContext db) : ILogEntryService
{
    public async Task<List<LogEntry>> GetLogEntriesAsync()
    {
        return await db.LogEntries.ToListAsync();
    }
}