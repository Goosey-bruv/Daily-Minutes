using System;
class Patient
{
    private int _age;

    public int PatientId { get; set; }
    public string Name { get; set; }

    public int Age
    {
        get => _age;
        set
        {
            if (value >= 0 && value <= 120)
                _age = value;
            else
                Console.WriteLine($"Invalid age ({value}). Age must be between 0 and 120.");
        }
    }

    public int NumberOfDays { get; set; }
    public double ChargePerDay { get; set; }

    public Patient() { }

    public Patient(int patientId, string name, int age, int numberOfDays, double chargePerDay)
    {
        PatientId = patientId;
        Name = name;
        Age = age;
        NumberOfDays = numberOfDays;
        ChargePerDay = chargePerDay;
    }

    public double CalculateBill()
    {
        return NumberOfDays * ChargePerDay;
    }

    public void DisplayDetails()
    {
        Console.WriteLine($"ID: {PatientId}, Name: {Name}, Age: {Age}, Days: {NumberOfDays}, Rate: ₹{ChargePerDay}, Total Bill: ₹{CalculateBill()}");
    }
}

class Program
{
    static void Main()
    {
        Patient p1 = new Patient(1, "Amit", 35, 4, 2500);
        Patient p2 = new Patient(2, "Neha", 29, 2, 3000);
        Patient p3 = new Patient { PatientId = 3, Name = "Vikram", Age = 50, NumberOfDays = 5, ChargePerDay = 2000 };

        p1.DisplayDetails();
        p2.DisplayDetails();
        p3.DisplayDetails();
    }
}