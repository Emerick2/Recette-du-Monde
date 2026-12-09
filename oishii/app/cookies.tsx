'use server';

import {cookies} from 'next/headers';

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