using System;
using System.Collections.Generic;
using System.Linq;

class Product
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Category { get; set; }
    public double Price { get; set; }
    public int Quantity { get; set; }

    public Product(int id, string name, string category, double price, int quantity)
    {
        Id = id;
        Name = name;
        Category = category;
        Price = price;
        Quantity = quantity;
    }

    public override string ToString()
    {
        return $"ID: {Id} | {Name} ({Category}) | ₹{Price} | Qty: {Quantity}";
    }
}

class Program
{
    static void Main()
    {
        List<Product> products = new List<Product>
        {
            new Product(101, "Laptop", "Electronics", 55000, 10),
            new Product(102, "Mouse", "Accessories", 800, 20),
            new Product(103, "Keyboard", "Accessories", 1500, 15),
            new Product(104, "Monitor", "Electronics", 12000, 5),
            new Product(105, "Webcam", "Accessories", 3000, 3),
            new Product(106, "Tablet", "Electronics", 25000, 8)
        };

        // 1. Products priced above 5000
        Console.WriteLine("Products priced above ₹5000:");
        foreach (var p in products.Where(p => p.Price > 5000))
            Console.WriteLine(p);

        // 2. Only product names using Select()
        Console.WriteLine("\nProduct Names:");
        foreach (var name in products.Select(p => p.Name))
            Console.WriteLine(name);

        // 3. Sort by price descending
        Console.WriteLine("\nSorted by Price (Descending):");
        foreach (var p in products.OrderByDescending(p => p.Price))
            Console.WriteLine(p);

        // 4. Three most expensive products
        Console.WriteLine("\nTop 3 Most Expensive Products:");
        foreach (var p in products.OrderByDescending(p => p.Price).Take(3))
            Console.WriteLine(p);

        // 5. Group products by category
        Console.WriteLine("\nGrouped by Category:");
        foreach (var group in products.GroupBy(p => p.Category))
        {
            Console.WriteLine($"[{group.Key}]");
            foreach (var p in group)
                Console.WriteLine($"  - {p.Name} (₹{p.Price})");
        }

        // 6. Average product price
        double avgPrice = products.Average(p => p.Price);
        Console.WriteLine($"\nAverage Product Price: ₹{avgPrice:F2}");

        // 7. Total inventory value
        double totalValue = products.Sum(p => p.Price * p.Quantity);
        Console.WriteLine($"Total Inventory Value: ₹{totalValue}");

        // 8. Products with quantity below 5
        Console.WriteLine("\nProducts with Quantity Below 5:");
        foreach (var p in products.Where(p => p.Quantity < 5))
            Console.WriteLine(p);
    }
}