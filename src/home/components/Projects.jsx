import portfolio1 from '../assets/images/portfolio1.jpg'
import portfolio2 from '../assets/images/portfolio2.jpg'
import portfolio3 from '../assets/images/portfolio3.jpg'
import portfolio4 from '../assets/images/portfolio4.jpg'
function Projects(){
    return(
        <section className="projects" id="projects">
             <div className="projects-header">
                <span>نمونه کار ها</span>
                <h2>پروژه های منتخب</h2>
             </div>
             <div className="projects-container">
                <a href="#" className="project-card">
                  <img src={portfolio1} alt="portfolio1" />
                  <div className="project-info">
                    <h3>Projects One</h3>
                    <p>Html / CSS / JavaScript</p>
                  </div>
                </a>
                <a href="#" className='project-card'>
                    <img src={portfolio2} alt="portfolio2" />
                    <div className='projects-info'>
                        <h3>projects Two</h3>
                        <p>Html / CSS / JavaScript</p>
                    </div>
                </a>
                <a href="#" className='project-card'>
                   <img src={portfolio3} alt="portfolio3" />
                   <div className='projects-info'>
                      <h3>project Three</h3>
                      <p>Html / CSS / JavaScript</p>
                   </div>
                </a>
                <a href="#" className='project-card'>
                    <img src={portfolio4} alt="portfolio4" />
                    <div className='projects-info'>
                      <h3>project four</h3>
                      <p>Html / Css / JavaScript</p>
                    </div>
                </a>
             </div>
        </section>
    )
}
export default Projects