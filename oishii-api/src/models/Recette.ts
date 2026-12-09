export interface Ingredient {
    name: string;
    quantity: number;
    unit? : string;
}

export interface Steps {
    step_number : number;
    text : string;
} 

export interface Recipe {
    title : string;
    description? : string;
    meal_category : "entrée" | "plat" | "dessert";
    type_category : "Pizzas"| "Salade verte" | "Soupe" | "Pain et fromages" | "Pâtes" |
                    "Crudités" | "Charcuterie" | "Barbecue" | "Crêpes" | "Croque-monsieur" |
                    "Quiches" | "Savoyard" | "Traditionnel" | "Pique-nique" | "Hamburgers" |
                    "Brochettes" | "Gratin";
    origin_category : "Afrique" | "Amérique du Nord" | "Amérique du Sud" | "Antarctique" |
                        "Asie" | "Europe" | "Océanie";
    season_category : "été" | "automne" | "hiver" | "printemps";
    vegetarian : boolean;
    gluten_free : boolean;
    nut_free : boolean; 
    preparation_time : number;
    cooking_time : number;
    rest_time : number;
    people : number;
    difficulty : "facile" | "moyen" | "difficile";
    price : "bon_marche" | "moyen" | "eleve";
    ingredients : Ingredient[];
    steps : Steps[];
                                                                                        
}