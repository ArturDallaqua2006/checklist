import { ChecklistsWrapper } from "./components/ChecklistsWrapper";
import { Container } from "./components/Container";
import { FabButton } from "./components/FabButton";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Heading } from "./components/Heading";
import { IconPlus, IconSchool } from "./components/icons";
import { SubHeading } from "./components/SubHeading";
import { ToDoItem } from "./components/ToDoItem";
import { ToDoList } from "./components/ToDoList";
import { Dialog } from "./components/Dialog";
import { use } from "react";
import { TextInput } from "./components/TextInput";
import { SaveButton } from "./components/SaveButton";
import { TodoForm } from "./components/TodoForm";
import { TodoGroup } from "./components/TodoGroup";
import { EmptyState } from "./components/EmptyState";
import TodoContext from "./components/todoProvider/todoContext";

function App() {
  const {
    todos,
    addTodo,
    showDialog,
    openFormTodoDialog,
    closeFormTodoDialog,
    selectedTodo,
    editTodo
  } = use(TodoContext);
  const contexto = use(TodoContext);
  console.log("O contexto veio assim:", contexto);
  console.log("Conteúdo do selectedTodo:", selectedTodo);

  const handleFormSubmit = (formData) => {
    if (selectedTodo) {
      editTodo(formData);
    } else {
      addTodo(formData);
      closeFormTodoDialog();
    }
  };

  return (
    <main>
      <Container>
        <Header>
          <Heading>
            <IconSchool /> Plano de Estudos
          </Heading>
        </Header>
        <ChecklistsWrapper>
          <TodoGroup
            heading="Para Estudar"
            items={todos.filter((t) => !t.completed)}
          ></TodoGroup>
          {todos.length == 0 && <EmptyState/>}
          <TodoGroup
            heading="Concluido"
            items={todos.filter((t) => t.completed)}
          ></TodoGroup>
          {/* <SubHeading>Para estudar</SubHeading>
          <ToDoList>
            {console.log("Seus todos atuais:", todos)}

              .map(function (t) {
                return (
                  <ToDoItem
                    key={t.id}
                    item={t}
                    onToggleCompleted={toggleTodoCompleted}
                    onDeleteTodo={deleteTodo}
                  />
                );
              })}
          </ToDoList>
          <SubHeading>Concluído</SubHeading>
          <ToDoList>
            {todos
              .filter((t) => t.completed)
              .map(function (t) {
                return <ToDoItem 
                    key={t.id}
                    item={t}
                    onToggleCompleted={toggleTodoCompleted}
                    onDeleteTodo={deleteTodo}/>;
              })}
          </ToDoList> */}
          <Footer>
            <Dialog isOpen={showDialog} onClose={closeFormTodoDialog}>
              <TodoForm
                onSubmit={handleFormSubmit}
                defaultValue={selectedTodo?.description}
              ></TodoForm>
            </Dialog>
            <FabButton onClick={() => openFormTodoDialog()}>
              <IconPlus />
            </FabButton>
          </Footer>
        </ChecklistsWrapper>
      </Container>
    </main>
  );
}

export default App;
