using API.Data;
using API.DTO;
using API.entity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Http; 

namespace API.Controllers
{
    [ApiController]
    [Route("/api/[controller]")]
    public class CartController : ControllerBase
    {
        private readonly DataContext _context;

        public CartController(DataContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<CartDTO>> GetCart()
        {
            var cart = await GetOrCreate();
            return CartToDTO(cart);
        }

        [HttpPost]
        public async Task<ActionResult> AddItemToCart([FromQuery] int productId, [FromQuery] int quantity)
        {
            var cart = await GetOrCreate();
            var product = await _context.Products.FirstOrDefaultAsync(i => i.Id == productId);

            if (product == null)
                return NotFound("The product is not in database");

            cart.AddItem(product, quantity);

            var result = await _context.SaveChangesAsync() > 0;

            if (result)
                return CreatedAtAction(nameof(GetCart), CartToDTO(cart));

            return BadRequest(new ProblemDetails { Title = "The product cannot be added to cart" });
        }

        [HttpDelete]
        public async Task<ActionResult> DeleteItemFromCart([FromQuery] int productId, [FromQuery] int quantity)
        {
            var cart = await GetOrCreate();
            cart.DeleteItem(productId, quantity);

            var result = await _context.SaveChangesAsync() > 0;

            if (result)
                return Ok();

            return BadRequest(new ProblemDetails { Title = "Problem removing item from the cart" });
        }

        private async Task<Cart> GetOrCreate()
        {
            var customerId = Request.Cookies["customerId"];

            if (!string.IsNullOrEmpty(customerId))
            {
                var existingCart = await _context.carts
                    .Include(i => i.CartItems)
                    .ThenInclude(i => i.product)
                    .Where(i => i.CustomerId == customerId)
                    .FirstOrDefaultAsync();

                if (existingCart != null)
                    return existingCart;
            }

            customerId = Guid.NewGuid().ToString();
            var cookieOptions = new CookieOptions
            {
                Expires = DateTime.Now.AddMonths(1),
                IsEssential = true,
                SameSite = SameSiteMode.None,  
                Secure = true                 
            };

            Response.Cookies.Append("customerId", customerId, cookieOptions);

            var cart = new Cart { CustomerId = customerId };
            _context.carts.Add(cart);
            await _context.SaveChangesAsync();

            return cart;
        }

        private CartDTO CartToDTO(Cart cart)
        {
            return new CartDTO
            {
                CartId = cart.CartId,
                CustomerId = cart.CustomerId,
                CartItems = cart.CartItems.Select(item => new CartItemDTO
                {
                    ProductId = item.ProductId,
                    Name = item.product.Name,
                    Price = item.product.Prıce,  
                    Quantity = item.Quantity,
                    ImageUrl = item.product.ImageUrl
                }).ToList()
            };
        }
    }
}
