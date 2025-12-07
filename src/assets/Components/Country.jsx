import React, { useState } from 'react';

const Country = ({country,increaseCount,decreaseCount}) => {
    const [visited,setVisited]=useState(false)
    function handleVisited(){
        setVisited(!visited)
        if(visited){
            decreaseCount()
        }else{
            increaseCount()
        }
    }
    return (
        <div className='border-2 border-green-500 w-[320px] py-3 flex flex-col gap-4 items-center rounded-3xl' style={{background: visited ? "#CCDFEB" : "white"}}>
            <img className='h-[150px] w-[250px]' src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <div className='font-bold'>Name: {country.name.common}</div>
            <div className='font-bold'>Area: {country.area.area}</div>
            <div className='font-bold'>Population: {country.population.population}</div>
            <div className='font-bold'>Continent: {country.continents.continents}</div>

            <button onClick={handleVisited} className="btn btn-xl rounded-2xl bg-[#E8B4A9]">{visited ? "Visited" : "Not Visited"}</button>
        </div>
    );
};

export default Country;