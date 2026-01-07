using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Text.Json;
using Todo_new_app.Models;

namespace Todo_new_app.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TodoController : ControllerBase
    {
        private readonly string filePath = "todos.json";

        private List<Todo> ReadTodosFromFile()
        {
            if (!System.IO.File.Exists(filePath))
                return new List<Todo>();

            var json = System.IO.File.ReadAllText(filePath);
            return JsonSerializer.Deserialize<List<Todo>>(json) ?? new List<Todo>();
        }
        private void SaveTodosToFile(List<Todo> todos)
        {
            var json = JsonSerializer.Serialize(todos, new JsonSerializerOptions
            {
                WriteIndented = true
            });

            System.IO.File.WriteAllText(filePath, json);
        }

        [HttpGet]
        public IActionResult GetTodos()
        {
            var todos = ReadTodosFromFile();
            return Ok(todos);
        }
        [HttpPost]
        public IActionResult AddTodo([FromBody] Todo todo)

        {
            var todos = ReadTodosFromFile();

            todo.Id = todos.Count == 0 ? 1 : todos.Max(t => t.Id) + 1;
            todos.Add(todo);

            SaveTodosToFile(todos);
            return Ok(todo);
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteTodo(int id)
        {
            var todos = ReadTodosFromFile();
            var todo = todos.FirstOrDefault(t => t.Id == id);

            if (todo == null)
                return NotFound();

            todos.Remove(todo);
            SaveTodosToFile(todos);

            return Ok("Deleted");
        }

        [HttpPut("{id}")]
        public IActionResult UpdateTodo(int id, [FromBody] Todo updatedTodo)
        {
            var todos = ReadTodosFromFile();
            var todo = todos.FirstOrDefault(t => t.Id == id);

            if (todo == null)
                return NotFound();

            todo.Title = updatedTodo.Title;
            todo.IsDone = updatedTodo.IsDone;

            SaveTodosToFile(todos);
            return Ok(todo);
        }


    }
}
