namespace Game_Log.Core.Repositories;

using Models;
using Microsoft.EntityFrameworkCore;
public class GameLogDbContext(DbContextOptions<GameLogDbContext> options) : DbContext(options)
{
    public DbSet<LogEntry> LogEntries { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<LogEntry>().ToTable("example");
    }
}