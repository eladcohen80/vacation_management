import { useEffect, useState } from 'react'
import type { Vacation } from '../types/vacationType'
import { getVacations } from '../services/vacationService'
import VacationCard from '../components/cacationCatd'

const VacationsPage = () => {
    const [vacations, setVacations] = useState<Vacation[]>([])

    useEffect(() => {
        const fetchVacations = async () => {
            try {
                const data = await getVacations()
                setVacations(data)
            } catch (error) {
                console.error(error)
            }
        }
        fetchVacations()
    }, [])

    return (
        <div>
            {vacations.map((vacation) => (
                <VacationCard key={vacation.vacation_id} vacation={vacation} />
            ))}
        </div>
    )
}

export default VacationsPage
