namespace API.entity;

public class Cart
{
    public int CartId { get; set; }
    public string CustomerId { get; set; } = null!  ;
    public List<CartItem> CartItems { get; set; } = new();
    public void AddItem(product product, int quantity)
    {
        var item = CartItems.Where(c => c.ProductId == product.Id).FirstOrDefault();
        if (item == null)
        {
            CartItems.Add(new CartItem { product = product, Quantity = quantity });
        }
        else
        {
            item.Quantity += quantity;
        }
    }

    public void DeleteItem(int ProductId, int quantity)
    {
        var item = CartItems.Where(c => c.ProductId == ProductId).FirstOrDefault();

        if (item == null) return;

        item.Quantity -= quantity;

        if (item.Quantity == 0)
        {
            CartItems.Remove(item);
        }
    }
}
public class CartItem
{
    public int CartItemId { get; set; }
    public int ProductId { get; set; }
    public product product { get; set; } = null!;
    public int CartId { get; set; }
    public int Quantity { get; set; }


    
}