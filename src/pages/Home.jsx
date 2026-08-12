import {Link} from 'react-router-dom'


function Home() {
    return (

        <div className="container">
            <section className="hero">
                <div className="hero-text">
                    <h1>Hi, I'm Rakhi</h1>
                    <p className="subtitle">Frontend React Developer | UI/UX Enthusiast</p>
                    <p>I build fast, responsive and beautiful websites for clients and startups. I love to design and code.</p>

                    <div className="button">
                    <Link to="/projects" className="btn">View My Work</Link>

                    <Link to="/contact" className="btn">Contact Me</Link>

                    </div>
        </div>

        <div className="hero-img">
            <img src="img.jpg" alt="Hero Image" />
        </div>

        </section>

        <div className="about">
            <h2>About Me</h2>
            <p className="about-text">I'm a Frontend React Developer with a strong passion for UI/UX design. I specialize in building scalable and user-friendly web applications.
                I have a proven track record of delivering high-quality solutions that meet the needs of clients and users.
                I'm always eager to learn and stay up-to-date with the latest industry trends and technologies to provide innovative and efficient solutions.
                I'm a quick learner and a team player who thrives in collaborative environments.
                I'm excited about the opportunity to work on exciting projects and contribute to the success of a dynamic team.
                Let's work together to bring your ideas to life!
                
            </p>
        </div>
        </div>
    );
}

export default Home;