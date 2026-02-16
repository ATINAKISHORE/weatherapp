import React, { useState } from "react";

const App = () => {
  const [city, setCity] = useState("");
  const [result, setResult] = useState("");
  const handler = (e) => {
    setCity(e.target.value);
  };
  const submitHandler = (e) => {
    e.preventDefault();
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=b0e219b5a0102adda01ed86d96dc7e3d`
    )
      .then((response) => response.json())
      .then((data) => {
        const kelvin = data.main.temp;
        const celcius = kelvin - 272.15;
        setResult(
          "Temperature at " + city + "\n" + Math.round(celcius) + " degrees"
        );
        setCity("");
      })
      .catch((err) => console.log(err));
  };
  return (
    <div>
      <center>
        <div className="card">
          <div className="card-body">
            <h4 className="card-title">Weather App</h4>
            <form onSubmit={submitHandler}>
              <input
                type="text"
                name="city"
                value={city}
                onChange={handler}
              ></input>
              <br />
              <br />
              <input type="submit" value="Get Temperature"></input>
            </form>
            <h1>{result}</h1>
          </div>
        </div>
      </center>
    </div>
  );
};

export default App;
