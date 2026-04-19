using Employee.api.Model;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using System;

namespace Employee.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DesignationMasterController : ControllerBase
    {
            private readonly EmployeeDbContext _context;

            public DesignationMasterController(EmployeeDbContext context)
            {
                _context = context;
            }

        // GET: api/Designation
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var designations = await (
                    from d in _context.Designations
                    join dept in _context.Departments
                        on d.departmentId equals dept.departmentId
                    select new
                    {
                        d.designationId,
                        d.designationName,
                        d.departmentId,
                        dept.departmentName
                    }
                ).ToListAsync();

                return Ok(designations);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while retrieving designations.", error = ex.Message });
            }
        }

        // GET: api/Designation/5
        [HttpGet("{id}")]
            public async Task<IActionResult> GetById(int id)
            {
                try
                {
                    var designation = await _context.Designations.FindAsync(id);
                    if (designation == null)
                        return NotFound(new { message = $"Designation with ID {id} not found." });

                    return Ok(designation);
                }
                catch (Exception ex)
                {
                    return StatusCode(500, new { message = "An error occurred while retrieving the designation.", error = ex.Message });
                }
            }

            // GET: api/Designation/filter?departmentId=1&designationName=Manager
            [HttpGet("filter")]
            public async Task<IActionResult> Filter([FromQuery] int? departmentId, [FromQuery] string? designationName)
            {
                try
                {
                    var query = _context.Designations.AsQueryable();

                    if (departmentId.HasValue)
                        query = query.Where(d => d.departmentId == departmentId.Value);

                    if (!string.IsNullOrWhiteSpace(designationName))
                        query = query.Where(d => d.designationName.Contains(designationName));

                    var result = await query.ToListAsync();

                    if (!result.Any())
                        return NotFound(new { message = "No designations found matching the given criteria." });

                    return Ok(result);
                }
                catch (Exception ex)
                {
                    return StatusCode(500, new { message = "An error occurred while filtering designations.", error = ex.Message });
                }
            }

            // POST: api/Designation
            [HttpPost]
            public async Task<IActionResult> Create([FromBody] Designation designation)
            {
                try
                {
                    if (!ModelState.IsValid)
                        return BadRequest(ModelState);

                    var departmentExists = await _context.Departments.AnyAsync(d => d.departmentId == designation.departmentId);
                    if (!departmentExists)
                        return BadRequest(new { message = $"Department with ID {designation.departmentId} does not exist." });

                    _context.Designations.Add(designation);
                    await _context.SaveChangesAsync();

                    return CreatedAtAction(nameof(GetById), new { id = designation.designationId }, designation);
                }
                catch (Exception ex)
                {
                    return StatusCode(500, new { message = "An error occurred while creating the designation.", error = ex.Message });
                }
            }

            // PUT: api/Designation/5
            [HttpPut("{id}")]
            public async Task<IActionResult> Update(int id, [FromBody] Designation designation)
            {
                try
                {
                    if (!ModelState.IsValid)
                        return BadRequest(ModelState);

                    if (id != designation.designationId)
                        return BadRequest(new { message = "ID in the URL does not match the ID in the request body." });

                    var existing = await _context.Designations.FindAsync(id);
                    if (existing == null)
                        return NotFound(new { message = $"Designation with ID {id} not found." });

                    var departmentExists = await _context.Departments.AnyAsync(d => d.departmentId == designation.departmentId);
                    if (!departmentExists)
                        return BadRequest(new { message = $"Department with ID {designation.departmentId} does not exist." });

                    existing.designationName = designation.designationName;
                    existing.departmentId = designation.departmentId;

                    await _context.SaveChangesAsync();
                    return Ok(new { message = "Designation updated successfully.", data = existing });
                }
                catch (Exception ex)
                {
                    return StatusCode(500, new { message = "An error occurred while updating the designation.", error = ex.Message });
                }
            }

            // DELETE: api/Designation/5
            [HttpDelete("{id}")]
            public async Task<IActionResult> Delete(int id)
            {
                try
                {
                    var designation = await _context.Designations.FindAsync(id);
                    if (designation == null)
                        return NotFound(new { message = $"Designation with ID {id} not found." });

                    _context.Designations.Remove(designation);
                    await _context.SaveChangesAsync();

                    return Ok(new { message = $"Designation with ID {id} deleted successfully." });
                }
                catch (Exception ex)
                {
                    return StatusCode(500, new { message = "An error occurred while deleting the designation.", error = ex.Message });
                }
            }
        }
    }
