'use client';
import {useEffect, useState} from "react";
import {Recipe} from "../Interface";
import "./recipe.css";
import {DeleteCookieToken, ReadCookieToken} from "../cookies";

export const RecipeRating = async (target : number, setStar1: (value: string) => void, setStar2: (value: string) => void, setStar3: (value: string) => void, setStar4: (value: string) => void, setStar5: (value: string) => void, idRecipe : number) => {
    const starOff = "/picture/star/star-off-border.png";
    const starOn = "/picture/star/star-on-yellow-border.png";
    if (target < 1) target = 1;
    if (target > 5) target = 5;

    switch(target) {
        case 1 :
            setStar1(starOn);
            setStar2(starOff);
            setStar3(starOff);
            setStar4(starOff);
            setStar5(starOff);
            break;
        case 2 :
            setStar1(starOn);
            setStar2(starOn);
            setStar3(starOff);
            setStar4(starOff);
            setStar5(starOff);
            break;
        case 3 :
            setStar1(starOn);
            setStar2(starOn);
            setStar3(starOn);
            setStar4(starOff);
            setStar5(starOff);
            break;
        case 4 :
            setStar1(starOn);
            setStar2(starOn);
            setStar3(starOn);
            setStar4(starOn);
            setStar5(starOff);
            break;
        case 5 :
            setStar1(starOn);
            setStar2(starOn);
            setStar3(starOn);
            setStar4(starOn);
            setStar5(starOn);
            break;
    }

    try {
        const tokenJWT : string | null = await ReadCookieToken();
        if (tokenJWT == null) {
            console.log("L’utilisateur n’est pas connecté.");
            return;
        }

        const data = {
            target : target,
            id_recipe : idRecipe,
            token_jwt_user : tokenJWT
        };

        const response = await fetch('http://localhost:3001/recipe/rating/new', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        console.log(response);

        const responseBody = await response.text();
        if (!responseBody) {
            throw new Error(`L'API n'a retourné aucun contenu (HTTP ${response.status}).`);
        }
        const result: { message?: string | string[] } = JSON.parse(responseBody);
        if (!response.ok) {
            const errorMessage = Array.isArray(result.message)
                ? result.message.join(', ')
                : result.message ?? `Erreur HTTP ${response.status}`;

            if (response.status === 401) {
                await DeleteCookieToken();
                console.error(`Session invalide ou expirée. Reconnectez-vous. ${errorMessage}`);
            } else {
                console.error(errorMessage);
            }
            return;
        }

        console.log('Succès :', result.message);
    } catch (error) {
        console.error('Erreur lors de la requête :', error);
    }
}

export default function Recette() {
    const [dishPortionSize, setDishPortionSize] = useState<number>(1);
    const [dishPortionSizeInput, setDishPortionSizeInput] = useState<string>("1");
    
    const starOff = "/picture/star/star-off-border.png";
    const starOn = "/picture/star/star-on-yellow-border.png";
    const [star1, setStar1] = useState<string>(starOff);
    const [star2, setStar2] = useState<string>(starOff);
    const [star3, setStar3] = useState<string>(starOff);
    const [star4, setStar4] = useState<string>(starOff);
    const [star5, setStar5] = useState<string>(starOff);
    
    const [numberOfRatingsRecipe, setNumberOfRatingsRecipe] = useState<number>(0);
    const [star1_true, setStar1_true] = useState<string>(starOff);
    const [star2_true, setStar2_true] = useState<string>(starOff);
    const [star3_true, setStar3_true] = useState<string>(starOff);
    const [star4_true, setStar4_true] = useState<string>(starOff);
    const [star5_true, setStar5_true] = useState<string>(starOff);


    const idRecipe : number = 6;


    useEffect(() => {
        const controller = new AbortController();

        async function LoadCount() {
            try {
                const response : Response = await fetch('http://localhost:3001/recipe/rating/number', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        id_recipe : idRecipe
                    }),
                });
                if (response.ok){
                    const responseNumber = await response.json();
                    setNumberOfRatingsRecipe(responseNumber)
                }
            } catch (error) {
                console.error(error);
            }
        }

        async function CreatedTheAverage() {
            let average : number = 5;
            try {
                const response : Response = await fetch('http://localhost:3001/recipe/rating/average', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        id_recipe : idRecipe
                    }),
                });
                if (response.ok){
                    average = await response.json();
                }
            } catch (error) {
                console.error(error);
            }


            switch (average) {
                case 1 :
                    setStar1_true(starOn);
                    setStar2_true(starOff);
                    setStar3_true(starOff);
                    setStar4_true(starOff);
                    setStar5_true(starOff);
                    break;
                case 2 :
                    setStar1_true(starOn);
                    setStar2_true(starOn);
                    setStar3_true(starOff);
                    setStar4_true(starOff);
                    setStar5_true(starOff);
                    break;
                case 3 :
                    setStar1_true(starOn);
                    setStar2_true(starOn);
                    setStar3_true(starOn);
                    setStar4_true(starOff);
                    setStar5_true(starOff);
                    break;
                case 4 :
                    setStar1_true(starOn);
                    setStar2_true(starOn);
                    setStar3_true(starOn);
                    setStar4_true(starOn);
                    setStar5_true(starOff);
                    break;
                case 5 :
                    setStar1_true(starOn);
                    setStar2_true(starOn);
                    setStar3_true(starOn);
                    setStar4_true(starOn);
                    setStar5_true(starOn);
                    break;
            }
        }

        LoadCount();
        CreatedTheAverage();

        return () => controller.abort();
    }, []);

    // Recette exemple :
    const data : Recipe = {
        id : 6,
        author : {
            id : 6,
            name : "mon nom",
            email : "le mail",
            profile_picture : "",
            description : "",
            professional : false,
            role : "utilisateur",
            account_creation_date : "",
            hashed_password : "",
        },
        dish_ingredient: [
            {
                name:"Sucre",
                quantity:104,
                unit_of_measurement:"g",
            },
            {
                name:"Beurre",
                quantity:108,
                unit_of_measurement:"g",
            },
            {
                name:"Farine",
                quantity:215,
                unit_of_measurement:"g",
            },
            {
                name:"Oeuf",
                quantity:1,
                unit_of_measurement:"",
            },
            {
                name:"Sucre vanillé",
                quantity:1,
                unit_of_measurement:"",
            }
        ],
        notes : [2,3,3,3,1],
        preparation : [
            {
                step_id : 1,
                text : "Casser l'oeuf dans un saladier, y ajouter une pincée de sel, le sucre et le sucre vanillé. Mélanger avec une cuillère de bois jusqu'à ce que l'appareil blanchisse.",
            },
            {
                step_id : 2,
                text : "Ajouter la farine, puis mélanger avec les doigts pour obtenir du sable.",
            },
            {
                step_id : 3,
                text : "Ajouter le beurre et pétrir pour obtenir une pâte bien homogène.",
            },
            {
                step_id : 4,
                text : "Frapper la pâte en la lançant d'une main à l'autre jusqu'à obtenir une boule régulière. Si la pâte semble trop grasse et molle, y rajouter un peu de farine.",
            },
            {
                step_id : 5,
                text : "Laisser reposer la pâte au réfrigérateur durant un quart d'heure. Préchauffer le four à 180°C (thermostat 6).",
            },
            {
                step_id : 6,
                text : "Etaler de la farine sur la table et sur le rouleau à pâtisserie, puis étaler la pâte sur 5 millimètres d'épaisseur.",
            },
            {
                step_id : 7,
                text : "Découper au couteau, à l'emporte-pièces ou avec un verre les formes que vous souhaitez.",
            },
            {
                step_id : 8,
                text : "Poser ces formes sur une tôle beurrée ou recouverte de papier sulfurisé.",
            },
            {
                step_id : 9,
                text : "Mettre à four durant 20 min.",
            },
        ],
        product_thumbnail : "https://assets.afcdn.com/recipe/20190704/94700_w300h300c1cx2592cy1728cxt0cyt0cxb5184cyb3456.webp",
        title : "Biscuits sablés au beurre",
        visibility : 'visible',
        description : "",
        moment_category : 'dessert',
        category_type : 'Pain et fromages',
        original_category : 'Europe',
        season_category : 'automne',
        vegetarian:true,
        gluten_free:true,
        nut_free:true,
        preparation_time:20,
        cooking_time:20,
        rest_duration:0,
        personne:1,
        difficulty:'facile',
        price:'bon_marche',
    }

    return (
        <div className="part">
            <h2>{data.title}</h2>
            <section id="quick-information-section">
                <img className="icone" src="lunch-time.png" alt="Icône du temps de préparation"/>
                <p>{data.preparation_time + data.cooking_time + data.rest_duration}</p>
                <span>•</span>
                <img className="icone" src="difficulty.png" alt="Icône du niveau de difficulté"/>
                <p>{data.difficulty}</p>
                <span>•</span>
                <img className="icone" src="price.png" alt="Icône du prix de la recette"/>
                <p>{data.price}</p>
            </section>

            <section id="Ingredients section">
                <article className="name-of-a-part">
                    <img src="food-ingredient.png"/>
                    <h2>Ingrédients</h2>
                    <hr/>
                </article>
                <section className="part">
                    <form className="ingredients-quantity-form">
                        <input className="buttonUp" type="button" value="-" onClick={() => {
                            if (dishPortionSize>1){
                                setDishPortionSize(dishPortionSize-1);
                                setDishPortionSizeInput((dishPortionSize-1).toString());
                            }
                        }}/>
                        <input className="buttonText" type="number" value={dishPortionSizeInput}  onChange={(e) => {
                            const number = parseInt(e.target.value)
                            if (number == null || isNaN(number)){
                                setDishPortionSize(1);
                                setDishPortionSizeInput(e.target.value);
                            }
                            else if (number >= 1 && number<=999){
                                setDishPortionSize(number);
                                setDishPortionSizeInput(e.target.value);
                            }
                        }}/>
                        <input className="buttonDown" type="button" value="+" onClick={() => {
                            if (dishPortionSize<999){
                                setDishPortionSize(dishPortionSize+1);
                                setDishPortionSizeInput((dishPortionSize+1).toString());
                            }
                        }}/>
                    </form>
                    <br/>
                    <section id="the-ingredients">
                        {data.dish_ingredient.map((e, index) => (
                            <article key={index} className="food-item">
                                <img alt={"Illustration : "+e.name} src={e.name}/>
                                <p>{e.quantity*dishPortionSize + " " +e.unit_of_measurement} : <span className="nameFood">{e.name}</span></p>
                            </article>
                        ))}
                    </section>
                </section>
            </section>

            <section id="Preparation section">
                <article className="name-of-a-part">
                    <img src="food-preparation.png"/>
                    <h2>Préparation</h2>
                    <hr/>
                </article>
                <article id="the-perparation" className="part">
                    <p>Temps total : {data.preparation_time + data.cooking_time + data.rest_duration}</p>
                    <hr/>
                    <div className="list-preparation">
                        <article>
                            <p className="name-preparation">Préparation :</p>
                            {data.preparation_time > 0 ? <p>{data.preparation_time} min</p> : <p>-</p>}
                        </article>
                        <article>
                            <p className="name-preparation">Repos :</p>
                            {data.rest_duration > 0 ? <p>{data.rest_duration} min</p> : <p>-</p>}
                        </article>
                        <article>
                            <p className="name-preparation">Cuisson :</p>
                            {data.cooking_time > 0 ? <p>{data.cooking_time} min</p> : <p>-</p>}
                        </article>
                    </div>
                </article>
                <section id="the-steps" className="part">
                    {data.preparation.map((e, index) => (
                        <article key={index}>
                            <p className="name-step">ÉTAPE {e.step_id}</p>
                            <p className="description-step">{e.text}</p>
                        </article>
                    ))}
                </section>
            </section>

            <section id="note-section">
                <article className="name-of-a-part">
                    <img src="/picture/icone/rating.png"/>
                    <h2>Noter</h2>
                    <hr/>
                </article>
                <div id="the-star">
                    <img src={star1} alt="Étoile" onClick={() => {RecipeRating(1, setStar1, setStar2, setStar3, setStar4, setStar5, data.author.id);}}/>
                    <img src={star2} alt="Étoile" onClick={() => {RecipeRating(2, setStar1, setStar2, setStar3, setStar4, setStar5, data.author.id);}}/>
                    <img src={star3} alt="Étoile" onClick={() => {RecipeRating(3, setStar1, setStar2, setStar3, setStar4, setStar5, data.author.id);}}/>
                    <img src={star4} alt="Étoile" onClick={() => {RecipeRating(4, setStar1, setStar2, setStar3, setStar4, setStar5, data.author.id);}}/>
                    <img src={star5} alt="Étoile" onClick={() => {RecipeRating(5, setStar1, setStar2, setStar3, setStar4, setStar5, data.author.id);}}/>
                </div>
                
                {numberOfRatingsRecipe == 1 ? <p>{numberOfRatingsRecipe} personne a déjà noté cette recette !</p> : null}
                {numberOfRatingsRecipe > 1 ? <p>{numberOfRatingsRecipe} personnes ont déjà noté cette recette !</p> : null}
                <br/><br/>
                <div id="the-star">
                    <img src={star1_true} alt="Étoile"/>
                    <img src={star2_true} alt="Étoile"/>
                    <img src={star3_true} alt="Étoile"/>
                    <img src={star4_true} alt="Étoile"/>
                    <img src={star5_true} alt="Étoile"/>
                </div>
                <br/><br/><br/><br/><br/>
            </section>
        </div>
    );
}