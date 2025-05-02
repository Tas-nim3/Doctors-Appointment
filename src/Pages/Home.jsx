import React, { useEffect, useState } from 'react';
import Hero from '../Components/Hero';
import CardContainer from '../Components/CardContainer';
import { useLoaderData } from 'react-router';
import BestService from '../Components/BestService';
import { ScaleLoader } from 'react-spinners';
const Home = () => {

    const data = useLoaderData();

    const[cards,setCards] = useState([]);
    const[loading ,setLoading]=useState(true);

    useEffect(()=>{
        setCards(data);
        setLoading(false)
    },[data]);

   const handleSearch =(e , text) => {
    e.preventDefault()
    const searchedCards = data.filter(card=>card?.name?.toLowerCase().includes(text.toLowerCase()))
    setCards(searchedCards);   }

        if (loading){
            return(
                <div className='flex justify-center items-center h-screen'>
                    <ScaleLoader color="black" />  
                </div>
            );
        }
    return (
        <div>
            <Hero handleSearch={handleSearch}></Hero>
            <CardContainer cards={cards}></CardContainer>
            <BestService></BestService>
        </div>
    );
};

export default Home;