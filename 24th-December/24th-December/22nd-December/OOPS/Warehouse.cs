using System;

class Inventory
{
    private int _availableQuantity;

    public int ItemId { get; set; }
    public string ItemName { get; set; }
    public int AvailableQuantity => _availableQuantity;

    public Inventory(int itemId, string itemName, int initialQuantity)
    {
        ItemId = itemId;
        ItemName = itemName;
        _availableQuantity = initialQuantity >= 0 ? initialQuantity : 0;
    }

    public void AddStock(int quantity)
    {
        if (quantity <= 0)
        {
            Console.WriteLine("Error: Quantity to add must be greater than zero.");
            return;
        }
        _availableQuantity += quantity;
        Console.WriteLine($"Added {quantity} units of {ItemName}.");
    }

    public void RemoveStock(int quantity)
    {
        if (quantity <= 0)
        {
            Console.WriteLine("Error: Quantity to remove must be greater than zero.");
            return;
        }
        if (quantity > _availableQuantity)
        {
            Console.WriteLine($"Error: Insufficient stock. Only {_availableQuantity} available.");
            return;
        }
        _availableQuantity -= quantity;
        Console.WriteLine($"Removed {quantity} units of {ItemName}.");
    }

    public void DisplayStock()
    {
        Console.WriteLine($"Item ID: {ItemId}, Name: {ItemName}, Available Quantity: {AvailableQuantity}");
    }
}

class Program
{
    static void Main()
    {
        Inventory item = new Inventory(101, "Laptops", 10);
        item.DisplayStock();

        item.AddStock(5);
        item.AddStock(-3);      // Invalid
        item.RemoveStock(0);    // Invalid
        item.RemoveStock(20);   // Invalid (exceeds stock)
        item.RemoveStock(4);    // Valid

        item.DisplayStock();
    }
}