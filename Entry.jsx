
import React from "react";
import mountFuji from "./Mount-Fuji.png";
import marker from './marker.png';
import ktwo from "./ktwo.png";
import operahous from "./operahous.png";

export default function Entry(props) {
  return (
    <article className="Jeneral-Entry">

  
  {/* K2 Entry — placed *after* Fuji */}
  <div className="entry-wrapper">
    <div className="main-image-container">
      <img className="main-image"
       src={props.img.src} 
       alt={props.img.alt} />
    </div>
    <div className="colsm-5">
      <div>
        <img className="markers" src={marker} alt="mark" />
        <span >{props.country}</span>
        <a className="redf" href={props.googlemapslink} target="_blank">     View On Google
        </a>
      </div>
      <h2>{props.title}</h2>
      <p>{props.dates}</p>
      <p>{props.text}</p>
    </div>
  </div>
  < hr/>
  {/* sedny operahouse Entry — placed *after* Fuji */}
  <div className="entry-wrapper">
    <div className="main-image-container">
      <img className="main-image" src={operahous} alt="operahous" />
    </div>
    <div className="colsm-5">
      <div>
        <img className="markers" src={marker} alt="mark" />
        <span>Seydny Austrailia</span>
        <a className="redf" href="https://www.google.com/maps/search/Visit%20Sydney%20Opera%20House,%20Sydney,%20Australia">
          View On Google
        </a>
      </div>
      <h2>Seydny OPera House</h2>
      <p>Dates: 12 Jan, 2021 - 24 Jan, 2021</p>
      <p>The Sydney Opera House is a pioneering, sculptural architectural marvel 
          designed by Jørn Utzon, celebrated for its groundbreaking design and engineering, 
          but also known for its significant cost overruns and construction challenges. 
          It represents modern Australian architectural innovation, inspired by the natural 
          world and Mayan temples, and has become a globally recognized icon and a 
          UNESCO World Heritage site. The building hosts diverse artistic and cultural events, 
          serving as a hub for creativity and a symbol of cultural expression and community,
          despite early political and technical struggles
            </p>
    </div>
  </div>

</article>

  );
}
 

