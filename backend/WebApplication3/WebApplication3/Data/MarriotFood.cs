using System.ComponentModel.DataAnnotations;
namespace WebApplication3.Data;

public class MarriotFood
{
    [Key]
    public int FoodId { get; set; }
    [Required]
    public string EventName { get; set; }
    [Required]
    public string Vendor { get; set; }
    [Required]
    public string FoodRating { get; set; }
}