function Resume() {

    return (
        <div className="container">
            <h2 className="section-title">My Resume</h2>

            <div className="resume-box">
                <h3>Summary</h3>
                <p>Passionate Frontend Developer building scalable web apps.
                    I have experience in React, HTML, CSS, and JavaScript.
                    Specialized in React, Javascript and responsive designs. Love turning designs into code.
                </p>

                <h3>Experience</h3>
                <div className="resume-item">
                    <h4>Frontend Developer</h4>
                    <p>Micro InfoWeb Pvt Ltd.</p>
                    <span>2026 - Present</span>

                </div>

                <h3>Education</h3>
                <p><b>BSc in Information Technology</b> -RTMNU University, 2026</p>

                <p><b>12th in Science</b> -New English High School And Junior College, 2021</p>

                <p><b>10th in Science</b> -New English High School , 2019</p>

                <a href="RakhiNagraleCV(updated).pdf" className="btn">Download Pdf CV</a>
            </div>
        </div>
    )
}

export default Resume;