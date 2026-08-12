function Projects() {
    return (
        <div className="container"> 
            <h2 className="section-title">My Projects</h2>


            
            <div className=" project-grid">
                
                <div className="card">
                    <h3>freelancer portfolio website</h3>
                    <img src="freelancer.png"></img>
                    <a href="https://freelancer-website-fawn.vercel.app/" className="btn">View Project</a>
                </div>

                <div className="card">
                    <h3>Personal Portfolio Website</h3>
                    <img src="portfolio.png"></img>
                    <a href="https://personal-portfolio-hjpi.vercel.app/" className="btn">View Project</a>
            </div>

            <div className="card">
                    <h3>Property Listing website</h3>
                    <img src="property.png"></img>
                    <a href="https://property-ten-gamma.vercel.app/" className="btn">View Project</a>
                    </div>

                    <div className="card">
                    <h3>Construction Company Website</h3>
                    <img src="construction.png"></img>
                     <a href="https://construction-zeta-fawn.vercel.app/"className="btn">View Project</a>
                        </div>

                        </div>
        </div>
   
    )
}

export default Projects;