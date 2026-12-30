import type { Vacation } from '../types/vacationType'

export const getVacations = async (): Promise<Vacation[]> => {
    const response = await fetch('/api/vacations')
    if (!response.ok) {
        throw new Error('Failed to fetch vacations')
    }
    return response.json()
}

export const getVacationById = async (id: number): Promise<Vacation> => {
    const response = await fetch(`/api/vacations/${id}`)
    if (!response.ok) {
        throw new Error('Failed to fetch vacation')
    }
    return response.json()
}

export const createVacation = async (vacation: Omit<Vacation, 'vacation_id'>): Promise<Vacation> => {
    const response = await fetch('/api/vacations', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(vacation)
    })
    if (!response.ok) {
        throw new Error('Failed to create vacation')
    }
    return response.json()
}

export const updateVacation = async (id: number, vacation: Omit<Vacation, 'vacation_id'>): Promise<Vacation> => {
    const response = await fetch(`/api/vacations/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(vacation)
    })
    if (!response.ok) {
        throw new Error('Failed to update vacation')
    }
    return response.json()
}

export const deleteVacation = async (id: number): Promise<void> => {
    const response = await fetch(`/api/vacations/${id}`, {
        method: 'DELETE'
    })
    if (!response.ok) {
        throw new Error('Failed to delete vacation')
    }
}
