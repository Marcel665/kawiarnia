

const Intro = ({ref}) => {
    return ( 
        <section className="intro">
            <div className="intro-box"  ref={ref}>
                <div className="intro-box_image">
                    <p>Jesteśmy na rynku od 2002</p>
                </div>
                <div className='intro-box_text'>
                    <h1>Kawiarnia Kropla Nocy</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis perspiciatis earum libero! Consequuntur sequi sunt voluptatibus minus esse voluptate sed provident, incidunt eius quod quia expedita illo voluptatem nulla rem!</p>
                    <p style={{padding: '1rem 0'}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil iste aperiam veritatis quidem tempora ipsam nulla nam error perspiciatis iure? Harum necessitatibus voluptas nisi deleniti. Nemo expedita doloremque veniam est.</p>
                    <button>Sprawdź nasze menu</button>
                </div>
            </div>
        </section>
     );
}
 
export default Intro;