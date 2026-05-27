// import logo from './logo.svg';
import { useParams } from 'react-router-dom';
import './App.css';
// import { Header } from './header';
// import mylogo  from "./img/download.jpg"
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   Button
// } from 'react-bootstrap';

// import { data } from './data';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
// import { faInstagram } from '@fortawesome/free-brands-svg-icons/faInstagram';
import { useState } from 'react';

import axios from "axios";   //React app → API/server se data lene ya bhejne ke liye Axios use hota hai.

import {lc,uc,nc,sc} from './data/passchar'
// import btn from './button.module.css'

function App() {


  //...........................................weather forcasting..................................//
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {

    try
    {
    const apiKey = "0565b870128b4464a05122513262705";

    const url =
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    const response = await axios.get(url);

    setWeather(response.data);
    }
    catch(error)
    {
      alert('ENTER VALID CITY OR OTHER DETAILS..?');
    }
  };

  //..........................................................................................................//

  
  //.........................................password generator.................................................//

    // let[uppercase,setuppercase]= useState(false);
    // let[lowercase,setlowercase]= useState(false);
    // let[number,setnumber]= useState(false);
    // let[special,setspecial]= useState(false);
    // let[passwordlen,setpasswordlen]= useState(10);
    // let[fipass,setfipass]= useState('');

    // let createpassword=()=>// main function..?
    // {
    //     let charset='';
    //     let finalpass='';
    //     if(uppercase || lowercase || number || special)// je pan box tik thay ee pramane data charset ma nakhashe..?
    //     {
    //         if(uppercase) charset+= uc;
    //         if(lowercase) charset+= lc;
    //         if(number) charset+= nc;       // aa charey aapde nakhela passchar file mathi data layne charset ma add karshe..?
    //         if(special) charset+= sc;
    //         for(let i=0;i<passwordlen;i++)// user jetli length nakhse ee pramane loop chalse..?
    //         {
    //           finalpass+=charset.charAt(Math.floor(Math.random()*charset.length));// random integer value lavva mate..?
    //         }
    //         setfipass(finalpass)//final password ne update karavava mate setfipass namnu state use karu chhe..?
    //     }
    //     else{
    //       alert('enter one checkbox')
    //     }
    // }

    // let copypass=()=>
    // {
    //   navigator.clipboard.writeText(fipass);// browser no clipboard api chhe jeni madad thi text copy thase,..?
    // }


    //........................................................................................................//


    //.................................................other code............................................//
  // let head = {
  //   email: "dar@gmail.com",
  //   phone: 6355022922
  // };

  // let[pshow,pstatus]= useState(false);
  //  let[ishow,istatus]= useState(false);

  return (


    //.......................................weather forcasting.....................................//
    <div className="app">

      <div className="glass">

        <h1>Weather Forecast</h1>

        <div className="searchBox">

          <input
            type="text"
            placeholder="Enter city and state"
            value={city}  // always get a new value..?
            onChange={(e) => setCity(e.target.value)} // fetch new one value.. and change city's value?
          />

          <button onClick={getWeather}>
            Search
          </button>

        </div>

        {weather && (      //like a if_else part is weather has data than it shows using &&..?

          <div className="weatherCard">

            <h2>
              {weather.location.name},
              {weather.location.region}
            </h2>

            <img
              src={weather.current.condition.icon}
              alt=""
            />

            <h1>
              {weather.current.temp_c}°C
            </h1>

            <p>
              {weather.current.condition.text}
            </p>

            <div className="details">

              <span>
                Humidity:
                {weather.current.humidity}%
              </span>

              <span>
                Wind:
                {weather.current.wind_kph} km/h
              </span>

            </div>

          </div>

        )}

      </div>

    </div>

//..............................................................................................................//

    //...........................................password generator.............................................//
  //  <>
  //     <div className='passwordbox'>
  //       <div className='dabba'>

  //         <h1>Password Generator</h1>

  //         <div className='passwordboxin'>
  //           <input type='text' value={fipass}/> <button onClick={copypass}>COPY</button>
  //         </div>

  //         <div className='passlength'>
  //           <label>password length</label>
  //           <input type='number'  max={20} min={10} value={passwordlen} onChange={(e)=>setpasswordlen(e.target.value)}/>
  //         </div>

  //         <div className='passlength'>
  //            <label>uppercase</label>
  //            <input type='checkbox' checked={uppercase} onChange={()=>setuppercase(!uppercase)}/>
  //         </div>

  //         <div className='passlength'>
  //            <label>lowercase</label>
  //            <input type='checkbox' checked={lowercase} onChange={()=>setlowercase(!lowercase)}/>
  //         </div>

  //           <div className='passlength'>
  //            <label>include number</label>
  //            <input type='checkbox' checked={number} onChange={()=>setnumber(!number)}/>
  //         </div>

  //         <div className='passlength'>
  //            <label>special characters</label>
  //            <input type='checkbox' checked={special} onChange={()=>setspecial(!special)}/>
             
  //         </div>
  //         <button className='my' onClick={createpassword}>GENERETE</button>  
  //       </div>
  //     </div>

  //  </>

   //....................................................................................................//



   //............................................other code..............................................//

      //  {/* <button className={btn.btn1} onClick={()=>istatus(!ishow)}> // its hide or shoew container bar using btn...!
      //   {
      //       (ishow)
      //       ?
      //       <span>X</span>
      //       :
      //       <span>SHOW</span>
      //   }
      // </button>
      // <div className={`${btn.div} ${ ishow ? btn.active : ''}`}>
      //   <ul>
      //     <li>Home</li>
      //     <li>Contact As</li>
      //     <li>About As</li>
      //     <li>Products</li>
      //     <li>Others</li>
      //   </ul>
      // </div> */}

      //   {/* <input type={pshow? "text" : "password"}/>  //its random password generator... and other activities..!
      //   <button className={btn.btn} onClick={()=>pstatus(!pshow)}>
      //     {
      //       (pshow)
      //       ?
      //       <span>hide</span>
      //       :
      //       <span>show</span>
      //     }
      //   </button>
      //   <Header head={head}>
      //     hello motoooo
      //   </Header>

      //   <Container>
      //     <Row>

      //       {
      //         data.map((v, i) => {
      //           return (
      //             <BOX key={i} value={v} />
      //           );
      //         })
      //       }

      //     </Row>
      //   </Container>
      //     <img style={{width:1000}} src={mylogo}/>
      //     <img style={{width:1000}} src={mylogo}/>
      //           <FontAwesomeIcon style={{color:"red"}} icon={faInstagram}/> */}

  );
}

 export default App;

// function BOX({ value }) {

//   return (
//     <Col lg={3} className="mb-4">

//       <Card style={{ width: '18rem' }}>

//         <Card.Img
//           variant="top"
//           src="https://via.placeholder.com/300x200"
//         />

//         <Card.Body>

//           <Card.Title>
//             {value.title}
//           </Card.Title>

//           <Card.Text>
//             Some quick example text to build on the
//             card title and make up the bulk of the
//             card's content.
//           </Card.Text>

//           <Button variant="primary">
//             Go somewhere
//           </Button>

//         </Card.Body>

//       </Card>

//     </Col>
//   );
// }