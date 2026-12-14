import { Suspense } from "react";
import { addTask, getTasks, deleteTask, editTask } from "@/lib/tasks";

async function TasksList() {
  const tasks_list = await getTasks();

  return (
    <>
      <ul className="list-disc list-inside">
        {tasks_list.map((task) => (
          <li key={task.id}>
            <span className={task.done ? "line-through" : ""}>
              {task.title}
            </span>
            <form
              action={deleteTask.bind(null, task.id)}
              className="inline ml-2"
            >
              <button type="submit">Retirer</button>
            </form>
          </li>
        ))}
      </ul>

      <ul className="list-disc list-inside mt-4">
        {tasks_list.map((task) => (
          <li key={task.id}>
            <form
              key={`${task.id}-${task.title}-${task.done}`}
              action={editTask}
              className="inline ml-2"
            >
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
          </li>
        ))}
      </ul>
    </>
  );
}

export default function TodoApp() {
  return (
    <section>
      <h1 className="text-2xl text-purple-600">Mes tâches</h1>

      <form action={addTask} className="my-4">
        Tâche : <input name="title" type="text" required />
        <button type="submit">Ajouter</button>
      </form>

      <Suspense fallback={<p>Chargement des tâches...</p>}>
        <TasksList />
      </Suspense>
    </section>
  );
}
