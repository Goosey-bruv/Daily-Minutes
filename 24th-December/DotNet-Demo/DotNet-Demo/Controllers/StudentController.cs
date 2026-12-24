using Microsoft.AspNetCore.Mvc;
using DotNet_Demo.Models;

public class StudentController : Controller
{
    public IActionResult Index()
    {
        Student student = new Student
        {
            Id = 101,
            Name = "Rahul",
            Course = "CSE",
            Marks = 90
        };
        return View(student);
    }
}

//namespace DotNet_Demo.Controllers
//{
//    public class StudentController : Controller
//    {
//        //public IActionResult Index()
//        //{
//        //    ViewData["Name"] = "Rahul";
//        //    ViewData["Age"] = 25;
//        //    ViewData["Course"] = "CSE";
//        //    ViewData["Marks"] = 90;

//        //    return View();
//        //}

//        //public IActionResult FirstName()
//        //{
//        //    return View();
//        //}
//        //public IActionResult LastName()
//        //{
//        //    return View();
//        //}

//        //public IActionResult TestPush() //checking for push to remote repository
//        //{
//        //    return View();
//        //}

//        public IActionResult Index()
//        {
//            //List<string> students = new List<string>() //type casting has been done, not dynamic
//            //{
//            //    "Rahul",
//            //    "Ramesh",
//            //    "Suresh",
//            //    "Mahesh"
//            //};
//            //ViewBag.Students = students; //using viewbag makes it dynamic
//            //ViewData["Students"] = students;

//            //ViewBag.Name = "Rahul"; //this is dynamic, no type casting has been done
//            //ViewBag.Age = 25;
//            //ViewBag.Course = "CSE";
//            //ViewBag.Marks = 90;

//            //return View();

//            ViewData["Name"] = "Rahul";
//            ViewBag.Age = 25;
//            TempData["Message"] = "Student registered successfully!";
//            return RedirectToAction("Details");
//        }

//        public IActionResult Details()
//        {
//            return View();
//        }
//    }
//}
