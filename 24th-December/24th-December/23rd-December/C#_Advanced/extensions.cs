using System;

static class StringExtensions
{
    public static int WordCount(this string str)
    {
        if (string.IsNullOrWhiteSpace(str))
            return 0;

        return str.Split(new[] { ' ', '\t', '\n' }, StringSplitOptions.RemoveEmptyEntries).Length;
    }

    public static string ReverseText(this string str)
    {
        if (str == null) return null;

        char[] chars = str.ToCharArray();
        Array.Reverse(chars);
        return new string(chars);
    }

    public static bool IsPalindrome(this string str)
    {
        if (string.IsNullOrEmpty(str)) return false;

        string cleaned = str.RemoveSpaces().ToLower();
        return cleaned == cleaned.ReverseText();
    }

    public static string RemoveSpaces(this string str)
    {
        return str?.Replace(" ", "") ?? "";
    }
}

class Program
{
    static void Main()
    {
        string text = "Welcome to C Sharp";
        string word = "madam";

        Console.WriteLine($"Text: \"{text}\"");
        Console.WriteLine($"WordCount: {text.WordCount()}");
        Console.WriteLine($"ReverseText: {text.ReverseText()}");
        Console.WriteLine($"IsPalindrome: {text.IsPalindrome()}");
        Console.WriteLine($"RemoveSpaces: {text.RemoveSpaces()}");

        Console.WriteLine($"\nWord: \"{word}\"");
        Console.WriteLine($"WordCount: {word.WordCount()}");
        Console.WriteLine($"ReverseText: {word.ReverseText()}");
        Console.WriteLine($"IsPalindrome: {word.IsPalindrome()}");
        Console.WriteLine($"RemoveSpaces: {word.RemoveSpaces()}");
    }
}