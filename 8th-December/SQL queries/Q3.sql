-- Option A: View each table separately
SELECT * FROM Customers;
SELECT * FROM Orders;

-- Option B: View combined customer and order details
SELECT 
    c.CustomerID,
    c.CustomerName,
    c.Email,
    c.City,
    o.OrderID,
    o.OrderDate,
    o.Amount
FROM Customers c
LEFT JOIN Orders o ON c.CustomerID = o.CustomerID;
GO