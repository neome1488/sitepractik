import React from 'react'

const Secondpage = () => {
  return (
    // вторая часть
    <div>
        <div className="text2part">
            <strong><p>Our Services</p></strong>
        </div>
        <div className='blackstar2part'>
            <h1><p>The various services we provide to make your <br /> business more powerful</p></h1>
        </div>
        <div className="cards-container">
            <div className="cardtop">
                <div className="cardideate">
                    <img src="ideate.svg" alt="ideate" className="ideate"/>
                </div>
                <p><strong>Ideate</strong></p>
                <p>We provide services with the
                <br/>best designs than our designer 
                <br/>team for your business</p>
                <div className="arroww">
                    <img src="arrow.svg" alt="arrow"  className="arroww"/>
                </div>
            </div>
            <div className="card2">
                <div className="carddesign">
                    <img src="design.svg" alt="design" className="carddesign"/>
                </div>
                <p><strong>Design</strong></p>
                <p>We help you develop creative 
                <br/>ideas so that your business can 
                <br/>grow more rapidly</p>
                <div className="arroww">
                    <img src="arrow.svg" alt="arrow"  className="arroww"/>
                </div>
            </div>    
            <div className="card3">
                <div className="cardwebdev">
                    <img src="webdev.svg" alt="webdev" className="cardwebdev"/>
                </div>
                <p><strong>Web Development</strong></p>
                <p>We help develop company
                <br/>websites to be more
                <br/>professional and attractive</p>
                <div className="arroww">
                    <img src="arrow.svg" alt="arrow"  className="arroww"/>
                </div>
            </div>   
        </div>
        <div className="cards-container">
            <div className="cardtop">
                <div className="cardideate">
                    <img src="appdevelop.svg" alt="appdevelop" className="appdevelop"/>
                </div>
                <p><strong>App Development</strong></p>
                <p>We help develop company
                <br/>mobile apps to be more
                <br/>professional and attractive</p>
                <div className="arroww">
                    <img src="arrow.svg" alt="arrow"  className="arroww"/>
                </div>
            </div>
            <div className="card2">
                <div className="carddesign">
                    <img src="business.svg" alt="business" className="business"/>
                </div>
                <p><strong>Business Growth </strong></p>
                <p>We also provide services by 
                <br/> providing input for your 
                <br/> business growth</p>
                <div className="arroww">
                    <img src="arrow.svg" alt="arrow"  className="arroww"/>
                </div>
            </div>    
            <div className="card3">
                <div className="cardwebdev">
                    <img src="digital.svg" alt="digital" className="digital"/>
                </div>
                <p><strong>Digital marketing</strong></p>
                <p>We also help you market your
                <br/>products through an online
                <br/>marketplace</p>
                <div className="arroww">
                    <img src="arrow.svg" alt="arrow"  className="arroww"/>
                </div>
            </div>   
        </div>
    </div>
  )
}

export default Secondpage