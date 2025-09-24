import axios from 'axios';
import { getSession, signOut } from 'next-auth/react';

export const api = axios.create({
	// baseURL: 'https://brillify.api.whodo.com.br/api/v1',
	baseURL: 'http://localhost:8020/api/v1',
	timeout: 30000,
	headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
	async config => {
		if (typeof window !== 'undefined') {
			const session = await getSession();

			if (session) {
				if (new Date(session.expires) < new Date()) {
					signOut();
					return Promise.reject(new Error('Sessão expirada!'));
				}

				const bearer = session?.user?.token;
				if (bearer) {
					config.headers.Authorization = `Bearer ${bearer}`;
				}
			}
		}

		return config;
	},
	error => {
		return Promise.reject(error);
	}
);
