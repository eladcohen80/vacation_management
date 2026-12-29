import type { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import sql from '../db.js'

export async function register(req: Request, res: Response) {
    try {
        const { first_name, last_name, email, password } = req.body

        if (!first_name || !last_name || !email || !password) {
            return res.status(400).json({
                error: 'All fields are required'
            })
        }

        const existingUsers = await sql`
        SELECT *
        FROM users
        WHERE email = ${email}
      `

        if (existingUsers.length > 0) {
            return res.status(400).json({
                error: 'Email already exists'
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const users = await sql`
        INSERT INTO users (
          first_name,
          last_name,
          email,
          password_hash
        )
        VALUES (
          ${first_name},
          ${last_name},
          ${email},
          ${hashedPassword}
        )
        RETURNING id AS user_id, first_name, last_name, email, role
      `

        res.status(201).json(users[0])

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Failed to register'
        })
    }
}


export async function login(req: Request, res: Response) {
    try {
        console.log((req as any).user)
           //(req as any) is used to access the user property of the request object
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                error: 'Email and password are required'
            })
        }

        const users = await sql`
        SELECT *
        FROM users
        WHERE email = ${email}
      `

        const user = users[0]

        if (!user) {
            return res.status(401).json({
                error: 'Invalid email or password'
            })
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash        )

        if (!passwordMatch) {
            return res.status(401).json({
                error: 'Invalid email or password'
            })
        }

        const secret = process.env.JWT_SECRET

        if (!secret) {
            throw new Error('JWT_SECRET is not set')
        }

        const token = jwt.sign(
            {
                user_id: user.id,
                email: user.email,
                role: user.role
            },
            secret,
            {
                expiresIn: '1h'
            }
        )

        res.json({
            token,
            user: {
                user_id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                role: user.role
            }
        })

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Failed to login'
        })
    }
}