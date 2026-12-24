using System;
using System.Collections.Generic;
using System.Linq;

class Student
{
    public int StudentId { get; set; }
    public string Name { get; set; }
    public int CourseId { get; set; }

    public Student(int studentId, string name, int courseId)
    {
        StudentId = studentId;
        Name = name;
        CourseId = courseId;
    }
}

class Course
{
    public int CourseId { get; set; }
    public string CourseName { get; set; }

    public Course(int courseId, string courseName)
    {
        CourseId = courseId;
        CourseName = courseName;
    }
}

class Program
{
    static void Main()
    {
        List<Student> students = new List<Student>
        {
            new Student(101, "Rahul", 1),
            new Student(102, "Priya", 2),
            new Student(103, "Amit", 1),
            new Student(104, "Sneha", 3),
            new Student(105, "Kiran", 5)
        };

        List<Course> courses = new List<Course>
        {
            new Course(1, "C#"),
            new Course(2, "Angular"),
            new Course(3, "SQL"),
            new Course(4, "Python")
        };

        // 1. Inner Join
        Console.WriteLine("Inner Join (Students with matching courses):");
        var innerJoin = from s in students
                        join c in courses on s.CourseId equals c.CourseId
                        select new { s.Name, c.CourseName };

        foreach (var item in innerJoin)
            Console.WriteLine($"{item.Name} -> {item.CourseName}");

        // 2 & 3. Left Join with "Not Assigned"
        Console.WriteLine("\nLeft Join (All students):");
        var leftJoin = from s in students
                       join c in courses on s.CourseId equals c.CourseId into courseGroup
                       from c in courseGroup.DefaultIfEmpty()
                       select new
                       {
                           s.Name,
                           CourseName = c != null ? c.CourseName : "Not Assigned"
                       };

        foreach (var item in leftJoin)
            Console.WriteLine($"{item.Name} -> {item.CourseName}");

        // 4. Group students by CourseId and display student count
        Console.WriteLine("\nStudent Count by CourseId:");
        var grouped = students.GroupBy(s => s.CourseId);
        foreach (var group in grouped)
            Console.WriteLine($"CourseId {group.Key}: {group.Count()} student(s)");
    }
}