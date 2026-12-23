using System;

class Vehicle
{
    public string VehicleNumber { get; set; }
    public string Brand { get; set; }
    public string Model { get; set; }

    public Vehicle(string vehicleNumber, string brand, string model)
    {
        VehicleNumber = vehicleNumber;
        Brand = brand;
        Model = model;
    }

    public virtual void Start()
    {
        Console.WriteLine("Vehicle engine started");
    }
}

class Car : Vehicle
{
    public int NumberOfDoors { get; set; }

    public Car(string vehicleNumber, string brand, string model, int doors)
        : base(vehicleNumber, brand, model)
    {
        NumberOfDoors = doors;
    }

    public override void Start()
    {
        Console.WriteLine("Car engine started");
    }
}

class Bike : Vehicle
{
    public int EngineCapacity { get; set; }

    public Bike(string vehicleNumber, string brand, string model, int cc)
        : base(vehicleNumber, brand, model)
    {
        EngineCapacity = cc;
    }

    public override void Start()
    {
        Console.WriteLine("Bike engine started");
    }
}

class Bus : Vehicle
{
    public int SeatingCapacity { get; set; }

    public Bus(string vehicleNumber, string brand, string model, int seats)
        : base(vehicleNumber, brand, model)
    {
        SeatingCapacity = seats;
    }

    public override void Start()
    {
        Console.WriteLine("Bus engine started");
    }
}

class Program
{
    static void Main()
    {
        Vehicle[] vehicles =
        {
            new Car("OD02A1111", "Tata", "Nexon", 4),
            new Bike("OD02B2222", "Royal Enfield", "Classic", 350),
            new Bus("OD02C3333", "Volvo", "9400", 45)
        };

        foreach (Vehicle v in vehicles)
        {
            v.Start();
        }
    }
}