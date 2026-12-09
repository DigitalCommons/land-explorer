import type { AppThunk } from '@/store';
import { autoSave } from './MapActions';
import { updateReadOnly } from './ReadOnlyActions';

export const setOnline = (): AppThunk => {
    return (dispatch) => {
        dispatch({ type: 'ONLINE' });
        dispatch(updateReadOnly());
        // Save any unsaved changes
        dispatch(autoSave());
    }
}

export const setOffline = (): AppThunk => {
    return (dispatch) => {
        dispatch({ type: 'OFFLINE' });
        dispatch(updateReadOnly());
    }
}
