import { Suspense } from "react";
import { addTask, getTasks, deleteTask, editTask } from "@/lib/tasks";
import { connection } from "next/server";

async function TasksList() {
  await connection();
  let tasks_list: Awaited<ReturnType<typeof getTasks>>;

  try {
    tasks_list = await getTasks();
  } catch (error) {
    console.error("Failed to fetch tasks:", error);

    return (
      <p className="mt-6 rounded-xl border border-red-400/40 bg-red-400/10 px-6 py-4 text-center text-sm font-medium text-red-300">
        Unable to connect to the database.
      </p>
    );
  }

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
