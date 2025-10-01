import Header from "./components/Header";
import Entry from "./components/Entry";
import Data from './components/Data';
export default function App(){
	const entryElements =Data.map((entry)=>{
		return(
			<Entry
			key={entry.key}
			{...entry}

			/>
		)
	})
	return(
		<>
		<main  className="container">
        {entryElements}
		</main>
		</>
	)
  
	
}
