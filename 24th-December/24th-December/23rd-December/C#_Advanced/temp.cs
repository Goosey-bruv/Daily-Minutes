using System;

class TemperatureSensor
{
    public double Temperature { get; private set; }

    public event Action<double> TemperatureExceeded;

    public void UpdateTemperature(double newTemperature)
    {
        Temperature = newTemperature;
        Console.WriteLine($"\nTemperature updated to {Temperature}°C");

        if (Temperature > 40)
        {
            TemperatureExceeded?.Invoke(Temperature);
        }
    }
}

class Program
{
    static void SendAlert(double temp)
    {
        Console.WriteLine($"[ALERT] Warning! Temperature exceeded threshold: {temp}°C");
    }

    static void LogTemperature(double temp)
    {
        Console.WriteLine($"[LOG] High temperature recorded: {temp}°C");
    }

    static void Main()
    {
        TemperatureSensor sensor = new TemperatureSensor();

        // 3. Subscribe both methods
        sensor.TemperatureExceeded += SendAlert;
        sensor.TemperatureExceeded += LogTemperature;

        // 4. Test temperatures
        sensor.UpdateTemperature(30);
        sensor.UpdateTemperature(38);
        sensor.UpdateTemperature(42);
        sensor.UpdateTemperature(45);

        // 5. Unsubscribe SendAlert()
        sensor.TemperatureExceeded -= SendAlert;
        Console.WriteLine("\n--- Unsubscribed SendAlert() ---");

        // 6. Update to 50 (only LogTemperature runs now)
        sensor.UpdateTemperature(50);
    }
}