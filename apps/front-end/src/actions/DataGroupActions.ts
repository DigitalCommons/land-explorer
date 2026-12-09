import { getRequest, postRequest } from "./RequestActions";
import { autoSave } from "./MapActions";
import type { AppThunk } from "@/store";
import type { DataGroup } from "@/reducers/DataGroupsReducer";
import type { SavedObjectData } from "../types";

/** A user group, returned by GET /api/user/datagroups, data groups nested. */
type UserGroupResponse = {
  id: number;
  name: string;
  access: number;
  dataGroups: (Omit<DataGroup, "id" | "userGroupId" | "access"> & {
    iddata_groups: number;
  })[];
};

export const loadDataGroups = (): AppThunk<Promise<void>> => {
  return async (dispatch) => {
    const userGroupsData = await dispatch(
      getRequest<UserGroupResponse[]>("/api/user/datagroups"),
    );
    if (userGroupsData === null) {
      return;
    }

    const mergedDataGroups: DataGroup[] = [];
    userGroupsData.forEach((userGroup) => {
      userGroup.dataGroups.forEach((dataGroup) => {
        const { iddata_groups, ...dataGroupData } = dataGroup;
        mergedDataGroups.push({
          ...dataGroupData,
          id: iddata_groups,
          userGroupId: userGroup.id,
          access: userGroup.access,
        });
      });
    });
    dispatch({
      type: "STORE_DATA_GROUPS_DATA",
      payload: mergedDataGroups,
    });

    const userGroupTitlesAndIDs = userGroupsData.map((userGroup) => ({
      title: userGroup.name,
      id: userGroup.id,
    }));
    dispatch({
      type: "SET_USER_GROUP_TITLES",
      payload: userGroupTitlesAndIDs,
    });
  };
};

export const toggleDataGroup = (dataGroupId: number): AppThunk<Promise<boolean>> => {
  return (dispatch) => {
    dispatch({
      type: "TOGGLE_DATA_GROUP",
      payload: dataGroupId,
    });
    return dispatch(autoSave());
  };
};

/** Save the object data to a specified data group. Return false iff failed to save to backend. */
export const saveObjectToDataGroup = (
  type: string,
  data: SavedObjectData,
  dataGroupId: number,
): AppThunk<Promise<boolean>> => {
  return async (dispatch) => {
    const body = {
      object: data,
      dataGroupId,
    };

    const success = await dispatch(
      postRequest(`/api/user/datagroup/save/${type}`, body)
    );
    if (success) {
      // reload data groups with the new object
      dispatch(loadDataGroups());
      return true;
    }
    return false;
  };
};

/** Edit the specified object's name and description. Return false iff failed to save to backend. */
export const editDataGroupObjectInfo = (
  type: string,
  dataGroupId: number,
  uuid: string,
  newName: string,
  newDescription: string
): AppThunk<Promise<boolean>> => {
  return async (dispatch) => {
    const body = {
      dataGroupId,
      uuid,
      name: newName,
      description: newDescription,
    };

    const success = await dispatch(
      postRequest(`/api/user/datagroup/edit/${type}`, body)
    );
    if (success) {
      dispatch(loadDataGroups());
      return true;
    }
    return false;
  };
};
