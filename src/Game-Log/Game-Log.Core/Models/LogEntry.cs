using System.ComponentModel.DataAnnotations;

namespace Game_Log.Core.Models;

using System.Text.Json.Serialization;

public class LogEntry
{
    public int Id { get; set; }
    [Required]
    public string Name { get; set; } = string.Empty;
    [Required]
    public string Console { get; set; } = string.Empty;
    [JsonPropertyName("last_played")]
    [Required]
    public DateOnly LastPlayed { get; set; }
}

