import type { AppThunk } from '@/store';

export const closeMenus = (): AppThunk => {
    return (dispatch) => {
        dispatch({ type: 'CLOSE_MENUS' })
    }
}
