import React from 'react';
import Hero from '../Components/Hero';
import CardContainer from '../Components/CardContainer';
import { useLoaderData } from 'react-router';

const Home = () => {

    const data = useLoaderData();
    console.log(data);

    return (
        <div>
            <Hero></Hero>
            <CardContainer cards={data}></CardContainer>
        </div>
    );
};

export default Home;