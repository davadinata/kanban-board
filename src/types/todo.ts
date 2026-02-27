export type StatusType = "pending" | "ongoing" | "done";

export interface Todo {
    id: string;
    title: string;
    desc?: string;
    status: StatusType;
    deadline?: string;

}

export interface TodoCreate {
    title: string;
    desc?: string;
    status: StatusType;
    deadline?: string;

}

export interface TodoUpdate {
    title?: string;
    desc?: string;
    status?: StatusType;
    deadline?: string;
}