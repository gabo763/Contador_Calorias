
import { useState, type Dispatch, useEffect } from "react"
import { v4 as uuidv4} from "uuid"
import type { Ativi } from "../types"
import { categories } from "../data/categories"
import type { ActivityActions, ActivityState } from "../reducers/activityReducer"

type FormProps = {
    dispatch: Dispatch<ActivityActions>,
    state: ActivityState
}


function Form({dispatch, state} : FormProps) {

    const initialState : Ativi = {
        id: uuidv4(),
        category: 1,
        activity: '',
        calories: 0
    }

    const [actividad, setActividad] = useState<Ativi>(initialState) 

    useEffect(() => {

        if(state.activeId){
            const selectedActivity = state.activities.filter(stateActivity => stateActivity.id === state.activeId)[0]
            setActividad(selectedActivity)
        }

    }, [state.activeId])

    const handleChange = (e : React.ChangeEvent<HTMLSelectElement> | React.ChangeEvent<HTMLInputElement>) => {

        const isNumberField = ['category', 'calories'].includes(e.target.id)

        setActividad({
            ...actividad,
            [e.target.id]: isNumberField? +e.target.value : e.target.value
        })
    }


    const isValidActivity = () => {
        const {activity, calories} = actividad
        return activity.trim() !== '' && calories >0
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

         dispatch({type: "save-activity", payload: {newActivity: actividad}})
        setActividad({
            ...initialState, id: uuidv4()

        })

    }


  return (
    <form className="space-y-5 bg-white shadow p-10 rounded-lg" onSubmit={handleSubmit}> 
        <div className="grid grid-cols-1 gap-3">
            <label htmlFor="category">Categoria: </label>
            <select 
                name="" 
                id="category" 
                className="border border-slate-300 p-2 rounded-lg w-full bg-white" 
                value={actividad.category}
                onChange={handleChange}
                >
                {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                ))}
            </select>
        </div>
        <div className="grid grid-cols-1 gap-3">
           <label htmlFor="activity" className="font-bold">Actividad: </label>
           <input 
                type="text" 
                id="activity" 
                className="border border-slate-300 p-2 rounded-lg" 
                placeholder="Ej. comidas, ejercicios" 
                value={actividad.activity}
                onChange={handleChange}/>
        </div>
        <div className="grid grid-cols-1 gap-3">
           <label htmlFor="calories" className="font-bold">Calorias: </label>
           <input 
                type="number" 
                id="calories" 
                className="border border-slate-300 p-2 rounded-lg" 
                placeholder="Ej. 300, 500" 
                value={actividad.calories}
                onChange={handleChange}/>
        </div>
        <input type="submit" 
        className="bg-gray-800 hover:bg-gray-900 w-full p-2 font-bold uppercase text-white cursor-pointer disabled:opacity-10" 
        value={actividad.category ===1 ? 'Guardar Comida' : 'Guardar Ejercicio'}
        disabled={!isValidActivity()}
        />
    </form>
  )
}

export default Form
