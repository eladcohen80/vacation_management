import type { Vacation } from '../types/vacationType'

type VacationCardProps = {
    vacation: Vacation
}

const VacationCard = ({ vacation }: VacationCardProps) => {
    return (
        <div>
            <h2>{vacation.destination}</h2>
            <p>{vacation.description}</p>
            <p>Start Date: {vacation.start_date}</p>
            <p>End Date: {vacation.end_date}</p>
            <p>Price: ${vacation.price}</p>
            <img src={vacation.image_url} alt={vacation.destination} />
        </div>
    )
}

export default VacationCard
