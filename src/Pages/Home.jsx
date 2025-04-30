import React, { useState } from 'react';
import Hero from '../Components/Hero';
import CardContainer from '../Components/CardContainer';
import { useLoaderData } from 'react-router';
import BestService from '../Components/BestService';

const Home = () => {

    const data = useLoaderData();
    const[cards,setCards] = useState(data);
   const handleSearch =(e , text) => {
    e.preventDefault()
    const searchedCards = data.filter(card=>card?.name?.toLowerCase().includes(text.toLowerCase()))
    setCards(searchedCards);   }

    return (
        <div>
            <Hero handleSearch={handleSearch}></Hero>
            <CardContainer cards={cards}></CardContainer>
            <BestService></BestService>
        </div>
    );
};

export default Home;