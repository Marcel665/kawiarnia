const Testimonials = () => {
    const data = [
        {"name": "Sandra", "role": "Klient", "avatar": 'images/avatar_1.png', "description": "fajna kawa tej", "score": "4.5"}
    ]
    return ( 
        <section className="testimonials">
            <div className="testimonials-box">
                {data.map((item, index) => (
                    <div key={index} className="card">
                        <div className="card-row_left">
                            <img src={item.avatar} title={`avatar_${item.name}`} alt={`avatar_${item.name}`}/>
                            <p><b>{item.name}</b></p>
                            <p>{item.role}</p>
                            <p>Ocena {item.score}</p>
                        </div>
                        <div className="card-row_right">
                            <p>{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
     );
}
 
export default Testimonials;