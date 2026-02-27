import type { Todo, TodoCreate, TodoUpdate} from "../types/todo";

const API_URL = "http://localhost:8000/api/v1/todo/";

export const getTodos = async (): Promise<Todo[]> => {
    const response =await fetch(API_URL);
    if (!response.ok) {
        throw new Error("Failed to fetch todos");
    }

    return response.json();
}

export const createTodo = async (data: TodoCreate): Promise<Todo> => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers:{"Content-Type": "application/json"},
        body: JSON.stringify(data),
    });
    
    return response.json();
}

export const updateTodo = async (id: string, data: TodoUpdate): Promise<Todo> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers:{"Content-Type": "application/json"},
        body: JSON.stringify(data),
    })

    return response.json();
}

export const deleteTodo = async (id: string): Promise<void> => {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });
}