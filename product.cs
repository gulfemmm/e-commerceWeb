using System.ComponentModel.DataAnnotations;

namespace API.entity;

public class product
{
    public int Id { get; set; }
    [Required]

    public string? Name { get; set; }
    public string? Description { get; set; }
    public decimal Prıce { get; set; }
    public bool IsActivr { get; set; }
    public string? ImageUrl { get; set; }
    public int Stock { get; set; }
}
