using Microsoft.AspNetCore.Mvc;

namespace _24th_December.Controllers
{
    public class StudentController : Controller //inheriting from Controller class
    {
        //public string Index() //return the string from Index method for /Student path
        //{
        //    return "This is the Student Index page";
        //}

        //public string FirstName() //action not method
        //{
        //    return "Anika";
        //}

        //public string LastName()
        //{
        //    return "Vishwakarma";
        //}

        public IActionResult Index() //create view for Index method
        {
            return View();
        }

        public IActionResult FirstName()
        {
            return View();
        }

        public IActionResult LastName()
        {
            return View();
        }
    }
}
