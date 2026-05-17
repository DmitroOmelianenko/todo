import { MdClose } from "react-icons/md";
import { deleteTodos } from "../../redux/todos/todosOperations"
import { useDispatch } from "react-redux";
import css from "./Task.module.css";

export const Task = ({ task }) => {
const dispatch = useDispatch()
  
  return (
    <div className={css.wrapper}>
      <input
        type="checkbox"
        className={css.checkbox}
        checked={task.completed}
      />
      <p className={css.text}>{task.text}</p>
      <button className={css.btn} onClick={(i) => dispatch(deleteTodos(task.id))}>
        <MdClose size={24} />
      </button>
    </div>
  );
};
