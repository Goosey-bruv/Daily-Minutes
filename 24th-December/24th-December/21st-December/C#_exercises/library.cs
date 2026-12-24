using System;

public class Book
{
    public int BookId;
    public string Title;
    public string Author;
    public bool IsAvailable = true;

    public void BorrowBook()
    {
        if (IsAvailable)
        {
            IsAvailable = false;
            Console.WriteLine($"'{Title}' has been borrowed.");
        }
        else
        {
            Console.WriteLine($"'{Title}' is currently unavailable.");
        }
    }

    public void ReturnBook()
    {
        IsAvailable = true;
        Console.WriteLine($"'{Title}' has been returned.");
    }

    public void DisplayDetails()
    {
        Console.WriteLine($"ID: {BookId} | {Title} by {Author} | Available: {IsAvailable}");
    }
}

class Program
{
    static void Main()
    {
        Book b1 = new Book { BookId = 101, Title = "Clean Code", Author = "Robert C. Martin" };
        Book b2 = new Book { BookId = 102, Title = "C# in Depth", Author = "Jon Skeet" };
        Book b3 = new Book { BookId = 103, Title = "Design Patterns", Author = "GoF" };

        b1.BorrowBook();
        b1.BorrowBook(); // Already borrowed
        b2.BorrowBook();
        b1.ReturnBook();

        Console.WriteLine();
        b1.DisplayDetails();
        b2.DisplayDetails();
        b3.DisplayDetails();
    }
}