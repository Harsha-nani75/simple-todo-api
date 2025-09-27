class Todo {
    id: number;
    title: string;
    description: string;
    completed: boolean;

    constructor(id: number, title: string, description: string, completed: boolean = false) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.completed = completed;
    }

    validate(): boolean {
        if (!this.title || this.title.trim() === '') {
            throw new Error('Title is required');
        }
        return true;
    }
}

export default Todo;