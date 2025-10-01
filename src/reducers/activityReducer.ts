import type {Ativi} from "../types"




export type ActivityActions = 
{type: 'save-activity', payload: {newActivity : Ativi}}|
{type: 'set-activeId', payload: {id : Ativi['id']}}

type ActivityState = {
    activities: Ativi[],
    activeId: Ativi['id']
}

export const initialState : ActivityState = {
    activities : [],
    activeId : ''
}

export const activityReducer = (state : ActivityState = initialState, action: ActivityActions) => {
    
    if(action.type === 'save-activity'){


        return {
            ...state, activities: [...state.activities, action.payload.newActivity]

        }
    }

    if(action.type === 'set-activeId'){
        return {
            ...state,
            activeId: action.payload.id
        }
    }

    return state
}