import { addTask, getTasks, deleteTask, editTask } from "@/lib/tasks";

export default async function TodoApp() {
  const tasks_list = await getTasks();
  return (
    <section>
      <h1 className="text-2xl text-purple-600">Mes tâches</h1>
      <ul className="list-disc list-inside">
        {tasks_list.map((task) => (
          <li key={task.id}>
            <span className={task.done ? "line-through" : ""}>
              {task.title}
            </span>

            <form action={editTask} className="inline ml-2">
              <input type="hidden" name="id" value={task.id} />
              <input type="checkbox" name="done" defaultChecked={task.done} />
              <input
                type="text"
                name="title"
                defaultValue={task.title}
                required
              />
              <button type="submit">Modifier</button>
            </form>

            <form
              action={deleteTask.bind(null, task.id)}
              className="inline ml-2"
            >
              <button type="submit">Retirer</button>
            </form>
          </li>
        ))}
      </ul>

      <form action={addTask}>
        Tâche: <input name="title" type="text" required />
        <button type="submit">Ajouter</button>
      </form>
    </section>
  );
}
