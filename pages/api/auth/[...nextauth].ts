import NextAuth, { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import axios from 'axios';
import { useGlobalContext } from '@/contexts/GlobalContext';

export const authOptions: NextAuthOptions = {
	secret: process.env.NEXTAUTH_SECRET,
	providers: [
		CredentialsProvider({
			name: 'Credentials',
			credentials: {
				email: { label: 'Email', type: 'email', placeholder: 'Digite seu email' },
				password: { label: 'Senha', type: 'password' },
			},
			async authorize(credentials) {
				const response = await axios.post('https://api.brillify.com.br/api/v1/api/v1/auth/login', {
					email: credentials?.email,
					password: credentials?.password,
				});

				const { data } = response.data;
				if (data) {
					return {
						id: data.user.id,
						name: data.user.name,
						email: data.user.email,
						token: data.token,
					};
				} else {
					return null;
				}
			},
		}),
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID ?? '',
			clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
		}),
	],
	callbacks: {
		async signIn({ user, account, profile, email, credentials }) {
			return true;
		},
		async redirect({ url, baseUrl }) {
			return url;
		},
		async session({ session, token, user }) {
			session.user.token = token.token;
			session.user.id = token.id;

			return session;
		},
		async jwt({ token, user, account }) {
			if (user) {
				token.id = Number(user.id);
				token.name = user.name;
				token.email = user.email;
				token.token = user.token;
			}
			if (account) {
				token.account = account;
			}
			return token;
		},
	},
};

export default NextAuth(authOptions);
