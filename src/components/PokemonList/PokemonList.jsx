
/*import { useEffect, useState } from "react";
import axios from "axios";
*/
import './PokemonList.css';
import Pokemon from "../Pokemon/Pokemon";
import usePokemonList from "../../hooks/usePokemonList";

function PokemonList(){

   // const [pokemonList,setPokemonList] = useState([]);
   // const [isLoading ,setIsLoading] = useState(true);
   // const [PokedexUrl ,setPokedexUrl] = useState("https://pokeapi.co/api/v2/pokemon");
    //const [nextUrl ,setNextUrl] = useState('');
    //const [prevUrl ,setPrevUrl] = useState('');

  /*
    const [pokemonListState,setPokemonListState] =useState({
        pokemonList :[],
        isLoading : true ,
        PokedexUrl : "https://pokeapi.co/api/v2/pokemon" ,
        nextUrl : '',
        prevUrl : ''
    })
    
    async function downloadpokemons(){                                                            
        // setIsLoading(true);
        setPokemonListState((state)=>({...state,isLoading :true}));

        const response = await axios.get(pokemonListState.PokedexUrl); // this download the list of 20 pokemons

        const pokemonResults = response.data.results; // we get the array of pokemons from results
        console.log(pokemonResults);
        console.log("this is response data",response.data,response.data.next);

       // setNextUrl(response.data.next);
        setPokemonListState((state)=>({
           ...state,
           nextUrl :response.data.next,
           prevUrl :response.data.previous

        }));

        //setPrevUrl(response.data.previous);
        //setPokemonListState({...pokemonListState,prevUrl :response.data.previous});

        // iterating over the arrays of pokemons, and using their url , to create an array of promises.. 
        // ..that will download those 20 pokemons
        const pokemonResultsPromise = pokemonResults.map((pokemon) => axios.get(pokemon.url));
        console.log(pokemonResultsPromise);

        // passing that promise array to axios.all()
        const pokemonData = await axios.all(pokemonResultsPromise); // array of 20 pokemon detailed data
        console.log(pokemonData);

        //now iterate on the data of each pokemon , and extract id, name, image and types
        const pokeListResults = pokemonData.map((pokeData) => {
            const pokemon = pokeData.data;
            return {
                id : pokemon.id ,
                name : pokemon.name ,
                image : pokemon.sprites.other.dream_world.front_default,
                types : pokemon.types
            }
        });
        console.log(pokeListResults);
        //setPokemonList(pokeListResults);
        setPokemonListState((state)=>({
           ...state,
           pokemonList: pokeListResults,
           isLoading :false

        }));

        //setIsLoading(false);
        //setPokemonListState({...pokemonListState,isLoading :false});

    }
  */
    /*  useEffect(()=>{
        downloadpokemons();
       },[PokedexUrl]);
    */
    /*
    useEffect(()=>{
        downloadpokemons();
    },[pokemonListState.PokedexUrl]);

    */

    const [pokemonListState,setPokemonListState] = usePokemonList("https://pokeapi.co/api/v2/pokemon",false);

    return (
        <div className="pokemon-list-wrapper">
       
            {/*<div className="pokemon-wrapper">
                { (isLoading) ? 'Loading.....' : 
                  pokemonList.map((p)=> <Pokemon name={p.name} image={p.image} key ={p.id} id={p.id}/>)
                }

            </div>*/ }

            <div className="pokemon-wrapper">
                { (pokemonListState.isLoading) ? 'Loading.....' : 
                  pokemonListState.pokemonList.map((p)=> <Pokemon name={p.name} image={p.image} key ={p.id} id={p.id}/>)
                }

            </div>

            {/**
             * <div className="controls">
                <button disabled={prevUrl == null } onClick={() => setPokedexUrl(prevUrl)}>Previous</button>
                <button disabled={nextUrl == null} onClick={() => setPokedexUrl(nextUrl)}>Next</button>
               </div>
            */}

            <div className="controls">
                <button disabled={pokemonListState.prevUrl == null } onClick={() => {
                    const urlToSet = pokemonListState.prevUrl;
                    setPokemonListState({...pokemonListState,PokedexUrl :urlToSet})
                }}>Previous</button>
            
                <button disabled={pokemonListState.nextUrl == null} onClick={() => {
                    const urlToSet = pokemonListState.nextUrl;
                    setPokemonListState({...pokemonListState,PokedexUrl :urlToSet})
                    
                }}>Next</button>
            </div>
        
        </div>
    
    )
}
export default PokemonList;