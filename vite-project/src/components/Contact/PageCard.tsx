import React from "react";
import {Row,Col,Card} from "antd";
import SendMessageCard from "./SendMessageCard";
import GetTouchCard from "./GetTouchCard";

const PageCard:React.FC=()=>{
    return(
     <Row gutter={[24,24]}>
        <Col xs={24} lg={12}>
        
          <SendMessageCard/>
        </Col>

        <Col xs={24} lg={12}>
          <GetTouchCard/>
        </Col>
     </Row>
    )
}

export default PageCard;