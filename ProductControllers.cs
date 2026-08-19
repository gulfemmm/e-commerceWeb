using API.entity;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/products")]
public class ProductsController : ControllerBase
{
    private readonly List<product> products = new List<product>()
    {
        new product { Id = 1, Name = "kedi 1", Description = "kedi ayrıntıları", ImageUrl = "1.jpg", Prıce = 7000, IsActivr = true },
        new product { Id = 2, Name = "kedi 2", Description = "kedi ayrıntıları", ImageUrl = "2.jpg", Prıce = 7000, IsActivr = true },
        new product { Id = 3, Name = "kedi 3", Description = "kedi ayrıntıları", ImageUrl = "3.jpg", Prıce = 65468486, IsActivr = true },
            new product { Id = 4, Name = "kedi 4", Description = "kedi ayrıntıları", ImageUrl = "4.jpg", Prıce = 92455, IsActivr = true },
            new product { Id = 5, Name = "kedi 5", Description = "kedi ayrıntıları", ImageUrl = "5.png", Prıce = 4646846, IsActivr = true },
            new product { Id = 6, Name = "kedi 6", Description = "kedi ayrıntıları", ImageUrl = "6.jpg", Prıce = 94684654864, IsActivr = true },
            new product { Id = 7, Name = "kedi 7", Description = "kedi ayrıntıları", ImageUrl = "7.jpg", Prıce = 6845648465, IsActivr = true },
        
    };

    [HttpGet]
    public IActionResult GetProducts() => Ok(products);

    [HttpGet("{id}")]
    public IActionResult GetProduct(int id)
    {
        var product = products.FirstOrDefault(p => p.Id == id);
        if (product == null)
            return NotFound("Ürün bulunamadı");
        return Ok(product);
    }
}
