import React from 'react'
import Hero from '../../components/Hero/Hero'
import API from '../../components/API_Section/API'
import HowItWork from '../../components/HowItWork/HowItWork'
import Featured from '../../components/Featured/Featured'

const Home = () => {
  return (
    <div>
      <Hero/>
      <API/>
      <HowItWork/>
      <Featured/>
    </div>
  )
}

export default Home
