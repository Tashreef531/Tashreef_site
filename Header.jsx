
import reactLogo from  "./react-logo.png";

export default function Header(){
    return(
        <header className="Heed_header">
            <img class="HedReac" src={reactLogo} alt="React Logo"  />
            <span><h1 >My first Travel General</h1></span>
              <ul className="Header_2nd">
              
                 <li className="term_li" > Importance of Education!</li>
                 <li className="term_li"> Importance of Technical!Skill!</li>
                 <li className="term_li"> Importance of languages!</li>
                 <li className="term_li"> Importance of culture exhchange!</li>
              </ul>
        </header>
    )
}

