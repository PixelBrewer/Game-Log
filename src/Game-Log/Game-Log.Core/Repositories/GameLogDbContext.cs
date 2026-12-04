namespace Game_Log.Core.Repositories;

using Models;
using Microsoft.EntityFrameworkCore;
public class GameLogDbContext(DbContextOptions<GameLogDbContext> options) : DbContext(options)
{
    public DbSet<LogEntry> LogEntries { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<LogEntry>(entity =>
        {
            entity.ToTable("example");

            entity.HasKey(logEntry => logEntry.Id);

            entity.Property(logEntry => logEntry.Id)
                .HasColumnName("id");

            entity.Property(logEntry => logEntry.Name)
                .HasColumnName("name")
                .IsRequired();

            entity.Property(logEntry => logEntry.Console)
                .HasColumnName("console")
                .IsRequired();

            entity.Property(logEntry => logEntry.LastPlayed)
                .HasColumnName("last_played")
                .IsRequired();
        });
    }
}