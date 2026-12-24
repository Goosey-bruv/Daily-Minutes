using System;

delegate double DeliveryCharge(double distance);

class Program
{
    static double StandardDelivery(double distance) => distance * 10;
    static double ExpressDelivery(double distance) => distance * 20;
    static double PremiumDelivery(double distance) => distance * 30;

    static void CalculateDelivery(string deliveryType, double distance, DeliveryCharge chargeCalculator)
    {
        double cost = chargeCalculator(distance);
        Console.WriteLine($"{deliveryType} Delivery ({distance} km): ₹{cost}");
    }

    static void Main()
    {
        double distance = 25;

        // Using named methods
        Console.WriteLine("=== Using Methods ===");
        CalculateDelivery("Standard", distance, StandardDelivery);
        CalculateDelivery("Express", distance, ExpressDelivery);
        CalculateDelivery("Premium", distance, PremiumDelivery);

        // Replacing methods with lambda expressions
        Console.WriteLine("\n=== Using Lambda Expressions ===");
        CalculateDelivery("Standard", distance, d => d * 10);
        CalculateDelivery("Express", distance, d => d * 20);
        CalculateDelivery("Premium", distance, d => d * 30);
    }
}