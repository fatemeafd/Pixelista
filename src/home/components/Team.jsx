import fatemeh from '../assets/images/fatemeh1.jpg'
import Elena from '../assets/images/Elena1.jpg'
import Kimia from '../assets/images/kimia6.jpg'
import Vania from '../assets/images/vania3.jpeg'
function Team() {
    return(
      <main>
        <h2>اعضای تیم</h2>
        <section>
           <div className="team" style={{ "--image": "url('/images/fatemeh.jpg')"}}>
          <img src={fatemeh} alt='Fatemeh Ahmadi-Fard'/>
          <div className="info">
             <div className="name">Fatemh Ahmadi-fard</div>
             <div className="title">SEO</div>
          </div>
          <div className="social">
            <a href="#"><i className="fa-brands fa-github"></i></a>
            <a href="#"><i className="fa-brands fa-telegram"></i></a>
          </div>
          </div>
          <div className='team' style={{"--image": "url('/images/elena)"}}>
          <img src={Elena} alt="Elena Momeni"/>
          <div className='info'> 
             <div className='name'>Elena</div>
             <div className='title'>SEO</div>
          </div>
          <div className='social'>
            <a href="#"><i className='fa-brands fa-github'></i></a>
            <a href="#"><i className='fa-brands fa-telegram'></i></a>
          </div>
          </div>

           <div className='team' style={{"--image": "url('/images/kimia')"}}>
           <img src={Kimia} alt="Kimia Rakei"/>
             <div className='info'>
                <div className='name'>Kimia Rakei</div>
                <div className='title'>SEO</div>
             </div>
             <div className='social'>
                <a href="#"><i className='fa-brands fa-github'></i></a>
                <a href="#"><i className='fa-brands telegram'></i></a>
             </div>
           </div>
            <div className="team" style={{ "--image": "url('/images/vania.jpg')" }}>
                    <img src={Vania} alt="Vania Ghorbani" />

                    <div className="info">
                        <div className="name">Vania Ghorbani</div>
                        <div className="title">SEO</div>
                    </div>
                    <div className="social">
                            <a href="#"><i className="fa-brands fa-github"></i></a>
                            <a href="#"><i className="fa-brands fa-telegram"></i></a>
                    </div>
                     
                </div>
        </section>
      </main>
    )
}

export default Team