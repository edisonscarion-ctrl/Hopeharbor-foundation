import './Home.css'
import handshake from './handshake.svg'
import rocket from './rocket.svg'
import sun from './sun.svg'


function Home(){
    return(
        <div className="test">
             <div className="homeFirst">
                <div className="intro">
                   <h1>HopeHarbor Foundation, Building Brighter Future Together</h1>
                </div>
                <div className="details">
                    <div className="detailData">
                        <h2>2+</h2>
                        <p>YEARS OF <br /> FOUNDATION</p>
                        </div>
                     <div className="detailData">
                        <h2>4+ </h2>
                        <p>OUTREACH <br />DRIVES</p>
                     </div>
                      <div className="detailData">
                        <h2>10+</h2>
                        <p>COMMUNITY <br />REACHED</p>
                      </div>
                       <div className="detailData">
                        <h2>50+</h2>
                        <p>ACTIVE <br /> VOLUNTEERS</p>
                       </div>
                </div>
             </div>
             <div className="homeSecond">
                 <div className="secondText">
                    <p>WHAT WE DO</p>
                    <h3>Three way we grow lasting change</h3>
                 </div>
                 <div className="secondImage" id='imageA'>
                    <p>OUTREACH</p>
                    <h3>Community support</h3>
                 </div>
                 <div className="secondImage" id='imageB' >
                    <p>EMPOWERMENT</p>
                    <h3>Youth empowerment</h3>
                 </div>
                 <div className="secondImage" id='imageC' >
                    <p>COMPASSION</p>
                    <h3>Love in Action and human care</h3>
                 </div>                                  
             </div>
             <div className="homeThird">
                 <div className="secondText">
                    <p>WHAT GUIDE US</p>
                    <h3>Our vission,mission and values</h3>
                 </div>                
                 <div className="thirdText">
                    <img src={sun} alt="" />
                     <h3>Our vision</h3>
                    <p>A compassionate resillient society where every person is treated with dignity,supported in crisis and empowered to thrive</p>
                 </div>
                  <div className="thirdText">
                     <img src={rocket} alt="" />
                     <h3>Our Mission</h3>
                    <p>We deliver practical community outreach coordinated charity drives and inclusive support starting in Kibaha and Dar es Salaam through hands-on action.</p>
                 </div>
                 <div className="thirdText">
                     <img src={handshake} alt="" />
                     <h3>Our Values</h3>
                    <p>
                        <ol>
                            <li>Love in action</li>
                            <li>Human dignity and respect</li>
                            <li>Transparent volunte</li>
                        </ol>
                         </p>
                 </div>                                               
             </div>  
             <div className="response">
                <h2>OUR RESPONSE TO COMMUNITY NEED</h2>
                <h3>Emphasizing Direct Action and Impact</h3>
                <p>Community needs are real,and Hopeharbor Foundation responds through practical outreach and coordinated support.From organizing charity drives to mobilizing volunteers and tracking contributions transparently,we focus on dignity and tangible relief across Pwani,Dar es salaam and other neighbour region in Tanzania.Join us in turning compassion into action.</p>
             </div>    

        </div>
    )
}
export default Home