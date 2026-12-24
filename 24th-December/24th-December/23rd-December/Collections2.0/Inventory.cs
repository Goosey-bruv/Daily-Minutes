using System;
using System.Collections.Generic;

class Product
{
    public int Id { get; set; }
    public string Name { get; set; }
    public double Price { get; set; }
    public int Quantity { get; set; }

    public Product(int id, string name, double price, int quantity)
    {
        Id = id;
        Name = name;
        Price = price;
        Quantity = quantity;
    }

    public override string ToString()
    {
        return $"ID: {Id} | {Name} | Price: ₹{Price} | Qty: {Quantity}";
    }
}

class Program
{
    static void AddProduct(List<Product> inventory, Product newProduct)
    {
        foreach (Product p in inventory)
        {
            if (p.Id == newProduct.Id)
            {
                Console.WriteLine($"Error: Product with ID {newProduct.Id} already exists.");
                return;
            }
        }
        inventory.Add(newProduct);
        Console.WriteLine($"Added product: {newProduct.Name} (ID: {newProduct.Id}).");
    }

    static Product FindById(List<Product> inventory, int id)
    {
        foreach (Product p in inventory)
        {
            if (p.Id == id)
                return p;
        }
        return null;
    }

    static void UpdateQuantity(List<Product> inventory, int id, int newQuantity)
    {
        Product p = FindById(inventory, id);
        if (p == null)
        {
            Console.WriteLine($"Error: Product ID {id} not found.");
            return;
        }
        if (newQuantity < 0)
        {
            Console.WriteLine("Error: Quantity cannot be negative.");
            return;
        }
        p.Quantity = newQuantity;
        Console.WriteLine($"Updated quantity for {p.Name} (ID: {id}) to {newQuantity}.");
    }

    static void RemoveProduct(List<Product> inventory, int id)
    {
        Product p = FindById(inventory, id);
        if (p == null)
        {
            Console.WriteLine($"Error: Cannot remove. Product ID {id} not found.");
            return;
        }
        inventory.Remove(p);
        Console.WriteLine($"Removed product: {p.Name} (ID: {id}).");
    }

    static void Main()
    {
        List<Product> inventory = new List<Product>
        {
            new Product(101, "Laptop", 55000, 10),
            new Product(102, "Mouse", 800, 25),
            new Product(103, "Keyboard", 1500, 15),
            new Product(104, "Monitor", 12000, 3),
            new Product(105, "Webcam", 3000, 2)
        };

        // 1. Add product (unique ID check)
        AddProduct(inventory, new Product(106, "Headphones", 2500, 8));
        AddProduct(inventory, new Product(101, "Tablet", 20000, 5)); // Duplicate test

        // 2. Search by ID
        Product found = FindById(inventory, 104);
        Console.WriteLine(found != null ? $"\nFound: {found}" : "\nProduct not found.");

        // 3. Update quantity
        UpdateQuantity(inventory, 105, 6);
        UpdateQuantity(inventory, 999, 10); // Missing test

        // 4. Remove product by ID
        RemoveProduct(inventory, 102);

        // 5. Display products with quantity below 5
        Console.WriteLine("\nProducts with quantity below 5:");
        bool anyLow = false;
        foreach (Product p in inventory)
        {
            if (p.Quantity < 5)
            {
                Console.WriteLine(p);
                anyLow = true;
            }
        }
        if (!anyLow) Console.WriteLine("None.");

        // 6. Total inventory value & 7. Most expensive product
        double totalValue = 0;
        Product mostExpensive = inventory.Count > 0 ? inventory[0] : null;
        foreach (Product p in inventory)
        {
            totalValue += p.Price * p.Quantity;
            if (p.Price > mostExpensive.Price)
                mostExpensive = p;
        }

        Console.WriteLine($"\nTotal Inventory Value: ₹{totalValue}");
        if (mostExpensive != null)
            Console.WriteLine($"Most Expensive Product: {mostExpensive.Name} (₹{mostExpensive.Price})");
    }
}