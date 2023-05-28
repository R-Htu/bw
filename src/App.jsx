import { useState } from 'react'
import Typewriter from 'typewriter-effect';

import './App.css'
import { Icon } from '@iconify/react';
import logo from "./assets/BW_logo.png"

function App() {
  const [navOpen, setNavOpen] = useState(false)
  

  return (
    <>
      <header className="header">
        <div className="container nav-bar">
            <div className="logo">
                <img src={logo} alt=""/>
                <span>Blue Water</span>
              </div>
               <div className="" id="menu">
                <Icon icon="iconamoon:menu-burger-horizontal-bold" className='burger-icon' onClick={() => setNavOpen(!navOpen)}/>
               </div>
          
                <nav className={navOpen ? "nav active" : "nav"}>
                    <a href="#home" onClick={() => setNavOpen(false)}>Home </a>
                    <a href="#about" onClick={() => setNavOpen(false)}>About</a>
                    <a href="#services" onClick={() => setNavOpen(false)}>Services</a>
                    <a href="#contact" onClick={() => setNavOpen(false)}>Contact</a>
                    
                </nav>
        </div>
       
    </header>
    

    <section className="home" id="home">
        <div className="home-container container">
            <div className="home-text">
                <h2>There are many variations of passages of paragraph  <span className="middle" id="middle"><Typewriter
                  options={{
                    strings: ['first sentence', 'second sentence'],
                    autoStart: true,
                    loop: true,
                    skipAddStyles : true
                  }}
                /></span></h2>
                {/* <span className="middle" id="middle"></span> */}
                <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution</p>
                <div className="home-text-btns">
                    <button>See more
                    <Icon icon="iconamoon:arrow-up-2-bold" rotate={1} className='home-text-icon'/>
                    </button>
                    {/* <i className="fa-solid fa-chevron-right" style="margin-left: 9px;"></i> */}
                    
                    <a href="#">Connect</a>
                </div>
                
            </div>
            <div className="home-img">
                <div className="img-circle">
                    
                </div>
                <img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1120&q=80" alt="" />
            </div>
        </div>
    </section>

    <section className="about" id="about">
        <div className="container">
            <h2 >About</h2>
            <div className="about-container">
                
                <div className="about-img">
                    <div className="img-circle">
                    </div>
                    <img src="https://images.unsplash.com/photo-1502444330042-d1a1ddf9bb5b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1473&q=80" alt=""/>
                </div>

                <div className="about-text">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, delectus. Rem exercitationem quidem doloribus alias. Vel repellendus maiores eius dolores placeat? Quis hic velit neque magni illo, explicabo architecto qui.
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel eligendi accusamus neque. Mollitia, laudantium! Libero explicabo enim quaerat, consequatur molestias error unde reprehenderit omnis eius vero debitis dolor ratione ipsum.
                    </p>
                    <span>Read all <Icon icon="iconamoon:arrow-up-2-bold" rotate={1} className='home-text-icon'/></span>
                    {/* <i className="fa-solid fa-arrow-right" style="margin-left: 9px;"></i> */}
                </div>
            </div>
        </div>
        
    </section>
    
    <section className="services" id="services">
        <div className="container">
        <h2>Services</h2>
        <div className="services-container">

            <div className="services-text">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, delectus. Rem exercitationem quidem doloribus alias. Vel repellendus maiores eius dolores placeat? Quis hic velit neque magni illo, explicabo architecto qui.
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
            </div>
            <div className="services-img">
                <div className="img-circle">
                </div>
                <img src="https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" alt="" />
            </div>
        </div>
        </div>
    </section>
    
    <section className="contact" id="contact">
        <div className="container">
            <h2>Contact</h2>
           <div className="line">
            <div className="box-control">
                <div className="left-side">
                    <form action="">
                        <div className="input">
                            <input type="text" placeholder="Name" />
                        </div>
                       <div className="input">
                        <input type="email" placeholder="Email" />
                       </div>
                        <div className="input">
                            <textarea name="" id="" cols="30" rows="10" placeholder="Write a message"></textarea>
                        </div>
                    </form>
                </div>
                
                <div className="right-side">
                    <div className="group">
                        {/* <i className="fa-solid fa-envelope"></i> */}
                        <Icon icon="ic:baseline-email" className='contact-icon' />
                         <span>email@gmail.com</span>
                    </div>
                    <div className="group">
                        {/* <i className="fa-solid fa-phone"></i> */}
                        <Icon icon="ic:baseline-phone" className='contact-icon'/>
                        <span>098765432</span>
                    </div>
                    <div className="group">
                        {/* <i className="fa-solid fa-location-dot"></i> */}
                        <Icon icon="mdi:location" className='contact-icon'/>
                        <span>Sanchaung,Main Road ,Yangon,Myanmar</span>
                    </div>
                </div>
            </div>
            <div className="bottom">
                {/* <!-- <div></div> -->
                <!-- <div className="button"> --> */}
                    <button type="submit">
                        Submit
                    </button>
                {/* <!-- </div> --> */}
                <div className="icon">
                    {/* <i className="fa-brands fa-facebook"></i> */}
                    <Icon icon="ic:baseline-facebook" className='contact-social-icon'/>
                </div>
            </div>
           </div>
        </div>
    </section>
    <footer className="footer">
        <div className="footer-container container">
            <div className="logo">
                <h3>Blue Water</h3>
            </div>
            <div className="link">
                <h3>links</h3>
                <p>Home</p>
                <p>About</p>
                <p>Services</p>
                <p>Contact</p>
            </div>
            <div className="bt">
                <h3>Contact</h3>
                <div className="group-footer">
                    {/* <i className="fa-solid fa-envelope"></i> */}
                    <Icon icon="ic:baseline-email" className='footer-icon' />
                     <span>email@gmail.com</span>
                </div>
                <div className="group-footer">
                    {/* <i className="fa-solid fa-phone"></i> */}
                    <Icon icon="ic:baseline-phone" className='footer-icon'/>
                    <span>098765432</span>
                </div>
                <div className="group-footer">
                    {/* <i className="fa-solid fa-location-dot"></i> */}
                    <Icon icon="mdi:location" className='footer-icon'/>
                    <span>Sanchaung,Main Road ,Yangon,Myanmar</span>
                </div>
            </div>
            <div className="icon bt">
                <h3>Social</h3>
                {/* <i className="fa-brands fa-facebook"></i> */}
                <Icon icon="ic:baseline-facebook" className='social-icon'/>
            </div>
        </div>
    </footer>
    </>
  )
}

export default App
