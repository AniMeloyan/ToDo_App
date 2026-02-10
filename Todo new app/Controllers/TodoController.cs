using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Linq;
using Todo_new_app.Models;

namespace Todo_new_app.Controllers
{
    // API կոնտրոլեր todos-ի համար
    [ApiController]
    [Route("api/[controller]")]
    public class TodoController : ControllerBase
    {
        // UtilClass instance՝ todos.json-ի հետ աշխատանքի համար
        private readonly UtilClass _util;

        // Constructor – ստեղծում ենք UtilClass
        public TodoController()
        {
            _util = new UtilClass();
        }

        // ================= GET ALL =================
        // Վերադարձնում է բոլոր todos
        [HttpGet]
        public ActionResult<List<Todo>> GetAll()
        {
            List<Todo> todos = _util.ReadTodos(); // Կարդում todos-ը ֆայլից
            return Ok(todos); // Վերադարձնում 200 OK
        }

        // ================= GET BY ID =================
        // Վերադարձնում է մեկ todo ըստ ID-ի
        [HttpGet("{id}")]
        public ActionResult<Todo> GetById(int id)
        {
            List<Todo> todos = _util.ReadTodos();

            // Ցիկլով փնտրում ենք todo-ի Id-ն
            foreach (Todo t in todos)
            {
                if (t.Id == id)
                {
                    return Ok(t); // Գտնվեց → վերադարձնում ենք 200 OK
                }
            }

            return NotFound(); // Չգտնվեց → վերադարձնում 404
        }

        // ================= POST =================
        // Ստեղծում ենք նոր todo
        [HttpPost]
        public ActionResult<Todo> Create([FromBody] Todo newTodo)
        {
            var todos = _util.ReadTodos();

            // Հաջորդ Id (եթե ցուցակը դատարկ է → 1, այլապես Max+1)
            newTodo.Id = (todos.Count == 0) ? 1 : todos.Max(t => t.Id) + 1;

            todos.Add(newTodo);      // Ավելացնում ենք ցուցակին
            _util.SaveTodos(todos);  // Պահպանում փոփոխությունները ֆայլում

            // Վերադարձնում 201 Created և նոր todo
            return CreatedAtAction(nameof(GetById), new { id = newTodo.Id }, newTodo);
        }

        // ================= PUT =================
        // Թարմացնում ենք գոյություն ունեցող todo
        [HttpPut("{id}")]
        public ActionResult<Todo> Update(int id, [FromBody] Todo updatedTodo)
        {
            List<Todo> todos = _util.ReadTodos();

            // Փնտրում ենք todo-ն ըստ ID-ի (nullable variable)
            // Todo? existingTodo = todos.FirstOrDefault(t => t.Id == id);
            Todo? existingTodo = null;

            foreach (Todo todo in todos)
            {
                if (todo.Id == id)
                {
                    existingTodo = todo;
                    break;
                }
            }


            if (existingTodo == null)
                return NotFound(); // Չկա → 404

            // Թարմացնում ենք դաշտերը
            existingTodo.Title = updatedTodo.Title;
            existingTodo.IsDone = updatedTodo.IsDone;

            _util.SaveTodos(todos); // Պահպանում փոփոխությունները

            return Ok(existingTodo); // Վերադարձնում 200 OK
        }

        // ================= DELETE =================
        // Ջնջում ենք todo-ն ըստ ID-ի
        [HttpDelete("{id}")]
        public ActionResult Delete(int id)
        {
            List<Todo> todos = _util.ReadTodos();

            // Փնտրում ենք ջնջվող todo-ն
            Todo? todo = todos.FirstOrDefault(t => t.Id == id);

            if (todo == null)
                return NotFound(); // Չգտնվեց → 404

            todos.Remove(todo);      // Ջնջում ցուցակից
            _util.SaveTodos(todos);  // Պահպանում փոփոխությունները

            return NoContent();       // Վերադարձնում 204 No Content
        }
    }
}
