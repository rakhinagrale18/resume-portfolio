
import {FaPen, FaEnvelope, FaLocationDot} from 'react-icons/fa6'
import {FaLinkedin, FaGithub, FaPhoneAlt} from 'react-icons/fa'
function Contact() {


    return (
        <div className="container"> 
            <h2 className="section-title">Get In Touch</h2>

            <div className="contact-info">
                <div className="line"></div>
                <h3>Personal Details</h3>
                <div className="contact-grid">

                <p><b><FaPen /> Name:</b><br/>
                                    Rakhi Nagrale</p>
                <p><b><FaEnvelope /> Email:</b>
                <br/>
                 rakhinagrale18@gmail.com</p>
                <p><b><FaPhoneAlt /> Mobile:</b>
                <br/> 9022174250</p>
                <p><b><FaLocationDot /> Address:</b><br/>
                nagpur, Maharashtra</p>
                <p><b><FaLinkedin /> Linkedin:</b>
                <br/><a href="https://www.linkedin.com/in/rakhi-nagrale-7b73a1287" className="btn">View Profile</a></p>
                <p><b><FaGithub /> GitHub:</b><br/><a href="https://github.com/rakhinagrale18" className="btn">View Profile</a></p>

                </div>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119080.23492177125!2d79.00126358368232!3d21.142154683376695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x19b37d06d0bb3e2b!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1786513553993!5m2!1sen!2sin" width="600" height="450" style={{border:0, borderRadius: "15px"}} allowfullscreen="" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
            </div>

        </div>

    )
            
}

export default Contact;