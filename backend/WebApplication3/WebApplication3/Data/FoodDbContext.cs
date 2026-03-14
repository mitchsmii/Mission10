using Microsoft.EntityFrameworkCore;

namespace WebApplication3.Data;

public class FoodDbContext: DbContext
{
    public FoodDbContext(DbContextOptions<FoodDbContext> options) : base(options)
    {
        
    }
    
    public DbSet<MarriotFood> Foods { get; set; }
}