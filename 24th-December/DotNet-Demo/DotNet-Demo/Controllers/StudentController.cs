using Microsoft.AspNetCore.Mvc;

namespace DotNet_Demo.Controllers
{
    public class StudentController : Controller
    {
        public IActionResult Index()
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
