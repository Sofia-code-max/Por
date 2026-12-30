function Contact() {
  return (
    <div className="contact-container">
      <div className="o">
        <h1>CONTACT</h1>
      </div>

      <div className="contact-content">
        {/* Form Section */}
        <form 
          action="https://formspree.io/f/myzwwaka" 
          method="POST" 
          className="contact-form"
        >
          <input type="hidden" name="_language" value="en"/>
          
          <div className="input-group">
            <input type="text" name="name" placeholder="Name" required />
            <input type="email" name="email" placeholder="Enter email" required />
          </div>
          
          <textarea name="message" placeholder="Your message" rows="6" required />
          
          <button className="submit" type="submit">
            SUBMIT
          </button>
        </form>

        {/* Info Section */}
        <div className="my-contacts">
          <h3>Get in Touch</h3>
          <p className="information">
            <strong>Email:</strong> <a href="mailto:soniakats11@gmail.com">soniakats11@gmail.com</a>
          </p>
          <p className="information">
            <strong>Phone:</strong> <a href="tel:+306931836088">+30 693 183 6088</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Contact;

                       
                        
                    

                    
                    

                   
                    
                    
                                    