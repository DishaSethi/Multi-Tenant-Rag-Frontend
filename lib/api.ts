const BASE_URL = "http://127.0.0.1:8000/api";

export const chatApi={
    async sendMessage(question:string, tenantId:string, userId:string,sessionId:string){
        const formData=new FormData();
        formData.append("tenant_id",tenantId);
        formData.append("question",question);
        formData.append("user_id",userId);
        formData.append("session_id",sessionId);

        const res=await fetch(`${BASE_URL}/chat`,{
            method:"POST",
            body:formData,
        });
        return res.json();
    },


    async ingestPdf(file:File,tenant_id:string,userId:string){
        const formData=new FormData();
        formData.append("file",file);
        formData.append("tenant_id",tenant_id);
        formData.append("user_id",userId);
        formData.append("source_type","pdf");
        
        const res=await fetch(`${BASE_URL}/ingest`,{
            method:"POST",
            body:formData,
        });
        return res.json();



    }
};