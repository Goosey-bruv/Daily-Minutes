-- Insert into Customers
INSERT INTO Customers (CustomerID, CustomerName, Email, City)
VALUES 
    (1, 'Kiran', 'kiran@example.com', 'Hyderabad'),
    (2, 'Meera', 'meera@example.com', 'Mumbai'),
    (3, 'David', 'david@example.com', 'Bangalore'),
    (4, 'Farhan', 'farhan@example.com', 'Delhi'),
    (5, 'Kavya', 'kavya@example.com', 'Chennai');

-- Insert into Orders
INSERT INTO Orders (OrderID, CustomerID, OrderDate, Amount)
VALUES 
    (101, 1, '2026-12-01', 15000),
    (102, 2, '2026-12-02', 8500),
    (103, 1, '2026-12-03', 22000),
    (104, 3, '2026-12-04', 4500),
    (105, 4, '2026-12-05', 12000),
    (106, 2, '2026-12-06', 7500);
GO