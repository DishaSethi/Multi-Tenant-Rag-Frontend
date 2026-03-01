export interface Message{
    role:'user'|'assistant';
    content:string;
}

export interface ChatResponse{
    answer:string;
    session_id:string;
}

