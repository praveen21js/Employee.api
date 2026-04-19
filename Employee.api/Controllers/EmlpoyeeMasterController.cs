using Employee.api.Model;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using System;

namespace Employee.api.Controllers
{
    [Route("api/EmployeeMaster")]
    [ApiController]
    public class EmlpoyeeMasterController : ControllerBase
    {
            private readonly EmployeeDbContext _context;

            public EmlpoyeeMasterController(EmployeeDbContext context)
            {
                _context = context;
            }

        // GET: api/Employee
        // GET: api/Employee
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var employees = await (
                    from e in _context.Employees
                    join d in _context.Designations on e.designationId equals d.designationId
                    join dept in _context.Departments on d.departmentId equals dept.departmentId
                    select new
                    {
                        e.employeeId,
                        e.name,
                        e.email,
                        e.contactNo,
                        e.altContactNo,
                        e.address,
                        e.city,
                        e.state,
                        e.pincode,
                        e.role,
                        e.createdDate,
                        e.modifiedDate,
                        e.designationId,
                        d.designationName,        // ✅ from Designation table
                        d.departmentId,
                        dept.departmentName       // ✅ from Department table
                    }
                ).ToListAsync();

                return Ok(employees);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while retrieving employees.", error = ex.Message });
            }
        }

        // GET: api/Employee/5
        [HttpGet("{id}")]
            public async Task<IActionResult> GetById(int id)
            {
                try
                {
                    var employee = await _context.Employees.FindAsync(id);
                    if (employee == null)
                        return NotFound(new { message = $"Employee with ID {id} not found." });

                    return Ok(employee);
                }
                catch (Exception ex)
                {
                    return StatusCode(500, new { message = "An error occurred while retrieving the employee.", error = ex.Message });
                }
            }

            // GET: api/Employee/search?name=John&city=Mumbai&state=MH&designationId=1
            //                        &sortBy=name&sortOrder=asc&pageNumber=1&pageSize=10
            [HttpGet("search")]
            public async Task<IActionResult> Search(
                [FromQuery] string? name,
                [FromQuery] string? city,
                [FromQuery] string? state,
                [FromQuery] string? pincode,
                [FromQuery] int? designationId,
                [FromQuery] string sortBy = "employeeId",
                [FromQuery] string sortOrder = "asc",
                [FromQuery] int pageNumber = 1,
                [FromQuery] int pageSize = 10)
            {
                try
                {
                    if (pageNumber < 1 || pageSize < 1)
                        return BadRequest(new { message = "pageNumber and pageSize must be greater than 0." });

                    var query = _context.Employees.AsQueryable();

                    // ── Filters ────────────────────────────────────────────────
                    if (!string.IsNullOrWhiteSpace(name))
                        query = query.Where(e => e.name.Contains(name));

                    if (!string.IsNullOrWhiteSpace(city))
                        query = query.Where(e => e.city.Contains(city));

                    if (!string.IsNullOrWhiteSpace(state))
                        query = query.Where(e => e.state.Contains(state));

                    if (!string.IsNullOrWhiteSpace(pincode))
                        query = query.Where(e => e.pincode == pincode);

                    if (designationId.HasValue)
                        query = query.Where(e => e.designationId == designationId.Value);

                    // ── Sorting ────────────────────────────────────────────────
                    query = sortBy.ToLower() switch
                    {
                        "name" => sortOrder.ToLower() == "desc" ? query.OrderByDescending(e => e.name) : query.OrderBy(e => e.name),
                        "city" => sortOrder.ToLower() == "desc" ? query.OrderByDescending(e => e.city) : query.OrderBy(e => e.city),
                        "state" => sortOrder.ToLower() == "desc" ? query.OrderByDescending(e => e.state) : query.OrderBy(e => e.state),
                        "designationid" => sortOrder.ToLower() == "desc" ? query.OrderByDescending(e => e.designationId) : query.OrderBy(e => e.designationId),
                        "createddate" => sortOrder.ToLower() == "desc" ? query.OrderByDescending(e => e.createdDate) : query.OrderBy(e => e.createdDate),
                        "modifieddate" => sortOrder.ToLower() == "desc" ? query.OrderByDescending(e => e.modifiedDate) : query.OrderBy(e => e.modifiedDate),
                        _ => sortOrder.ToLower() == "desc" ? query.OrderByDescending(e => e.employeeId) : query.OrderBy(e => e.employeeId),
                    };

                    // ── Pagination ─────────────────────────────────────────────
                    int totalRecords = await query.CountAsync();
                    int totalPages = (int)Math.Ceiling((double)totalRecords / pageSize);

                    var employees = await query
                        .Skip((pageNumber - 1) * pageSize)
                        .Take(pageSize)
                        .ToListAsync();

                    return Ok(new
                    {
                        totalRecords,
                        totalPages,
                        currentPage = pageNumber,
                        pageSize,
                        data = employees
                    });
                }
                catch (Exception ex)
                {
                    return StatusCode(500, new { message = "An error occurred while searching employees.", error = ex.Message });
                }
            }

            // POST: api/Employee
            [HttpPost]
            public async Task<IActionResult> Create([FromBody] Employee.api.Model.EmployeeModel employee)
            {
                try
                {
                    if (!ModelState.IsValid)
                        return BadRequest(ModelState);

                    // ── Unique checks ──────────────────────────────────────────
                    bool contactExists = await _context.Employees.AnyAsync(e => e.contactNo == employee.contactNo);
                    if (contactExists)
                        return Conflict(new { message = $"Contact number '{employee.contactNo}' is already registered." });

                    bool emailExists = await _context.Employees.AnyAsync(e => e.email == employee.email);
                    if (emailExists)
                        return Conflict(new { message = $"Email '{employee.email}' is already registered." });

                    // ── Designation existence check ────────────────────────────
                    bool designationExists = await _context.Designations.AnyAsync(d => d.designationId == employee.designationId);
                    if (!designationExists)
                        return BadRequest(new { message = $"Designation with ID {employee.designationId} does not exist." });

                    employee.createdDate = DateTime.UtcNow;
                    employee.modifiedDate = DateTime.UtcNow;

                    _context.Employees.Add(employee);
                    await _context.SaveChangesAsync();

                    return CreatedAtAction(nameof(GetById), new { id = employee.employeeId }, employee);
                }
                catch (Exception ex)
                {
                    return StatusCode(500, new { message = "An error occurred while creating the employee.", error = ex.Message });
                }
            }

            // PUT: api/Employee/5
            [HttpPut("{id}")]
            public async Task<IActionResult> Update(int id, [FromBody] Employee.api.Model.EmployeeModel employee)
            {
                try
                {
                    if (!ModelState.IsValid)
                        return BadRequest(ModelState);

                    if (id != employee.employeeId)
                        return BadRequest(new { message = "ID in the URL does not match the ID in the request body." });

                    var existing = await _context.Employees.FindAsync(id);
                    if (existing == null)
                        return NotFound(new { message = $"Employee with ID {id} not found." });

                    // ── Unique checks (exclude current record) ─────────────────
                    bool contactExists = await _context.Employees.AnyAsync(e => e.contactNo == employee.contactNo && e.employeeId != id);
                    if (contactExists)
                        return Conflict(new { message = $"Contact number '{employee.contactNo}' is already registered." });

                    bool emailExists = await _context.Employees.AnyAsync(e => e.email == employee.email && e.employeeId != id);
                    if (emailExists)
                        return Conflict(new { message = $"Email '{employee.email}' is already registered." });

                    // ── Designation existence check ────────────────────────────
                    bool designationExists = await _context.Designations.AnyAsync(d => d.designationId == employee.designationId);
                    if (!designationExists)
                        return BadRequest(new { message = $"Designation with ID {employee.designationId} does not exist." });

                    // ── Apply updates ──────────────────────────────────────────
                    existing.name = employee.name;
                    existing.contactNo = employee.contactNo;
                    existing.email = employee.email;
                    existing.city = employee.city;
                    existing.state = employee.state;
                    existing.pincode = employee.pincode;
                    existing.altContactNo = employee.altContactNo;
                    existing.address = employee.address;
                    existing.designationId = employee.designationId;
                    existing.modifiedDate = DateTime.UtcNow;

                    await _context.SaveChangesAsync();
                    return Ok(new { message = "Employee updated successfully.", data = existing });
                }
                catch (Exception ex)
                {
                    return StatusCode(500, new { message = "An error occurred while updating the employee.", error = ex.Message });
                }
            }

            // DELETE: api/Employee/5
            [HttpDelete("{id}")]
            public async Task<IActionResult> Delete(int id)
            {
                try
                {
                    var employee = await _context.Employees.FindAsync(id);
                    if (employee == null)
                        return NotFound(new { message = $"Employee with ID {id} not found." });

                    _context.Employees.Remove(employee);
                    await _context.SaveChangesAsync();

                    return Ok(new { message = $"Employee with ID {id} deleted successfully." });
                }
                catch (Exception ex)
                {
                    return StatusCode(500, new { message = "An error occurred while deleting the employee.", error = ex.Message });
                }
            }
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto request)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var user = await _context.Employees
                    .FirstOrDefaultAsync(u => u.email == request.email && u.contactNo == request.contactNo);

                if (user == null)
                    return Unauthorized(new { message = "Invalid email or password." });

                return Ok(new { message = "Login successful.", 
                    data = new
                    {
                        user.employeeId,
                        user.name,
                        user.contactNo,
                        user.email,
                        user.city,
                        user.state,
                        user.pincode,
                        user.altContactNo,
                        user.designationId,
                        user.role
                    }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred during login.", error = ex.Message });
            }
        }
    }
}
