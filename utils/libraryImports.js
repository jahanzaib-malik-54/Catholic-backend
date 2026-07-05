import jsonWebToken from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export const { sign, verify, decode } = jsonWebToken;

export const { hash, compare } = bcrypt;
