namespace Game_Log.Core.Services;

using Microsoft.EntityFrameworkCore;
using Models;
using Repositories;

public interface ILogEntryService
{
    Task<List<LogEntry>> GetLogEntriesAsync();
    Task<LogEntry?> GetLogEntryAsync(int id);
    Task<LogEntry> CreateLogEntryAsync(LogEntry logEntry);
    Task<LogEntry?> UpdateLogEntryAsync(int id, LogEntry logEntry);
    Task<LogEntry?> DeleteLogEntryAsync(int id);
}

public class LogEntryService(GameLogDbContext db) : ILogEntryService
{
    public async Task<List<LogEntry>> GetLogEntriesAsync()
    {
        return await db.LogEntries
            .AsNoTracking()
            .OrderBy(logEntry => logEntry.Id)
            .ToListAsync();
    }

    public async Task<LogEntry?> GetLogEntryAsync(int id)
    {
        return await db.LogEntries
            .AsNoTracking().
            FirstOrDefaultAsync(logEntry => logEntry.Id == id);
    }

    public async Task<LogEntry> CreateLogEntryAsync(LogEntry logEntry)
    {
        db.LogEntries.Add(logEntry);
        await db.SaveChangesAsync();

        return logEntry;
    }

    public async Task<LogEntry?> UpdateLogEntryAsync(int id, LogEntry logEntry)
    {
        var logEntryToUpdate = await db.LogEntries.FindAsync(id);

        if (logEntryToUpdate is null)
        {
            return null;
        }

        logEntryToUpdate.Name = logEntry.Name;
        logEntryToUpdate.Console = logEntry.Console;
        logEntryToUpdate.LastPlayed = logEntry.LastPlayed;

        await db.SaveChangesAsync();

        return logEntryToUpdate;
    }

    public async Task<LogEntry?> DeleteLogEntryAsync(int id)
    {
        var logEntryToDelete = await db.LogEntries.FindAsync(id);

        if (logEntryToDelete is null)
        {
            return null;
        }

        db.LogEntries.Remove(logEntryToDelete);
        await db.SaveChangesAsync();

        return logEntryToDelete;
    }
}