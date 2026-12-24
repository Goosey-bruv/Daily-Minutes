using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        List<string> students = new List<string> { "Rahul", "Priya", "Arjun", "Sneha", "Kiran" };

        // 1. Add two new students
        students.Add("Vikram");
        students.Add("Neha");

        // 2. Insert a student at index 2
        students.Insert(2, "Amit");

        // 3. Remove "Arjun"
        students.Remove("Arjun");

        // 4. Replace "Priya" with "Anjali"
        int priyaIndex = students.IndexOf("Priya");
        if (priyaIndex != -1)
            students[priyaIndex] = "Anjali";

        // 5. Check whether "Sneha" exists
        bool exists = students.Contains("Sneha");
        Console.WriteLine($"Does Sneha exist? {exists}");

        // 6. Sort alphabetically
        students.Sort();

        // 7. Display all students and total count
        Console.WriteLine("\nStudents:");
        foreach (string student in students)
        {
            Console.WriteLine(student);
        }
        Console.WriteLine($"Total count: {students.Count}");
    }
}