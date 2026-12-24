using System;
using System.Collections.Generic;

class Ticket
{
    public int TicketId { get; set; }
    public string Description { get; set; }
    public string Status { get; set; }

    public Ticket(int ticketId, string description, string status = "Pending")
    {
        TicketId = ticketId;
        Description = description;
        Status = status;
    }

    public override string ToString()
    {
        return $"ID: {TicketId} | {Description} | Status: {Status}";
    }
}

class Program
{
    static void AddTicket(Queue<Ticket> pending, Stack<Ticket> resolved, Ticket ticket)
    {
        foreach (Ticket t in pending)
        {
            if (t.TicketId == ticket.TicketId)
            {
                Console.WriteLine($"Error: Ticket ID {ticket.TicketId} already exists in pending queue.");
                return;
            }
        }
        foreach (Ticket t in resolved)
        {
            if (t.TicketId == ticket.TicketId)
            {
                Console.WriteLine($"Error: Ticket ID {ticket.TicketId} already exists in resolved stack.");
                return;
            }
        }
        pending.Enqueue(ticket);
        Console.WriteLine($"Added ticket: {ticket.TicketId} - {ticket.Description}");
    }

    static void ProcessNextTicket(Queue<Ticket> pending, Stack<Ticket> resolved)
    {
        if (pending.Count == 0)
        {
            Console.WriteLine("No pending tickets to process.");
            return;
        }
        Ticket ticket = pending.Dequeue();
        ticket.Status = "Resolved";
        resolved.Push(ticket);
        Console.WriteLine($"Processed & Resolved: {ticket}");
    }

    static void ReopenLastResolved(Queue<Ticket> pending, Stack<Ticket> resolved)
    {
        if (resolved.Count == 0)
        {
            Console.WriteLine("No resolved tickets available to reopen.");
            return;
        }
        Ticket ticket = resolved.Pop();
        ticket.Status = "Pending";
        pending.Enqueue(ticket);
        Console.WriteLine($"Reopened ticket and moved back to queue: {ticket}");
    }

    static void Main()
    {
        Queue<Ticket> pendingQueue = new Queue<Ticket>();
        Stack<Ticket> resolvedStack = new Stack<Ticket>();

        pendingQueue.Enqueue(new Ticket(101, "Password reset", "Pending"));
        pendingQueue.Enqueue(new Ticket(102, "Network issue", "Pending"));
        pendingQueue.Enqueue(new Ticket(103, "Software installation", "Pending"));
        pendingQueue.Enqueue(new Ticket(104, "Printer issue", "Pending"));
        pendingQueue.Enqueue(new Ticket(105, "Email configuration", "Pending"));

        // 1. Add new tickets
        AddTicket(pendingQueue, resolvedStack, new Ticket(106, "VPN access"));
        AddTicket(pendingQueue, resolvedStack, new Ticket(101, "Duplicate ticket")); // Duplicate test

        // 2, 3, 4. Process tickets in FIFO order, mark Resolved, push to stack
        Console.WriteLine();
        ProcessNextTicket(pendingQueue, resolvedStack);
        ProcessNextTicket(pendingQueue, resolvedStack);

        // 5. Display all pending tickets
        Console.WriteLine("\nPending Tickets:");
        foreach (Ticket t in pendingQueue)
        {
            Console.WriteLine(t);
        }

        // 6. Peek most recently resolved ticket without removing it
        Console.WriteLine();
        if (resolvedStack.Count > 0)
            Console.WriteLine($"Most recently resolved: {resolvedStack.Peek()}");
        else
            Console.WriteLine("No resolved tickets.");

        // 7. Reopen most recently resolved ticket
        Console.WriteLine();
        ReopenLastResolved(pendingQueue, resolvedStack);

        // 8. Display pending and resolved counts
        Console.WriteLine($"\nPending count: {pendingQueue.Count}");
        Console.WriteLine($"Resolved count: {resolvedStack.Count}");
    }
}