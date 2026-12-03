namespace Game_Log.Core.Models;

public class LogEntry
{
    public int id { get; set; }
    public string name { get; set; } = string.Empty;
    public string console { get; set; } = string.Empty;
    public DateOnly last_played { get; set; }
}