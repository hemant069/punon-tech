
import { useState, useEffect } from "react";


export default function App() {

  const [red, setRed] = useState(false);
  const [yellow, setYellow] = useState(false);
  const [green, setGreen] = useState(false);


  useEffect(() => {
    const handlegreenlight = () => {
      setTimeout(() => {
        console.log("Green light");
        setGreen(true)
        setYellow(false);
        setRed(false);


        handleYellowlight();
      }, 3000);
    };

    const handleYellowlight = () => {
      setTimeout(() => {
        console.log(" Yellow Light");
        setYellow(true);
        setRed(false);
        setGreen(false)

        handleRedlight();
      }, 500);
    };



    const handleRedlight = () => {
      setTimeout(() => {
        console.log(" Red Light");
        setRed(true);
        setYellow(false);
        setGreen(false);
        handlegreenlight()
      }, 4000);
    };

    handlegreenlight()



  }, []);

  return (
    <div className="App">
      <h1>Traffic Light</h1>
      <div>
        {
          red ? <div className="red">red</div> : <div>red</div>
        }
        {
          yellow ? <div className="yellow">yellow</div> : <div>yellow</div>
        }
        {
          green ? <div className="green">green</div> : <div>green</div>
        }
      </div>
    </div>
  );
}
