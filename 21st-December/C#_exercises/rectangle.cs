using System;

public class Rectangle
{
    public double Length;
    public double Width;

    public double CalculateArea()
    {
        return Length * Width;
    }

    public double CalculatePerimeter()
    {
        return 2 * (Length + Width);
    }

    public void Display()
    {
        Console.WriteLine($"Length: {Length}, Width: {Width}");
        Console.WriteLine($"Area: {CalculateArea()}, Perimeter: {CalculatePerimeter()}\n");
    }
}

class Program
{
    static void Main()
    {
        Rectangle r1 = new Rectangle { Length = 10, Width = 5 };
        Rectangle r2 = new Rectangle { Length = 7.5, Width = 4.2 };

        r1.Display();
        r2.Display();
    }
}