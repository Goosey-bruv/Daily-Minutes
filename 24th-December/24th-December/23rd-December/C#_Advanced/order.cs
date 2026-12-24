using System;

class InsufficientStockException : Exception
{
    public InsufficientStockException(string message) : base(message) { }
}

class Product
{
    public string Name { get; set; } = "Wireless Mouse";
    public int AvailableStock { get; private set; } = 20;

    public void Purchase(int quantity)
    {
        if (quantity <= 0)
            throw new ArgumentException("Quantity must be greater than zero.");

        if (quantity > AvailableStock)
            throw new InsufficientStockException($"Insufficient stock. Requested: {quantity}, Available: {AvailableStock}.");

        AvailableStock -= quantity;
        Console.WriteLine($"Order successful! Purchased {quantity} unit(s). Remaining stock: {AvailableStock}");
    }
}

class Program
{
    static void Main()
    {
        Product product = new Product();

        while (true)
        {
            Console.Write($"\nEnter quantity to purchase (Available: {product.AvailableStock}, or type 'exit' to quit): ");
            string input = Console.ReadLine();

            if (string.Equals(input, "exit", StringComparison.OrdinalIgnoreCase))
                break;

            try
            {
                int quantity = int.Parse(input);
                product.Purchase(quantity);
            }
            catch (FormatException)
            {
                Console.WriteLine("Invalid input: Please enter a valid numeric quantity.");
            }
            catch (ArgumentException ex)
            {
                Console.WriteLine($"Argument Error: {ex.Message}");
            }
            catch (InsufficientStockException ex)
            {
                Console.WriteLine($"Stock Error: {ex.Message}");
            }
            finally
            {
                Console.WriteLine("Order processing completed");
            }
        }
    }
}