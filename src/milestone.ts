interface grabToDoListMilestone {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

async function showToDoListMilestone(): Promise<void> {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  if (!response.ok) {
    console.log("The server returned with a status of ", response.status);
    return;
  }
  const data: grabToDoListMilestone = await response.json();
  console.log(
    "Let's describe this ToDo. The userID is ",
    data.userId,
    "The ID itself is ",
    data.id,
    "The Title of the ToDo is ",
    data.title,
    "and has it been completed? ",
    data.completed
  );
}

showToDoListMilestone();
