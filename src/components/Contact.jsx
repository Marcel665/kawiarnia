const Contact = () => {
    return ( 
        <section className="contact">
            <div className="contact-box">
                <h1>Contact</h1>
                <form>
                    <label>Imię<span>*</span></label>
                    <input type="text"/>
                    <label>Email<span>*</span></label>
                    <input type="text"/>    
                    <label>Wiadomość</label>
                    <textarea/>
                    <div>
                        <input type="submit" value="Wyślij"/>
                    </div>
                </form>
            </div>
        </section>
     );
}
 
export default Contact;