import { combineReducers } from "redux";
import type { Action } from "../types";
import ConnectivityReducer from "./ConnectivityReducer";
import DataGroupsReducer from "./DataGroupsReducer";
import DrawingsReducer from "./DrawingsReducer";
import InformationReducer from "./InformationReducer";
import InformationSectionsReducer from "./InformationSectionsReducer";
import LandDataLayersReducer from "./LandDataLayersReducer";
import LandOwnershipReducer from "./LandOwnershipReducer";
import LeftPaneReducer from "./LeftPaneReducer";
import MapBaseLayerReducer from "./MapBaseLayerReducer";
import MapMetaReducer from "./MapMetaReducer";
import MapReducer from "./MapReducer";
import MarkersReducer from "./MarkersReducer";
import MenuReducer from "./MenuReducer";
import ModalReducer from "./ModalReducer";
import MyMapsReducer from "./MyMapsReducer";
import ReadOnlyReducer from "./ReadOnlyReducer";
import SearchReducer from "./SearchReducer";
import UserReducer from "./UserReducer";

const appReducer = combineReducers({
	menu: MenuReducer,
	leftPane: LeftPaneReducer,
	modal: ModalReducer,
	map: MapReducer,
	mapBaseLayer: MapBaseLayerReducer,
	landDataLayers: LandDataLayersReducer,
	markers: MarkersReducer,
	user: UserReducer,
	information: InformationReducer,
	informationSections: InformationSectionsReducer,
	drawings: DrawingsReducer,
	readOnly: ReadOnlyReducer,
	myMaps: MyMapsReducer,
	mapMeta: MapMetaReducer,
	landOwnership: LandOwnershipReducer,
	dataGroups: DataGroupsReducer,
	connectivity: ConnectivityReducer,
	search: SearchReducer,
});

type RootState = ReturnType<typeof appReducer>;

const rootReducer = (
	state: RootState | undefined,
	action: Action,
): RootState => {
	return appReducer(state, action);
};

export default rootReducer;
export type { RootState };
