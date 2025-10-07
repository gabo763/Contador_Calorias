import type {Ativi} from "../types"




export type ActivityActions = 
{type: 'save-activity', payload: {newActivity : Ativi}}|
{type: 'set-activeId', payload: {id : Ativi['id']}} |
{type: 'delete-activeId', payload: {id : Ativi['id']}} |
{type: 'restart-app'} 


export type ActivityState = {
    activities: Ativi[],
    activeId: Ativi['id']
}

const localStorageActivities = () : Ativi[] => {
    const activities = localStorage.getItem('activities')
    return activities ? JSON.parse(activities) : []
}

export const initialState : ActivityState = {
    //se inicializa lo que se encuentre en local storage
    activities : localStorageActivities(),
    activeId : ''
}

export const activityReducer = (state : ActivityState = initialState, action: ActivityActions) => {
    
    if(action.type === 'save-activity'){
        let updatedActivities : Ativi[] = []
        if(state.activeId){
            updatedActivities = state.activities.map(activity => activity.id === state.activeId ? action.payload.newActivity: activity)
        }else{
            updatedActivities = [...state.activities, action.payload.newActivity]
        }

        return {
            ...state, 
            activities: updatedActivities,
            activeId: ''

        }
    }

    if(action.type === 'set-activeId'){
        return {
            ...state,
            activeId: action.payload.id
        }
    }

    if(action.type === 'delete-activeId'){

        return{
            ...state, 
            activities: state.activities.filter(activity => activity.id !== action.payload.id)
        }
    }

    if(action.type === 'restart-app'){

        return{
            activities: [],
            activeId: ''
        }
    }

    return state
}