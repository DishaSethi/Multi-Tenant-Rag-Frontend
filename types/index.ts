export interface Message{
    role:'user'|'assistant';
    content:string;
}

export interface IngestResponse{
    message:string;
    tenant_id:string;
}