using System;

public class HotelRoom
{
    public int RoomNumber;
    public string RoomType;
    public double PricePerNight;
    public bool IsOccupied = false;

    public void CheckIn()
    {
        if (!IsOccupied)
        {
            IsOccupied = true;
            Console.WriteLine($"Room {RoomNumber} checked in successfully.");
        }
        else
        {
            Console.WriteLine($"Room {RoomNumber} is already occupied.");
        }
    }

    public void CheckOut()
    {
        IsOccupied = false;
        Console.WriteLine($"Room {RoomNumber} checked out successfully.");
    }

    public double CalculateBill(int nights)
    {
        return nights * PricePerNight;
    }

    public void DisplayDetails()
    {
        Console.WriteLine($"Room {RoomNumber} ({RoomType}) | ₹{PricePerNight}/night | Occupied: {IsOccupied}");
    }
}

class Program
{
    static void Main()
    {
        HotelRoom r1 = new HotelRoom { RoomNumber = 101, RoomType = "Deluxe", PricePerNight = 3500 };
        HotelRoom r2 = new HotelRoom { RoomNumber = 202, RoomType = "Suite", PricePerNight = 7000 };

        r1.CheckIn();
        Console.WriteLine($"Bill for 3 nights (Room {r1.RoomNumber}): ₹{r1.CalculateBill(3)}");
        r1.DisplayDetails();
        r1.CheckOut();

        Console.WriteLine();
        r2.CheckIn();
        Console.WriteLine($"Bill for 2 nights (Room {r2.RoomNumber}): ₹{r2.CalculateBill(2)}");
        r2.DisplayDetails();
        r2.CheckOut();
    }
}