type Todo = {
  id: number;
  text: string;
};

export const TodoList = () => {
  const todos: Todo[] = [
    { id: 1, text: "Tomar café" },
    { id: 2, text: "Ir a academia" },
    { id: 3, text: "Estudar React" },
  ];

  return (
    <>
    <h1>Minhas Tarefas</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </>
  );
};
