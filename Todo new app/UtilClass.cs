using System.Collections.Generic; // List<T>
using System.IO;                  // File
using System.Text.Json;           // JsonSerializer
using Todo_new_app.Models;        // Todo մոդելը

namespace Todo_new_app
{
    public class UtilClass
    {
        private readonly string _filePath = "todos.json"; // ֆայլի անունը որտեղ պահվում են todos

        // Ֆունկցիա, որը կարդում է todos.json ֆայլից
        public List<Todo> ReadTodos()
        {
            // Ստուգում ենք, արդյոք ֆայլը գոյություն ունի
            if (!File.Exists(_filePath))
            {
                // Եթե ֆայլը չկա, վերադարձնում ենք նոր դատարկ ցուցակ
                return new List<Todo>();
            }

            // Կարդում ենք ֆայլը
            string json = File.ReadAllText(_filePath);

            // Փոխակերպում ենք JSON-ը ցուցակի, (թույլ ենք տալիս, որ կարող է null լինել)
            //List<Todo> todos = JsonSerializer.Deserialize<List<Todo>>(json);
            List<Todo>? todos = JsonSerializer.Deserialize<List<Todo>>(json);

            // Վերադարձնում ենք ցուցակը, եթե այն գոյություն ունի,
            // հակառակ դեպքում վերադարձնում ենք դատարկ ցուցակ
            if (todos != null)
            {
                return todos;
            }
            else
            {
                return new List<Todo>();
            }
        }

        // Պահպանում է todos.json-ում
        // Ֆունկցիա, որը պահպանում է ցուցակը todos.json ֆայլում
        public void SaveTodos(List<Todo> todos)
        {
            // 1. Ստեղծում ենք JSON-ի գեղեցիկ ձևաչափի ընտրանքները
            JsonSerializerOptions options = new JsonSerializerOptions();
            options.WriteIndented = true; // գեղեցիկ indentation՝ ֆայլը հեշտ կարդալու համար

            // 2. Փոխակերպում ենք List<Todo> → JSON տող
            string json = JsonSerializer.Serialize(todos, options);

            // 3. Պահպանում ենք JSON տողը ֆայլում
            // File.WriteAllText ավտոմատ կստեղծի ֆայլը, եթե այն գոյություն չունի
            File.WriteAllText(_filePath, json);
        }
    }
}