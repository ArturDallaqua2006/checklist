import "./todo-form.style.css";
import { TextInput } from "../TextInput";
import { SaveButton } from "../SaveButton";

export function TodoForm({onSubmit}) {
  return (
    <form action={onSubmit} className="todo-form">
      <TextInput required placeholder="Digite o item que deseja adicionar" />
      <SaveButton>Salvar Item</SaveButton>
    </form>
  );
}
