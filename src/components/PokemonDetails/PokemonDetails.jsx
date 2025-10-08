/*import { useEffect, useState } from "react";*/
import { useParams } from "react-router-dom";
/*import axios from "axios";*/
import './PokemonDetails.css';
/*import usePokemonList from "../../hooks/usePokemonList";*/
import usePokemonDetails from "../../hooks/usePokemonDetails";

function PokemonDetails(){
    const {id} = useParams();  // extract pokemon id from urls 
    console.log(id);

    /*
    const [pokemon,setPokemon] = useState({});
    
    let pokemonListHookResponse = [];

    async function downloadPokemon(){
       
      const response =await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`); // extract the information of specific pokemon based on their id.
      console.log(response.data);

      setPokemon({
        name :response.data.name ,
        image :response.data.sprites.other.dream_world.front_default,
        weight :response.data.weight,
        height :response.data.height,
        types:response.data.types.map((t)=> t.type.name)
      });
      return response;
       
    } 
    

    pokemonListHookResponse= usePokemonList(`https://pokeapi.co/api/v2/type/${pokemon.types ? pokemon.types[0] : "Types are not available" }` , true)
        
    useEffect(()=>{   
        downloadPokemon();
        console.log("list is",pokemonListHookResponse.pokemonListState)

    },[]);

    */
    const [pokemon]= usePokemonDetails(id);
    return (
        <div className="pokemon-details-wrapper"> 
          <img className="pokemon-details-image" src={pokemon.image}/>
          <div className="pokemon-details-name">Name : <span>{pokemon.name}</span></div>
          
          <div className="pokemon-details-name">Height : {pokemon.height}</div>
          <div className="pokemon-details-name">Weight : {pokemon.weight}</div>
          <div className="pokemon-details-types">
            {pokemon.types && pokemon.types.map((t)=> <div key={t}>{t}</div>)}
          </div>

          {

            pokemon.types && pokemon.similarPokemons && 
            
            <div>
              
              more {pokemon.types[0]} type pokemons

              <ul>
                {pokemon.similarPokemons.map((p)=> <li key ={p.pokemon.id}>{p.pokemon.name}</li>)}

              </ul>
              
            </div>


          }
        </div>

    )
}

export default PokemonDetails;