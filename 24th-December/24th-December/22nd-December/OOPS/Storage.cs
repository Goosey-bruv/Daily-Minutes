using System;

interface IFileStorage
{
    void Save(string fileName);
    void Delete(string fileName);
}

class LocalFileStorage : IFileStorage
{
    public void Save(string fileName) => Console.WriteLine($"Saved '{fileName}' to Local Storage.");
    public void Delete(string fileName) => Console.WriteLine($"Deleted '{fileName}' from Local Storage.");
}

class AzureFileStorage : IFileStorage
{
    public void Save(string fileName) => Console.WriteLine($"Saved '{fileName}' to Azure Blob Storage.");
    public void Delete(string fileName) => Console.WriteLine($"Deleted '{fileName}' from Azure Blob Storage.");
}

class AwsFileStorage : IFileStorage
{
    public void Save(string fileName) => Console.WriteLine($"Saved '{fileName}' to AWS S3.");
    public void Delete(string fileName) => Console.WriteLine($"Deleted '{fileName}' from AWS S3.");
}

class FileManager
{
    public void Upload(IFileStorage storage, string fileName)
    {
        storage.Save(fileName);
    }

    public void Upload(IFileStorage storage, string[] fileNames)
    {
        foreach (string file in fileNames)
        {
            storage.Save(file);
        }
    }
}

class Program
{
    static void Main()
    {
        FileManager manager = new FileManager();

        IFileStorage local = new LocalFileStorage();
        IFileStorage azure = new AzureFileStorage();
        IFileStorage aws = new AwsFileStorage();

        manager.Upload(local, "report.pdf");
        manager.Upload(azure, new[] { "img1.png", "img2.png" });
        aws.Delete("old_backup.zip");
    }
}