import "./todo-form.style.css";
import { TextInput } from "../TextInput";
import { SaveButton } from "../SaveButton";

export function TodoForm({ onSubmit, defaultValue}) {
  return (
    <form action={onSubmit} className="todo-form">
      <TextInput
        name="description"
        required
        placeholder="Digite o item que deseja adicionar"
        defaultValue={defaultValue}
      />
      <SaveButton>Salvar Item</SaveButton>
    </form>
  );
}
