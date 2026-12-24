using Microsoft.AspNetCore.Mvc;

namespace DotNet_Demo.Controllers
{
    public class EmployeeController : Controller
    {
        public IActionResult Index1()
        {
            return View();
        }

        public IActionResult Department()
        {
            return View();
        }

        public IActionResult Salary()
        {
            return View();
        }
    }
}
