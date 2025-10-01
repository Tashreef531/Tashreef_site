import { createRoot } from "react-dom/client";
import reactLogo from "reactlog.png";
const root=createRoot(document.getElementById(root))

export default function Header(){
    return(
        <header>
            <img src={reactLogo} alt="React Logo" width="40px" />
        </header>
    )
}

export default function Maincont(){
   return(
    <main>
           <h1>Reason i am excited about React</h1>
           <p> Learning react is my passion i want to be professional in my life!</p>
           <ol>
               <li>ReactJS</li>
               <li>NodejS</li>
               <li>Complete Solution</li>
           </ol>
    </main>
   )
}
export default function Footer(){
    <footer>
            <small>
                   <p> © 2024 Ziroll development. All rights reserved. </p>
            </small>
    </footer>
 }

 function Page(){
    return(
        <>
        <Header/>
       <Maincont/>
        <Footer/>
        </>
    )
 }

 root.render(
    <Page/>
 )