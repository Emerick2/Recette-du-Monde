import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import type { User, UserDeletionRequest, UserLogin } from '../models/User.js';
import { HashPassword, MakeTheJWT, WhoIAm } from './app.service.hashPassword.js';
import {JwtService} from '@nestjs/jwt';
import mysql from 'mysql2/promise';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcrypt';
import type { Recipe, Ingredient, Steps } from '../models/Recette.js';

@Injectable()
export class AppServiceRecipe {
    private connexion: mysql.Pool;
    
    constructor(private configService: ConfigService, private readonly jwtService: JwtService) {
        this.connexion = mysql.createPool({
            host: 'localhost',
            user: 'api_user',
            password: this.configService.getOrThrow<string>('MOT_DE_PASSE_API'),
            database: 'recette_du_monde',
            waitForConnections: true,
            connectionLimit: 10
        });
    }

    async onModuleDestroy() {
        await this.connexion.end();
    }

    async PostRecipe(data : Recipe, id_author : number): Promise<number> {
        const query = `
            INSERT INTO recette (id_auteur, titre, description, categorie_moment, categorie_type, 
            categorie_origine, categorie_saison, vegetarien, sans_gluten, 
            sans_fruits_a_coque, 
            duree_preparation, duree_cuisson, duree_repos,
            personne, difficulte, prix)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const [result]: any = await this.connexion.query(query, [id_author, data.title, data.description, data.meal_category, 
            data.type_category, data.origin_category, data.season_category, data.vegetarian, data.gluten_free, data.nut_free, 
            data.preparation_time, data.cooking_time, data.rest_time, data.people, data.difficulty, data.price])
        return result.insertId
    }

    async PostIngredients(id_recipe : number, ingredients : Ingredient[]) : Promise<void> {
        const query = `
        INSERT INTO ingredient_plat (id_recette, nom, quantite, unite)
        VALUES (?, ?, ?, ?)
        `;

        for (const ingredient of ingredients) {
            await this.connexion.query(query, [id_recipe, ingredient.name, ingredient.quantity, ingredient.unit]);
        }
    }

    async PostSteps(id_recipe : number, steps : Steps[]) : Promise<void> {
        const query = `
        INSERT INTO preparation (id_recette, id_etape, texte)
        VALUES (?, ?, ?)
        `;

        for (const step of steps) {
            await this.connexion.query(query, [id_recipe, step.step_number, step.text]);
        }
    }

    async CreateRecipe(data : Recipe, id_author : number): Promise<number> {
    const id_recipe = await this.PostRecipe(data, id_author);
    await this.PostIngredients(id_recipe, data.ingredients);
    await this.PostSteps(id_recipe, data.steps);
    return id_recipe;
}
}
