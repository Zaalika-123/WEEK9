import App from "./App";
import './App.css'
import './Calculator.css'
import React from "react";
import Button from "./Button.js";
import { useState } from "react";
import mypic from "./mypic.png";

function KeyPadComponent(props) {

    const [text1, setText] = useState("");

    const ClickHandle = (e) => {
        const value = e.target.value;

        if (value === "C") {
            setText("");
        }
        else if (value === "=") {
            setText(eval(text1));
        }
        else if (value === "show me") {
            setText("This is me!");
            alert("Showing your picture");
            window.open(mypic, "_blank");  
        }
        else if (value === "square") {
        const num = Number(text1);
         setText(num * num);
        }
        else {
        
            setText(text1 + value);
        }
    };

    return (
        <div className="Calculator">
            <div className="screen-row">
                <input type="text" readOnly value={text1} />
            </div>

            <div>
                <Button label="(" ClickHandle={ClickHandle} />
                <Button label="CE" ClickHandle={ClickHandle} />
                <Button label=")" ClickHandle={ClickHandle} />
                <Button label="C" ClickHandle={ClickHandle} />
            </div>

            <div>
                <Button label="1" ClickHandle={ClickHandle} />
                <Button label="2" ClickHandle={ClickHandle} />
                <Button label="3" ClickHandle={ClickHandle} />
                <Button label="+" ClickHandle={ClickHandle} />
            </div>

            <div>
                <Button label="4" ClickHandle={ClickHandle} />
                <Button label="5" ClickHandle={ClickHandle} />
                <Button label="6" ClickHandle={ClickHandle} />
                <Button label="-" ClickHandle={ClickHandle} />
            </div>

            <div>
                <Button label="7" ClickHandle={ClickHandle} />
                <Button label="8" ClickHandle={ClickHandle} />
                <Button label="9" ClickHandle={ClickHandle} />
                <Button label="*" ClickHandle={ClickHandle} />
            </div>

            <div>
                <Button label="." ClickHandle={ClickHandle} />
                <Button label="0" ClickHandle={ClickHandle} />
                <Button label="=" ClickHandle={ClickHandle} />
                <Button label="/" ClickHandle={ClickHandle} />
            </div>

            {/* Added Show Me Button */}
            <div>
                <Button label="show me" ClickHandle={ClickHandle} />
                <Button label="square" ClickHandle={ClickHandle} />
            </div>
            

        </div>
    );
}

export default KeyPadComponent;
