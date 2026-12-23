using System;
using System.Collections.Generic;

class SupportTicket
{
    public int TicketId { get; set; }
    public string Description { get; set; }
    public int Priority { get; set; }
    public string Status { get; set; }

    public SupportTicket(int ticketId, string description, int priority, string status)
    {
        TicketId = ticketId;
        Description = description;
        Priority = priority;
        Status = status;
    }
}

class Program
{
    static string ClassifyPriority(int priority) => priority switch
    {
        1 => "Critical",
        2 => "High",
        3 => "Medium",
        4 => "Low",
        _ => "Invalid"
    };

    static void InspectTicket(SupportTicket ticket)
    {
        // 3. Null pattern matching
        if (ticket is null)
        {
            Console.WriteLine("Ticket is missing (null).");
            return;
        }

        string classification = ClassifyPriority(ticket.Priority);
        Console.Write($"ID: {ticket.TicketId} | {ticket.Description} | Priority: {ticket.Priority} ({classification}) | Status: {ticket.Status}");

        // 2. Property pattern matching
        if (ticket is { Priority: 1, Status: "Open" })
        {
            Console.Write(" -> [URGENT: Immediate action required!]");
        }

        Console.WriteLine();
    }

    static void Main()
    {
        List<SupportTicket> tickets = new List<SupportTicket>
        {
            new SupportTicket(1, "Server down", 1, "Open"),
            new SupportTicket(2, "Login failure", 2, "In Progress"),
            new SupportTicket(3, "UI alignment bug", 3, "Open"),
            new SupportTicket(4, "Typo on FAQ page", 4, "Closed"),
            new SupportTicket(5, "Legacy data import", 9, "Open"),
            null // Testing null pattern matching
        };

        foreach (SupportTicket ticket in tickets)
        {
            InspectTicket(ticket);
        }
    }
}