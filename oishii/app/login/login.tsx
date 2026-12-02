'use client';
import {cookies} from 'next/headers';
import {SyntheticEvent, useState} from 'react';
import {createCookie} from 'react-router';

export default function Login() {
    const [token, setToken] = useState<string>("");
    const [name, setName] = useState<string>("");
    const [statusCreateAnAccount, setStatusCreateAnAccount] = useState<string>("");
    const [statusLogin, setStatusLogin] = useState<string>("");

    const HandleSubmitCreateAnAccount = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const data = {
            name: formData.get('name') as string,
            email: formData.get('email') as string,
            hashed_password: formData.get('hashed_password') as string,
            professional: formData.get('professional') !== null,
        };

        setName(data.name);

        try {
            const response = await fetch('http://localhost:3001/user', {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();
            if (!response.ok) {
                console.log("Statut HTTP :", response.status);
                setStatusCreateAnAccount("Erreur : "+ result.message);
            } else {
                console.log('Succès :', result.message);
                setToken(result.message);
                CreateCookieToken(result.message);
                setStatusCreateAnAccount('Compte créé avec succès !');
            }
        } catch (error) {
            console.error('Erreur lors de la requête :', error);
            setStatusCreateAnAccount("Une erreur est survenue lors de l'inscription.");
        }
    };

    const HandleSubmitLogin = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const data = {
            email: formData.get('email') as string,
            hashed_password: formData.get('hashed_password') as string,
        };

        try {
            const response = await fetch('http://localhost:3001/user/login', {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();
            if (!response.ok) {
                console.log("Statut HTTP :", response.status);
                setStatusLogin("Erreur : "+result.message);
            } else {
                console.log('Succès :', result.message);
                setToken(result.message);
                CreateCookieToken(result.message);
                setStatusLogin('Compte connecter avec succès !');
            }
        } catch (error) {
            console.error('Erreur lors de la requête :', error);
            setStatusLogin("Une erreur est survenue lors de l'inscription.");
        }
    };

    return (
        <>
            <h2>Se créer un compte</h2>
            <form id="login-page" onSubmit={HandleSubmitCreateAnAccount}>
                <input name="name" type="text" minLength={3} placeholder="Votre nom" required />
                <input name="email" type="email" minLength={3} placeholder="Votre e-mail" required />
                <input name="hashed_password" type="password" minLength={8} placeholder="Votre mot de passe" required />
                <input name="professional" type="checkbox" id="professional" />
                <label htmlFor="professional">Vous êtes professionnel dans le milieu de la cuisine ?</label>
                <button type="submit">Envoyer</button>
                <p>{statusCreateAnAccount}</p>
            </form>

            <br/>

            <h2>Se connecter</h2>
            <form id="login-page" onSubmit={HandleSubmitLogin}>
                <input name="email" minLength={3} placeholder="Votre e-mail ou votre nom d'utilisateur" required />
                <input name="hashed_password" type="password" minLength={8} placeholder="Votre mot de passe" required />
                <button type="submit">Envoyer</button>
                <p>{statusLogin}</p>
            </form>

            {token == "" ? null :
            <>
                <h2>Bienvenu {name} !</h2>
            </>
            }
        </>
    );
}

export const CreateCookieToken = async (token: string) =>  {
    const cookieStore = await cookies();

    cookieStore.set('session_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
    });
}

export const ReadCookieToken = async () : Promise<string | null> => {
    const cookieStore = await cookies();
    const value : string | undefined =  cookieStore.get('session_token')?.value;
    if (value == undefined) {
        return null;
    } else {
        return value;
    }
}

export const DeleteCookieToken = async () => {
    const cookieStore = await cookies();
    cookieStore.delete('session_token');
}