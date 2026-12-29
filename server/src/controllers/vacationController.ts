import sql from '../db.js'
import type { Request, Response } from 'express'
import { AuthRequest } from '../middleware/authMiddleware'
import type { Vacation } from '../types/Vacation.js'

export const getVacations = async (req: AuthRequest, res: Response) => {
    try {
        const vacations: Vacation[] = await sql`
            SELECT *
            FROM vacations
        `

        res.json(vacations)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Failed to fetch vacations' })
    }
}   

export const getVacationById = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params

        const vacations: Vacation[] = await sql`
            SELECT *
            FROM vacations
            WHERE id = ${id}
        `

        const vacation = vacations[0]

        if (!vacation) {
            return res.status(404).json({ error: 'Vacation not found' })
        }

        res.json(vacation)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Failed to fetch vacation' })
    }
}

export async function createVacation(req: AuthRequest, res: Response) {
    try {
        const { destination, start_date, end_date, price } = req.body

        if (!destination || !start_date || !end_date || !price) {
            return res.status(400).json({ error: 'All fields are required' })
        }

        const vacations: Vacation[] = await sql`
            INSERT INTO vacations (destination, start_date, end_date, price)
            VALUES (${destination}, ${start_date}, ${end_date}, ${price})
            RETURNING *
        `

        res.status(201).json(vacations[0])
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Failed to create vacation' })
    }
}

export async function updateVacation(req: AuthRequest, res: Response) {
    try {
        const { id } = req.params
        const { destination, start_date, end_date, price } = req.body

        if (!destination || !start_date || !end_date || !price) {
            return res.status(400).json({ error: 'All fields are required' })
        }

        const vacations: Vacation[] = await sql`
            UPDATE vacations
            SET destination = ${destination},
                start_date = ${start_date},
                end_date = ${end_date},
                price = ${price}
            WHERE id = ${id}
            RETURNING *
        `

        const vacation = vacations[0]

        if (!vacation) {
            return res.status(404).json({ error: 'Vacation not found' })
        }

        res.json(vacation)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Failed to update vacation' })
    }
}

export async function deleteVacation(req: AuthRequest, res: Response) {
    try {
        const { id } = req.params

        const vacations: Vacation[] = await sql`
            DELETE FROM vacations
            WHERE id = ${id}
            RETURNING *
        `

        const vacation = vacations[0]

        if (!vacation) {
            return res.status(404).json({ error: 'Vacation not found' })
        }

        res.json({ message: 'Vacation deleted successfully' })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Failed to delete vacation' })
    }
}
