import React from 'react';
import Hero from '../Components/Hero';
import CardContainer from '../Components/CardContainer';
import { useLoaderData } from 'react-router';
import BestService from '../Components/BestService';

const Home = () => {

    const data = useLoaderData();
    console.log(data);

    return (
        <div>
            <Hero></Hero>
            <CardContainer cards={data}></CardContainer>
            <BestService></BestService>
        </div>
    );
};

export default Home;