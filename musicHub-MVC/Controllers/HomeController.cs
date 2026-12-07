using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using musicHub_MVC.Models;

namespace musicHub_MVC.Controllers;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }

    
}
