using API.entity;
using Microsoft.EntityFrameworkCore;

namespace API.Data;

public class DataContext(DbContextOptions options) : DbContext(options)
{
    public DbSet<product> Products => Set<product>();

public  DbSet<Cart> carts => Set<Cart>();


    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.Entity<product>().HasData(
new List<product>
{
    new product{Id=1,Name="iphone 15",Description="telefon açıklaması",ImageUrl="1.jpg",Prıce=7000,IsActivr=true,Stock=100},
    new product{Id=2,Name="iphone 16",Description="telefon açıklaması",ImageUrl="2.jpg",Prıce=8000,IsActivr=true,Stock=100},
    new product{Id=3,Name="iphone 16 Pro",Description="telefon açıklaması",ImageUrl="3.jpg",Prıce=9000,IsActivr=false,Stock=100},
    new product{Id=4,Name="iphone 16 Pro Max",Description="telefon açıklaması",ImageUrl="4.jpg",Prıce=10000,IsActivr=true,Stock=100},
}
        );
    }
}