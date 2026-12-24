using System;
using System.Collections.Generic;

class Employee
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Designation { get; set; }

    public Employee(int id, string name, string designation)
    {
        Id = id;
        Name = name;
        Designation = designation;
    }

    public override string ToString()
    {
        return $"ID: {Id} | {Name} ({Designation})";
    }
}

class Program
{
    static void AddDepartment(Dictionary<string, List<Employee>> departments, string deptName)
    {
        if (departments.ContainsKey(deptName))
        {
            Console.WriteLine($"Error: Department '{deptName}' already exists.");
            return;
        }
        departments.Add(deptName, new List<Employee>());
        Console.WriteLine($"Department '{deptName}' created.");
    }

    static bool EmployeeIdExists(Dictionary<string, List<Employee>> departments, int id)
    {
        foreach (var entry in departments)
        {
            foreach (Employee emp in entry.Value)
            {
                if (emp.Id == id) return true;
            }
        }
        return false;
    }

    static void AddEmployee(Dictionary<string, List<Employee>> departments, string deptName, Employee emp)
    {
        if (!departments.ContainsKey(deptName))
        {
            Console.WriteLine($"Error: Department '{deptName}' not found.");
            return;
        }
        if (EmployeeIdExists(departments, emp.Id))
        {
            Console.WriteLine($"Error: Employee ID {emp.Id} already exists.");
            return;
        }
        departments[deptName].Add(emp);
        Console.WriteLine($"Added {emp.Name} to {deptName}.");
    }

    static void SearchEmployeeById(Dictionary<string, List<Employee>> departments, int id)
    {
        foreach (var entry in departments)
        {
            foreach (Employee emp in entry.Value)
            {
                if (emp.Id == id)
                {
                    Console.WriteLine($"Found in {entry.Key}: {emp}");
                    return;
                }
            }
        }
        Console.WriteLine($"Employee ID {id} not found in any department.");
    }

    static void TransferEmployee(Dictionary<string, List<Employee>> departments, int empId, string fromDept, string toDept)
    {
        if (!departments.ContainsKey(fromDept) || !departments.ContainsKey(toDept))
        {
            Console.WriteLine("Error: Source or destination department does not exist.");
            return;
        }

        List<Employee> sourceList = departments[fromDept];
        Employee target = null;
        foreach (Employee emp in sourceList)
        {
            if (emp.Id == empId)
            {
                target = emp;
                break;
            }
        }

        if (target == null)
        {
            Console.WriteLine($"Error: Employee ID {empId} not found in {fromDept}.");
            return;
        }

        sourceList.Remove(target);
        departments[toDept].Add(target);
        Console.WriteLine($"Transferred {target.Name} (ID: {empId}) from {fromDept} to {toDept}.");
    }

    static void Main()
    {
        Dictionary<string, List<Employee>> departments = new Dictionary<string, List<Employee>>
        {
            {
                "IT", new List<Employee>
                {
                    new Employee(1, "Rahul", "Developer"),
                    new Employee(2, "Priya", "QA Engineer"),
                    new Employee(3, "Arjun", "SysAdmin")
                }
            },
            {
                "HR", new List<Employee>
                {
                    new Employee(4, "Sneha", "HR Manager"),
                    new Employee(5, "Kiran", "Recruiter")
                }
            },
            {
                "Operations", new List<Employee>
                {
                    new Employee(6, "Amit", "Ops Analyst"),
                    new Employee(7, "Neha", "Ops Lead")
                }
            }
        };

        // 1. Add a new department
        AddDepartment(departments, "Finance");

        // 2. Add an employee to an existing department
        AddEmployee(departments, "Finance", new Employee(8, "Vikram", "Accountant"));
        AddEmployee(departments, "IT", new Employee(1, "Duplicate", "Intern")); // Duplicate test

        // 3. Search employee across all departments by ID
        Console.WriteLine();
        SearchEmployeeById(departments, 2);
        SearchEmployeeById(departments, 99);

        // 4. Transfer an employee from IT to HR
        Console.WriteLine();
        TransferEmployee(departments, 3, "IT", "HR");

        // 5. Display employee count per department, 6. Highest count, 7. Total count
        Console.WriteLine("\nDepartment Employee Counts:");
        int totalEmployees = 0;
        string largestDept = "";
        int maxCount = -1;

        foreach (var entry in departments)
        {
            int count = entry.Value.Count;
            Console.WriteLine($"{entry.Key}: {count}");
            totalEmployees += count;

            if (count > maxCount)
            {
                maxCount = count;
                largestDept = entry.Key;
            }
        }

        Console.WriteLine($"\nDepartment with highest count: {largestDept} ({maxCount} employees)");
        Console.WriteLine($"Total employees across all departments: {totalEmployees}");
    }
}