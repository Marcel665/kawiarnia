const Menu = () => {
    const coffee = [
        {
            "name": "Espresso",
            "price": "9 zł",
            "ingredients": ["kawa arabica 100%"],
            "desc": "Intensywne, aromatyczne espresso z włoską duszą."
        },
        {
            "name": "Cappuccino",
            "price": "13 zł",
            "ingredients": ["espresso", "mleko", "pianka mleczna"],
            "desc": "Klasyczne cappuccino z aksamitną pianką mleczną."
        },
        {
            "name": "Latte",
            "price": "14 zł",
            "ingredients": ["espresso", "mleko"],
            "desc": "Delikatna kawa latte z dużą ilością mleka – idealna na poranek."
        },
        {
            "name": "Flat White",
            "price": "15 zł",
            "ingredients": ["podwójne espresso", "mleko"],
            "desc": "Kawa o zrównoważonym smaku – mocna, ale kremowa."
        },
        {
            "name": "Americano",
            "price": "11 zł",
            "ingredients": ["espresso", "gorąca woda"],
            "desc": "Lekka, wydłużona kawa o delikatnym smaku."
        },
        {
            "name": "Mocha",
            "price": "15 zł",
            "ingredients": ["espresso", "mleko", "czekolada", "bita śmietana"],
            "desc": "Kawa z dodatkiem czekolady i puszystej bitej śmietany."
        },
        {
            "name": "Cold Brew",
            "price": "16 zł",
            "ingredients": ["kawa parzona na zimno"],
            "desc": "Orzeźwiająca kawa parzona na zimno, idealna na gorące dni."
        },
        {
            "name": "Affogato",
            "price": "17 zł",
            "ingredients": ["espresso", "lody waniliowe"],
            "desc": "Deserowa kawa – gorące espresso z kulką lodów waniliowych."
        }
    ]

    const breakfast = [
        {
            "name": "Tosty francuskie z owocami",
            "price": "22 zł",
            "ingredients": ["jajka", "mleko", "pieczywo tostowe", "owoce sezonowe", "syrop klonowy"],
            "desc": "Delikatne tosty francuskie podawane z owocami i syropem klonowym."
        },
        {
            "name": "Jajecznica z boczkiem",
            "price": "21 zł",
            "ingredients": ["jajka", "boczek", "masło", "szczypiorek"],
            "desc": "Klasyczna jajecznica na maśle z chrupiącym boczkiem i szczypiorkiem."
        },
        {
            "name": "Owsianka z jabłkiem i cynamonem",
            "price": "18 zł",
            "ingredients": ["płatki owsiane", "mleko", "jabłko", "cynamon", "miód"],
            "desc": "Kremowa owsianka z duszonym jabłkiem i nutą cynamonu."
        },
        {
            "name": "Omlet warzywny",
            "price": "23 zł",
            "ingredients": ["jajka", "papryka", "cebula", "szpinak", "ser feta"],
            "desc": "Lekki omlet z warzywami i serem feta – idealny początek dnia."
        },
        {
            "name": "Kanapka z awokado i jajkiem",
            "price": "24 zł",
            "ingredients": ["pieczywo żytnie", "awokado", "jajko sadzone", "rukola", "pomidor"],
            "desc": "Zdrowa kanapka z kremowym awokado i jajkiem sadzonym."
        },
        {
            "name": "Croissant z szynką i serem",
            "price": "19 zł",
            "ingredients": ["croissant", "szynka", "ser", "masło"],
            "desc": "Ciepły, chrupiący croissant z roztopionym serem i szynką."
        },
        {
            "name": "Jogurt naturalny z granolą i miodem",
            "price": "17 zł",
            "ingredients": ["jogurt naturalny", "granola", "miód", "owoce sezonowe"],
            "desc": "Lekka propozycja śniadaniowa z domową granolą i świeżymi owocami."
        },
        {
            "name": "Tost z hummusem i pomidorem",
            "price": "20 zł",
            "ingredients": ["chleb razowy", "hummus", "pomidor", "oliwa z oliwek", "bazylia"],
            "desc": "Wegański tost z kremowym hummusem i świeżym pomidorem."
        }
    ]
    
    return ( 
        <section className="menu">
            <div className="menu-box">
                <div>
                    <h2>Kawa</h2>
                    {coffee.map((item, index) => (
                        <div key={index}>
                            <p>{item.name} <span>{item.price} PLN</span></p>
                            <p>{item.ingredients.join(', ')}</p>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
                <div>
                    <h2>Śniadania</h2>    
                    {breakfast.map((item, index) => (
                        <div key={index}>
                            <p>{item.name} <span>{item.price} PLN</span></p>
                            <p>{item.ingredients.join(', ')}</p>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
     );
}
 
export default Menu;