using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Dictionary<string, List<string>> departments = new Dictionary<string, List<string>>
        {
            { "IT", new List<string> { "Rahul", "Priya", "Arjun" } },
            { "HR", new List<string> { "Sneha", "Kiran" } },
            { "Finance", new List<string> { "Amit", "Neha" } }
        };

        // 1. Add a new employee to IT
        departments["IT"].Add("Vikram");

        // 2. Remove Kiran from HR
        departments["HR"].Remove("Kiran");

        // 3. Create a new department named Marketing with two employees
        departments.Add("Marketing", new List<string> { "Ravi", "Pooja" });

        // 4. Display only IT employees
        Console.WriteLine("IT Employees:");
        foreach (string emp in departments["IT"])
        {
            Console.WriteLine(emp);
        }

        // 5. Display each department and its employee count
        Console.WriteLine("\nDepartment Employee Counts:");
        foreach (KeyValuePair<string, List<string>> dept in departments)
        {
            Console.WriteLine($"{dept.Key}: {dept.Value.Count}");
        }

        // 6. Display all departments along with their employees
        Console.WriteLine();
        foreach (KeyValuePair<string, List<string>> dept in departments)
        {
            Console.WriteLine(dept.Key);
            foreach (string emp in dept.Value)
            {
                Console.WriteLine(emp);
            }
            Console.WriteLine();
        }
    }
}