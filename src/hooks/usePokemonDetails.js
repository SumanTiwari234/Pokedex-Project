import axios from "axios";
import { useState,useEffect } from "react";
import usePokemonList from "./usePokemonList";


function usePokemonDetails(id){

    const [pokemon,setPokemon] = useState({});
        
    
    
    async function downloadPokemon(){
           
        const response =await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`); // extract the information of specific pokemon based on their id.
        console.log(response.data);
         
        const pokemonOfSameType = await axios.get(`https://pokeapi.co/api/v2/type/${ response.data.types ? response.data.types[0].type.name : "Types are not available"}`);
        console.log("similar",pokemonOfSameType);
        setPokemon({
            name :response.data.name ,
            image :response.data.sprites.other.dream_world.front_default,
            weight :response.data.weight,
            height :response.data.height,
            types:response.data.types.map((t)=> t.type.name),
            similarPokemons : pokemonOfSameType.data.pokemon.slice(0,5)
        });
        
        setPokemonListState({...pokemonListState,type: response.data.types ? response.data.types[0].type.name : "Types are not available" })   
    }

    const [pokemonListState,setPokemonListState] = usePokemonList();

    useEffect(()=>{   
        downloadPokemon();
        console.log("list is",pokemon.types)
    
    },[]);

    return [pokemon ];
 
}

export default usePokemonDetails;