import * as z from "zod/v4";

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}
export interface TaskState {
    todos: Todo[];
    length: number;
    completed: number;
    pending: number;
}

export type TaskAction =
    { type: 'ADD_TODO', payload: string } |
    { type: 'TOGGLE_TODO', payload: number } |
    { type: 'DELETE_TODO', payload: number };

const calculateCompleted = (todos: Todo[]): number => {
    return todos.filter((todo) => todo.completed).length;
}

// export const TASK_INITIAL_STATE: TaskState = {
//     // todos: [],
//     // completed: 0,
//     // length: 0,
//     // pending: 0,
// }

const TaskSchema = z.object({
    id: z.number(),
    text: z.string(),
    completed: z.boolean(),
});

const TaskStateSchema = z.object({
    todos: z.array(TaskSchema),
    length: z.number(),
    completed: z.number(),
    pending: z.number(),
});

export const TASK_INITIAL_STATE = (): TaskState => {
    const stateFromLocalState = localStorage.getItem("state");
    const INITIAL_STATE: TaskState = stateFromLocalState
        ? JSON.parse(stateFromLocalState)
        : TASK_INITIAL_STATE;
    const result = TaskStateSchema.safeParse(INITIAL_STATE)
    if(result.error) {
        return INITIAL_STATE;
    }
    return result.data;
}

export const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
    switch (action.type) {
        case 'ADD_TODO': {
            const newTodo: Todo = {
                id: Date.now(),
                text: action.payload,
                completed: false
            }
            const newTodos = [newTodo, ...state.todos];
            return {
                ...state,
                todos: newTodos,
                length: newTodos.length,
                pending: state.pending + 1,
            };
        }
        case 'TOGGLE_TODO': {
            const updatedTodos = state.todos.map(todo => {
                if (todo.id === action.payload) {
                    return {
                        ...todo,
                        completed: !todo.completed
                    }
                }
                return todo;
            })
            const countCompleted = calculateCompleted(updatedTodos);
            return {
                ...state,
                todos: updatedTodos,
                completed: countCompleted,
                pending: state.length - countCompleted
            }
        }
        case 'DELETE_TODO': {
            const newTodos = state.todos.filter(todo => todo.id !== action.payload)
            const completed = calculateCompleted(newTodos)
            return {
                ...state,
                todos: newTodos,
                completed,
                pending: newTodos.length - completed,
                length: newTodos.length,
            }
        }
        default:
            return state

    }
}