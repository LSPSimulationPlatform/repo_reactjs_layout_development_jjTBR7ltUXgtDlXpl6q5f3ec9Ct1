import React , {useState}from "react";
import { Card, Input, Button, Typography, message } from "antd";

const {TextArea}=Input;
const { Title } = Typography;

const SendMessageCard: React.FC = () => {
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
  return (
    <Card>

      <Title level={2}>Send Us a Message</Title>
      

     
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <label>Name</label>
            <Input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
            <label>Email</label>
            <Input placeholder="Email" value={mail} onChange={e => setMail(e.target.value)} />
            <label>Subject</label>
            <Input placeholder="Subject" value={subjects} onChange={e => setSubjects(e.target.value)} />
            <label>Message</label>
            <TextArea rows={4} placeholder="Message" value={text} onChange={e => setText(e.target.value)}/>
            <Button type="primary" onClick={handleSubmit}>
              Send Message
            </Button>
          </div>
    </Card>  
  )
}  

export default SendMessageCard;