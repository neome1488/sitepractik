import React from 'react'

const Mainpage = () => {
  return (
    <div className="container">
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <img src="logotip.svg" alt="Logo" />
          </div>
          <nav className="nav">
          <a href="#home">Home</a>
          <a href="#works">Works</a>
          <a href="#about">About</a>
          </nav>
          <button className="header-button">Contact us</button>
        </div>
      </header>
      <section className="wumentext">
        <div className="hero-text">
          <h1 className="text-black">Make your business</h1><br/>
          <h1 className="text-orange">more powerful</h1><br/>
          <h1 className="text-black">with us</h1>
          <p className="text-grey">
            We provide various services to make <br/>
            your business grow and get. Your <br/>
            satisfaction is our first priority.
          </p>
          <button className="getstarted-button">Get started →</button>
        </div>
        <div className="wumen-visual">
          <img src="wumen.svg" alt="wumen" className="wumen" />
        </div>
      </section>
    </div>
  )
}

export default Mainpage