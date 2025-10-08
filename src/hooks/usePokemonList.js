import axios from "axios";
import { useEffect,useState } from "react";

function usePokemonList(){

    const [pokemonListState,setPokemonListState] =useState({
        pokemonList :[],
        isLoading : true ,
        PokedexUrl : "https://pokeapi.co/api/v2/pokemon", 
        nextUrl : '',
        prevUrl : '',
       
    });


    async function downloadpokemons(){
        // setIsLoading(true);
       
                                                       
        //setPrevUrl(response.data.previous);
        //setPokemonListState({...pokemonListState,prevUrl :response.data.previous});

        // iterating over the arrays of pokemons, and using their url , to create an array of promises.. 
        // ..that will download those 20 pokemons
       

        setPokemonListState((state)=>({...state,isLoading :true}));

            const response = await axios.get(pokemonListState.PokedexUrl); // this download the list of 20 pokemons

            const pokemonResults = response.data.results; // we get the array of pokemons from results
            console.log(pokemonResults);
            //console.log("this is response data",response.data,response.data.next);
            console.log("this is response data",response.data.pokemon);

            // setNextUrl(response.data.next);
            setPokemonListState((state)=>({
              ...state,
               nextUrl :response.data.next,
               prevUrl :response.data.previous

            }));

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


    useEffect(()=>{
            downloadpokemons();
        },[pokemonListState.PokedexUrl]);
    
    return ([pokemonListState,setPokemonListState])


}

export default usePokemonList;