using Employee.api.Model;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Linq;
using System;

namespace Employee.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DepartmentMasterController : ControllerBase
    {
        private readonly EmployeeDbContext _context;
        public DepartmentMasterController(EmployeeDbContext context)
        {
            _context = context;
        }

        [HttpGet("GetAllDepartments")]
        public IActionResult GetDepartment()
        {
            var deptList = _context.Departments.ToList();
            return Ok(deptList);
        }

        [HttpPost("AddDepartment")]
        public IActionResult AddDepartment([FromBody] Department dept)
        {
            if (dept == null || string.IsNullOrWhiteSpace(dept.departmentName))
            {
                return BadRequest("Department name is required.");
            }

            var name = dept.departmentName.Trim();

            // Check for existing department name (case-insensitive)
            var exists = _context.Departments.Any(d => d.departmentName != null && d.departmentName.ToLower() == name.ToLower());
            if (exists)
            {
                return Conflict("Department name already exists.");
            }
            var newDept = new Department
            {
                departmentName = name,
                isActive = dept.isActive
            };
            _context.Departments.Add(newDept);
            _context.SaveChanges();
            return Ok("Department added successfully");
        }

        [HttpPut("UpdateDepartment")]
        public IActionResult UpdateDepartment([FromBody] Department dept)
        {
            var existingDept = _context.Departments.Find(dept.departmentId);
            if (existingDept == null)
            {
                return NotFound("Department not found");
            }
            existingDept.departmentName = dept.departmentName;
            existingDept.isActive = dept.isActive;
            _context.SaveChanges();
            return Ok("Department updated successfully");
        }

        [HttpDelete("DeleteDepartment/{id}")]
        public IActionResult DeleteDepartment(int id)
        {
            var dept = _context.Departments.Find(id);
            if (dept == null)
            {
                return NotFound("Department not found");
            }
            _context.Departments.Remove(dept);
            _context.SaveChanges();
            return Ok("Department deleted successfully");
        }
    }
}
