using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, int> products = new Dictionary<string, int>
        {
            { "Laptop", 55000 },
            { "Mouse", 800 },
            { "Keyboard", 1500 },
            { "Monitor", 12000 },
            { "Headphones", 2500 }
        };

        // 1. Add "Webcam" with price 3000
        products.Add("Webcam", 3000);

        // 2. Update Laptop price to 52000
        products["Laptop"] = 52000;

        // 3. Remove Mouse
        products.Remove("Mouse");

        // 4. Display price of Monitor
        Console.WriteLine($"Monitor Price: {products["Monitor"]}");

        // 5. Check whether "Printer" exists
        Console.WriteLine($"Does Printer exist? {products.ContainsKey("Printer")}");

        // 6. Attempt to add another Keyboard using TryAdd()
        bool added = products.TryAdd("Keyboard", 2000);
        Console.WriteLine($"Was duplicate Keyboard added? {added}");

        // 7. Retrieve price of Printer using TryGetValue()
        if (products.TryGetValue("Printer", out int printerPrice))
            Console.WriteLine($"Printer Price: {printerPrice}");
        else
            Console.WriteLine("Printer not found.");

        // 8. Display all products and prices
        Console.WriteLine("\nAll Products:");
        foreach (KeyValuePair<string, int> item in products)
        {
            Console.WriteLine($"{item.Key}: {item.Value}");
        }

        // 9. Display total number of products
        Console.WriteLine($"Total products: {products.Count}");
    }
}