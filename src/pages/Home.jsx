import React from 'react'

function Home({title, paragraph}) {
  return (
    <section id='sec1'>
      <div id='home_div'>
        {/* <h1>TOO GOOD</h1> */}
        <h1>{title}</h1>
        <p>{paragraph}</p>
    </div>
    </section>
  )
}

export default Home