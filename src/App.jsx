
import { Suspense } from 'react'
import './App.css'
import Countries from './assets/Components/Countries'

function App() {
  const userPromise=fetch("https://openapi.programming-hero.com/api/all")
  .then(res=>res.json())

  return (
    <>

      <h1 className='text-6xl text-center mt-5 font-bold mb-10'>Countries in the World</h1>
      <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
      <Countries userPromise={userPromise}></Countries>
      </Suspense>

    </>
  )
}

export default App
