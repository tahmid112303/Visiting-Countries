import React, { use, useState } from 'react';
import Country from './Country';

const Countries = ({userPromise}) => {
    const countryData=use(userPromise)
    const countries=countryData.countries

    const [count,setCount]=useState(0)
    function increaseCount(){
        setCount(count+1)
    }

    function decreaseCount(){
        setCount(count-1)
    }


    return (
        <>
            <div className=' text-center text-4xl font-semibold mb-10'>Number of countries visited: {count}</div>

        <div className='grid grid-cols-3 mx-5 gap-10'>
            {countries.map(country=><Country increaseCount={increaseCount} decreaseCount={decreaseCount} country={country} key={country.ccn3.ccn3}></Country>)}
        </div>
        </>
    
    );
};

export default Countries;