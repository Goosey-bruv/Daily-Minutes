using System;
using System.Collections.Generic;

class Program
{
    static void RegisterParticipant(Dictionary<string, HashSet<string>> courses, string course, string participant)
    {
        if (!courses.ContainsKey(course))
        {
            Console.WriteLine($"Error: Course '{course}' does not exist.");
            return;
        }
        bool added = courses[course].Add(participant);
        if (added)
            Console.WriteLine($"Registered '{participant}' for {course}.");
        else
            Console.WriteLine($"Duplicate prevented: '{participant}' is already registered for {course}.");
    }

    static void RemoveParticipant(Dictionary<string, HashSet<string>> courses, string course, string participant)
    {
        if (!courses.ContainsKey(course))
        {
            Console.WriteLine($"Error: Course '{course}' does not exist.");
            return;
        }
        bool removed = courses[course].Remove(participant);
        if (removed)
            Console.WriteLine($"Removed '{participant}' from {course}.");
        else
            Console.WriteLine($"Error: '{participant}' is not registered in {course}.");
    }

    static void Main()
    {
        Dictionary<string, HashSet<string>> courses = new Dictionary<string, HashSet<string>>
        {
            { "C#", new HashSet<string> { "Rahul", "Priya", "Amit" } },
            { "Angular", new HashSet<string> { "Priya", "Sneha", "Rahul" } },
            { "SQL", new HashSet<string> { "Amit", "Kiran", "Sneha" } }
        };

        // 1. Register new participant & 2. Prevent duplicates
        RegisterParticipant(courses, "SQL", "Vikram");
        RegisterParticipant(courses, "C#", "Rahul"); // Duplicate test

        // 3. Remove a participant from a course
        RemoveParticipant(courses, "SQL", "Vikram");
        RemoveParticipant(courses, "Angular", "Nobody"); // Missing test

        // 4. Display all unique participants across courses
        HashSet<string> allUnique = new HashSet<string>();
        foreach (var entry in courses)
        {
            foreach (string participant in entry.Value)
            {
                allUnique.Add(participant);
            }
        }

        Console.WriteLine("\nAll unique participants:");
        foreach (string participant in allUnique)
        {
            Console.WriteLine(participant);
        }

        // 5. Participants attending both C# and Angular
        Console.WriteLine("\nAttending both C# and Angular:");
        foreach (string participant in courses["C#"])
        {
            if (courses["Angular"].Contains(participant))
                Console.WriteLine(participant);
        }

        // 6. Participants attending all three courses
        Console.WriteLine("\nAttending all three courses (C#, Angular, SQL):");
        bool foundAllThree = false;
        foreach (string participant in courses["C#"])
        {
            if (courses["Angular"].Contains(participant) && courses["SQL"].Contains(participant))
            {
                Console.WriteLine(participant);
                foundAllThree = true;
            }
        }
        if (!foundAllThree)
            Console.WriteLine("None.");

        // 7. Course-wise participant count
        Console.WriteLine("\nCourse-wise participant count:");
        foreach (var entry in courses)
        {
            Console.WriteLine($"{entry.Key}: {entry.Value.Count}");
        }

        // 8. Total unique participants
        Console.WriteLine($"\nTotal unique participants: {allUnique.Count}");
    }
}