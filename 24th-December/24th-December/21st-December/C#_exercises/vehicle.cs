using System;

public class Vehicle
{
    public string RegistrationNumber;
    public string Brand;
    public string Model;
    public int Speed;

    public void Accelerate(int value)
    {
        if (value > 0)
            Speed += value;
    }

    public void Brake(int value)
    {
        if (value > 0)
            Speed = Math.Max(0, Speed - value);
    }

    public void DisplayDetails()
    {
        Console.WriteLine($"{Brand} {Model} ({RegistrationNumber}) - Current Speed: {Speed} km/h");
    }
}

class Program
{
    static void Main()
    {
        Vehicle v1 = new Vehicle { RegistrationNumber = "OD-02-AB-1234", Brand = "Honda", Model = "City", Speed = 20 };
        Vehicle v2 = new Vehicle { RegistrationNumber = "OD-02-XY-5678", Brand = "Hyundai", Model = "Creta", Speed = 50 };

        v1.Accelerate(40);
        v1.Brake(15);
        v1.DisplayDetails();

        v2.Accelerate(20);
        v2.Brake(100); // Will stop at 0, not negative
        v2.DisplayDetails();
    }
}