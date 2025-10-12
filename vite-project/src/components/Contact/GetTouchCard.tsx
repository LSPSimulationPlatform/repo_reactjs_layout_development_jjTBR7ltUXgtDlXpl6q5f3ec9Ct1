import React from "react";
import {Card ,Typography,Space} from "antd";
import { MailOutlined, EnvironmentOutlined, PhoneFilled } from '@ant-design/icons';
const {Title,Paragraph,Text}=Typography;

const GetTouchCard:React.FC=()=>{
    return(
<>
<Card>
<Title level={4}>Get in Touch</Title>

<Card style={{background:"white", marginBottom:"20px" }}>
<div style={{display:"flex" , gap:"10px"}}> 
     <MailOutlined style={{ color:"blue" , fontSize:"20px"}}/>
     <div style={{display:"flex",flexDirection:"column"}}>
     <Title level={4}>Email</Title>
     <Paragraph style={{color:"gray"}}>infoapp@gmail.com</Paragraph>
     </div>
</div>
</Card>

<Card style={{background:"white",marginBottom:"20px" }}>
<div style={{display:"flex" , gap:"10px"}}> 
     <PhoneFilled style={{ color:"green" , fontSize:"20px"}}/>
     <div style={{display:"flex",flexDirection:"column"}}>
     <Title level={4}>Phone</Title>
     <Paragraph style={{color:"gray"}}>+994 55 555 55 55</Paragraph>
     </div>
</div>
</Card>

<Card style={{background:"white",marginBottom:"20px" }}>
<div style={{display:"flex" , gap:"10px"}}> 
     <EnvironmentOutlined style={{ color:"red" , fontSize:"20px"}}/>
     <div style={{display:"flex",flexDirection:"column"}}>
     <Title level={4}>Address</Title>
     <Paragraph style={{color:"gray"}}>Azerbaijan , Baku</Paragraph>
     </div>
</div>
</Card>
<Title level={2}>About This Page</Title>
<Paragraph>This contact page demonstrates</Paragraph>
<Text>Antd Design Form componenets and validation </Text><br/>
<Text>Form handling with onFinish callback</Text><br/>
<Text>Message notifications using Ant Design's message API</Text><br/>
<Text>Responsive layout with Row and Col components</Text><br/>
<Text>Icon integration from Ant Design</Text>





</Card>



</>
    )
}

export default GetTouchCard;