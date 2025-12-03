import { useReducer } from 'react';
import type { Task } from '../App';

type State = {
    todos: Task[];
    nextId: number;
};

type Action =
    | { type: 'ADD'; text: string }
    | { type: 'TOGGLE'; id: number }
    | { type: 'REMOVE'; id: number };

const initialState: State = { todos: [], nextId: 1 };
function reducer(state: State, action: Action): State {
    switch (action.type) {
        case 'ADD': {
            const newTodo: Task = {
                id: state.nextId,
                text: action.text,
                done: false,
            };
            return {
                todos: [newTodo, ...state.todos],
                nextId: state.nextId + 1,
            };
        }
        case 'TOGGLE': {
            return {
                ...state,
                todos: state.todos.map(t =>
                    t.id === action.id ? { ...t, done: !t.done } : t
                ),
            };
        }
        case 'REMOVE': {
            return {
                ...state,
                todos: state.todos.filter(t => t.id !== action.id),
            };
        }
        default:
            return state;
    }
}

export default function useTodos(initialTodos: Task[] = []) {
    const seedState: State =
        initialTodos.length > 0 ? {
            todos: initialTodos,
            nextId: Math.max(...initialTodos.map(t => t.id)) + 1,
        }
            : initialState;
    const [state, dispatch] = useReducer(reducer, seedState);
    const add = (text: string) => {
        if (!text.trim()) return;
        dispatch({ type: 'ADD', text: text.trim() });
    };
    const toggle = (id: number) => {
        dispatch({ type: 'TOGGLE', id });
    };
    const remove = (id: number) => {
        dispatch({ type: 'REMOVE', id });
    };
    return {
        todos: state.todos, add, toggle, remove
    };
}