import  { useState } from "react";
import { message } from "antd";

 const useContact=()=>{

   const [name,setName]=useState(""); 
   const [mail,setMail]=useState(""); 
   const [subjects,setSubjects]=useState(""); 
   const [text,setText]=useState(""); 


 const handleSubmit=()=>{
 if(!name||!mail||!subjects||!text)
    {message.error("Zehmet olmasa saheleri qeyd edin!");return;}
 
 console.log({name,mail,subjects,text});
 message.success("Ugurla qeyd edildi")

}  

return {name,setName,
     mail,setMail,
     subjects,setSubjects,
     text,setText,
     handleSubmit   
    }
}
export default useContact;