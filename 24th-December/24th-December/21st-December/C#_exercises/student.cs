using System;
public class Student
{
    public int StudentId;
    public string Name;
    public int Marks1, Marks2, Marks3;

    public int CalculateTotal()
    {
        return Marks1 + Marks2 + Marks3;
    }

    public double CalculateAverage()
    {
        return CalculateTotal() / 3.0;
    }

    public void DisplayDetails()
    {
        Console.WriteLine($"ID: {StudentId}, Name: {Name}");
        Console.WriteLine($"Marks: {Marks1}, {Marks2}, {Marks3}");
        Console.WriteLine($"Total: {CalculateTotal()}, Average: {CalculateAverage():F2}");
        Console.WriteLine();
    }
}

class Program
{
    static void Main()
    {
        Student s1 = new Student { StudentId = 1, Name = "Rahul", Marks1 = 85, Marks2 = 90, Marks3 = 88 };
        Student s2 = new Student { StudentId = 2, Name = "Priya", Marks1 = 78, Marks2 = 82, Marks3 = 91 };

        s1.DisplayDetails();
        s2.DisplayDetails();
    }
}